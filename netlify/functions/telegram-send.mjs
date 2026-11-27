const TELEGRAM_API = "https://api.telegram.org/bot";

function getEnv(key) {
  return (typeof Netlify !== "undefined" && Netlify.env?.get(key)) || process.env[key] || "";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function tashkentNow() {
  return new Intl.DateTimeFormat("uz-UZ", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date());
}

function formatMoney(val) {
  return Number(val || 0).toLocaleString("en-US") + " so‘m";
}

function buildOrderMessage(data) {
  const orderId = escapeHtml(data.orderId || "ORD-000000");
  const modeLabel = data.mode === "delivery" ? "Yetkazib berish" : "Olib ketish (Takeaway)";
  const itemsText = (Array.isArray(data.items) ? data.items : [])
    .map((item) => {
      const qty = Number(item.qty || 1);
      const lineTotal = Number(item.price || 0) * qty;
      return `• ${escapeHtml(item.name)} × ${qty} — <b>${formatMoney(lineTotal)}</b>`;
    })
    .join("\n");

  const lines = [
    `🛒 <b>YANGI BUYURTMA</b> (#${orderId})`,
    "",
    itemsText,
    "",
    `💰 <b>Jami:</b> ${formatMoney(data.total)}`,
    `🚚 <b>Usul:</b> ${modeLabel}`
  ];

  if (data.mode === "delivery" && data.address) {
    lines.push(`📍 <b>Manzil:</b> ${escapeHtml(data.address)}`);
  }

  lines.push(
    `👤 <b>Mijoz:</b> ${escapeHtml(data.name)}`,
    `📞 <b>Telefon:</b> <code>${escapeHtml(data.phone)}</code>`,
    `🕒 <b>Vaqt:</b> ${tashkentNow()}`
  );

  return { text: lines.join("\n"), refId: String(data.orderId || Date.now()) };
}

function buildBookingMessage(data) {
  const code = escapeHtml(data.code || "HRC-0000");
  const lines = [
    `🪑 <b>YANGI STOL BRON</b> (#${code})`,
    "",
    `📅 <b>Sana:</b> ${escapeHtml(data.date)}`,
    `⏰ <b>Vaqt:</b> ${escapeHtml(data.time)}`,
    `👥 <b>Mehmonlar:</b> ${escapeHtml(data.guests)}`,
    `🏡 <b>Hudud:</b> ${escapeHtml(data.zone)}`,
    `👤 <b>Mehmon:</b> ${escapeHtml(data.name)}`,
    `📞 <b>Telefon:</b> <code>${escapeHtml(data.phone)}</code>`
  ];
  if (data.notes) {
    lines.push(`📝 <b>Istaklar:</b> ${escapeHtml(data.notes)}`);
  }
  lines.push(`🕒 <b>Yuborildi:</b> ${tashkentNow()}`);
  return { text: lines.join("\n"), refId: String(data.code || Date.now()) };
}

function buildCuppingMessage(data) {
  const refId = `CUP-${String(Date.now()).slice(-4)}`;
  const lines = [
    `☕ <b>COFFEE CUPPING ARIZA</b> (#${refId})`,
    "",
    `👤 <b>Ishtirokchi:</b> ${escapeHtml(data.name)}`,
    `📞 <b>Telefon:</b> <code>${escapeHtml(data.phone)}</code>`,
    `👥 <b>Ishtirokchilar soni:</b> ${escapeHtml(data.count)} nafar`,
    `📅 <b>Jadval:</b> Har shanba, soat 11:00`,
    `🕒 <b>Yuborildi:</b> ${tashkentNow()}`
  ];
  return { text: lines.join("\n"), refId };
}

export default async (req) => {
  if (req.method !== "POST") {
    return Response.json({ ok: false, error: "METHOD_NOT_ALLOWED" }, { status: 405 });
  }

  const token = getEnv("TELEGRAM_BOT_TOKEN");
  const chatId = getEnv("TELEGRAM_ADMIN_CHAT_ID");
  if (!token || !chatId) {
    return Response.json({ ok: false, error: "TELEGRAM_NOT_CONFIGURED" }, { status: 503 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const { type, data } = body || {};
  if (!data || !String(data.name || "").trim() || !String(data.phone || "").trim()) {
    return Response.json({ ok: false, error: "MISSING_CONTACT_FIELDS" }, { status: 400 });
  }

  let built;
  if (type === "order") {
    if (!Array.isArray(data.items) || data.items.length === 0) {
      return Response.json({ ok: false, error: "EMPTY_ORDER" }, { status: 400 });
    }
    built = buildOrderMessage(data);
  } else if (type === "booking") {
    built = buildBookingMessage(data);
  } else if (type === "cupping") {
    built = buildCuppingMessage(data);
  } else {
    return Response.json({ ok: false, error: "UNSUPPORTED_TYPE" }, { status: 400 });
  }

  const tgRes = await fetch(`${TELEGRAM_API}${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: built.text,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            { text: "✅ Qabul qilindi", callback_data: `accept:${built.refId}` },
            { text: "❌ Bekor qilindi", callback_data: `cancel:${built.refId}` }
          ]
        ]
      }
    })
  });

  const tgJson = await tgRes.json().catch(() => ({}));
  if (!tgRes.ok || !tgJson.ok) {
    return Response.json(
      { ok: false, error: "TELEGRAM_SEND_FAILED", detail: tgJson.description || tgRes.statusText },
      { status: 502 }
    );
  }

  return Response.json({ ok: true, messageId: tgJson.result?.message_id });
};

export const config = {
  path: "/api/telegram-send",
  method: ["POST"]
};
