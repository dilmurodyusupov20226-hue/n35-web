const TELEGRAM_API = "https://api.telegram.org/bot";

function getEnv(key) {
  return (typeof Netlify !== "undefined" && Netlify.env?.get(key)) || process.env[key] || "";
}

function tashkentTime() {
  return new Intl.DateTimeFormat("uz-UZ", {
    timeZone: "Asia/Tashkent",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date());
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function tgCall(token, method, payload) {
  const res = await fetch(`${TELEGRAM_API}${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json().catch(() => ({}));
}

export default async (req) => {
  if (req.method !== "POST") {
    return Response.json({ ok: false, error: "METHOD_NOT_ALLOWED" }, { status: 405 });
  }

  const secret = getEnv("TELEGRAM_WEBHOOK_SECRET");
  if (secret) {
    const headerSecret = req.headers.get("x-telegram-bot-api-secret-token") || "";
    if (headerSecret !== secret) {
      return Response.json({ ok: false, error: "UNAUTHORIZED" }, { status: 401 });
    }
  }

  const token = getEnv("TELEGRAM_BOT_TOKEN");
  const adminChatId = getEnv("TELEGRAM_ADMIN_CHAT_ID");
  if (!token) {
    return Response.json({ ok: false, error: "TELEGRAM_NOT_CONFIGURED" }, { status: 503 });
  }

  let update;
  try {
    update = await req.json();
  } catch {
    return Response.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  // Handle /start command so admin can discover their Chat ID easily
  if (update.message && typeof update.message.text === "string" && update.message.text.startsWith("/start")) {
    const chatId = update.message.chat?.id;
    if (chatId) {
      await tgCall(token, "sendMessage", {
        chat_id: chatId,
        parse_mode: "HTML",
        text: [
          "☕ <b>Hearth Roast &amp; Cafe Admin Bot</b>",
          "",
          `Sizning Chat ID: <code>${escapeHtml(chatId)}</code>`,
          "Saytdan tushgan barcha buyurtma, stol bron va kapping arizalari shu chatga yuboriladi."
        ].join("\n")
      });
    }
    return Response.json({ ok: true });
  }

  // Handle inline status button callbacks (accept:<ref> / cancel:<ref>)
  if (update.callback_query) {
    const cb = update.callback_query;
    const msg = cb.message;
    const msgChatId = msg?.chat?.id;

    if (adminChatId && String(msgChatId) !== String(adminChatId)) {
      await tgCall(token, "answerCallbackQuery", {
        callback_query_id: cb.id,
        text: "Ruxsat berilmagan",
        show_alert: true
      });
      return Response.json({ ok: true });
    }

    const actionData = String(cb.data || "");
    const [action] = actionData.split(":");
    const isAccepted = action === "accept";
    const isCancelled = action === "cancel";

    if ((isAccepted || isCancelled) && msg) {
      const statusLine = isAccepted
        ? `\n\n✅ <b>Holat: Qabul qilindi</b> (${tashkentTime()})`
        : `\n\n❌ <b>Holat: Bekor qilindi</b> (${tashkentTime()})`;

      // Escape original plain text safely and re-apply status badge
      const baseText = escapeHtml(msg.text || "");
      await tgCall(token, "editMessageText", {
        chat_id: msgChatId,
        message_id: msg.message_id,
        text: baseText + statusLine,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [] }
      });

      await tgCall(token, "answerCallbackQuery", {
        callback_query_id: cb.id,
        text: isAccepted ? "Buyurtma qabul qilindi ✅" : "Bekor qilindi ❌"
      });
    } else {
      await tgCall(token, "answerCallbackQuery", { callback_query_id: cb.id });
    }
  }

  return Response.json({ ok: true });
};

export const config = {
  path: "/api/telegram-webhook",
  method: ["POST"]
};
