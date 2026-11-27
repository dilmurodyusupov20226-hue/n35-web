# Hearth Roast & Cafe — Loyiha Auditi va Tuzatishlar Hisoboti

**Loyiha:** Hearth Roast & Cafe — Toshkent  
**Manba:** `stitch_tashkent_cafe_website (1).zip` (`stitch_tashkent_cafe_website/` ichiga ochilgan)  
**Tayyor veb-sayt manzili:** `c:\Users\Hp\Desktop\n35wb\`

---

## 1. Audit davomida aniqlangan xato va kamchiliklar

### A. Singan havolalar va yetishmayotgan sahifalar
1. **Barcha navigatsiya va CTA havolalari (`href="#"`):** 4 ta HTML sahifadagi barcha header, footer va tugma havolalari `href="#"` ga ulangan bo‘lib, sahifalararo o‘tish umuman ishlamasdi.
2. **Yetishmayotgan Galereya sahifasi:** Navigatsiya menyusida va bosh sahifada `Galereya` sahifasiga havola bor edi, lekin `galereya` sahifasi ZIP arxiv ichida mavjud emasdi.
3. **Footer’dagi bo‘sh havolalar va formalar:** `Maxfiylik siyosati`, `Ommaviy oferta`, `Barista maktabi` havolalari `href="#"` edi; obuna formasi `onsubmit="return false;"` bilan bloklangan edi; `salom@hearth.uz` oddiy matn bo‘lib, `mailto:` havolasi yo‘q edi; ijtimoiy tarmoq havolalari aniq profilga emas, umumiy `instagram.com` / `t.me` ga yo‘naltirilgan edi.

### B. Media, Logotip va Xarita muammolari
4. **Singan brend logotipi (HTTP 403 Forbidden):** Header va footer’da ishlatilgan `lh3.googleusercontent.com/aida/ALJJyrD7...` logotip URL’i `403 Forbidden` xatosini qaytarayotgan edi.
5. **Tashqi bog‘liqlik va `alt` atributlari:** 28 ta `lh3.googleusercontent.com/aida-public/...` rasmlar faqat tashqi serverga bog‘langan, rasmlarda esa standart `alt` o‘rniga `data-alt` ishlatilgan edi (ekran o‘quvchilar va SEO uchun noto‘g‘ri).
6. **Bo‘sh xarita konteyneri (`stol_bron_qilish`):** Bron qilish sahifasidagi xarita bloki (`style=""`) bo‘sh edi va hech narsa ko‘rsatmasdi.

### C. Interaktivlik va JavaScript xatolari
7. **Mobil menyu yo‘qligi:** Navigatsiya `hidden xl:flex` bo‘lgani uchun 1280px dan kichik ekranlarda (planshet va telefonlarda) menyu butunlay yo‘qolib qolar, hamburger tugmasi ham yo‘q edi.
8. **Savat (Cart) va Buyurtma tizimi yo‘qligi:** `bosh_sahifa` va `menyu` sahifalaridagi barcha `+` / `Qo‘shish` / `Olish` / `Buyurtma` tugmalari hech qanday funksiya bajarmasdi.
9. **`UZ / EN` til almashtirgichi:** Faqat statik `<span>` elementlari bo‘lib, bosilganda hech narsa o‘zgarmasdi.
10. **Kalendar tugmasi bugi (`stol_bron_qilish`):** `"Boshqa kun / Kalendar"` tugmasidagi `span:first-child` aslida `material-symbols-outlined` ikonkasi edi; JS kodi esa bosilganda uning `className` ni o‘zgartirib, ikonkani buzib yuborar va haqiqiy sana tanlagich ochilmasdi.
11. **Eskirgan qattiq yozilgan sanalar:** `"Bugun 24 Oktabr"` va `"Ertaga 25 Oktabr"` statik yozilgan edi.
12. **Bron qilish formasi validatsiyasi yo‘qligi:** `<form>` tegi yo‘q edi; ism va telefon kiritilmasdan ham `"Tasdiqlash"` tugmasini bossa bo‘lardi va tanlangan sana/vaqt/zona tasdiqlash xabarida ko‘rsatilmasdi.
13. **FAQ akkordeoni:** Barcha 4 ta savol boshidan ochiq holatda chiqarilgan edi (`hidden` klassi qo‘yilmagan).
14. **Menyu filtri bugi:** `menyu` sahifasidagi `"Issiq & Sovuq Ichimliklar"` (`drinks`) filtri faqat choy va limonadlarni ko‘rsatib, asosiy qahvalarni (`specialty`) yashirib qo‘yar edi; `"Donlar ro‘yxatini ko‘rish"` tugmasi uchun alohida qovurilgan donlar bo‘limi yo‘q edi.

### D. Matn, Dizayn va Ma’lumotlardagi nomuvofiqliklar
15. **Ma’lumotlardagi qarama-qarshiliklar:**
    - Wi-Fi tezligi: bosh sahifada `300 Mbps`, bron sahifasida `100 Mbit/s`.
    - Sariyog‘ foizi: bosh sahifada `84%`, menyuda `82%`.
    - Nonushta vaqti: footer’da `08:00 — 13:00`, menyuda `08:00 — 22:00 (All-Day Breakfast)`.
    - Oshxona yopilishi: bosh sahifada `22:30`, bron sahifasida `22:00`.
    - Mo‘ljal: bosh sahifada `Mirobod bozori`, bron sahifasida `Grand Mir mehmonxonasi`.
    - Yil: `2025` o‘rniga `2026`.
16. **Imlo xatolari:** `"krossoverlar"` (`kruassanlar` o‘rniga), `"Hushbo'y kompas"`, `"Maxsus Saralangan Donalar"`, `"tandoor noni"`.
17. **Global scrollbar va mobil bar to‘qnashuvi:** `::-webkit-scrollbar { display: none; }` butun sahifa scrollbar’ini yashirar edi; `bosh_sahifa` da pastki sticky bar footer’dagi matn va havolalarni berkitib qo‘yar edi.
18. **Takrorlanuvchi `<head>` va CSS:** Har bir sahifada Material Symbols shrifti 2 marta yuklangan, `tailwind.config` va Google fontlar har sahifada takrorlangan, `<title>` barcha sahifalarda bir xil edi.

---

## 2. Amalga oshirilgan tuzatishlar va yaxshilanishlar

1. **To‘liq 5 sahifali arxitektura yaratildi:**
   - [index.html](file:///C:/Users/Hp/Desktop/n35wb/index.html) — Bosh sahifa
   - [menyu.html](file:///C:/Users/Hp/Desktop/n35wb/menyu.html) — Menyu, qidiruv, toifalar filtri va 250g qovurilgan donlar katalogi (`#beans`)
   - [biz-haqimizda.html](file:///C:/Users/Hp/Desktop/n35wb/biz-haqimizda.html) — Qovurish laboratoriyasi, jamoa va kapping ro‘yxatdan o‘tish formasi (`#cupping`)
   - [galereya.html](file:///C:/Users/Hp/Desktop/n35wb/galereya.html) — Yangi yaratilgan 12 suratli toifalangan foto galereya va Lightbox ko‘ruvchisi
   - [stol-bron-qilish.html](file:///C:/Users/Hp/Desktop/n35wb/stol-bron-qilish.html) — Dinamik sana tanlash, to‘liq validatsiyali bron formasi, OpenStreetMap xaritasi va FAQ akkordeoni
2. **Mahalliy media va SVG logotip:**
   - Barcha 28 ta ishlaydigan rasm `assets/images/` papkasiga yuklab olindi.
   - HTTP 403 bergan logotip o‘rniga vektorli [assets/logo.svg](file:///C:/Users/Hp/Desktop/n35wb/assets/logo.svg) yaratildi va favicon sifatida ulandi.
   - Barcha rasmlarga haqiqiy `alt` matnlari va `loading="lazy"` qo‘shildi.
3. **Umumiy CSS va JS modullari:**
   - [js/tailwind-config.js](file:///C:/Users/Hp/Desktop/n35wb/js/tailwind-config.js) — Barcha dizayn tokenlari va fallback shriftlar birlashtirildi.
   - [css/styles.css](file:///C:/Users/Hp/Desktop/n35wb/css/styles.css) — `scroll-behavior: smooth`, `.no-scrollbar` lokalizatsiyasi, animatsiyalar.
   - [js/app.js](file:///C:/Users/Hp/Desktop/n35wb/js/app.js) — Mobil navigatsiya drawer, `localStorage` bilan ishlaydigan Savat + qo‘shimchalar + buyurtma rasmiylashtirish, real `UZ / EN` til almashtirgichi, footer yangiliklar obunasi va huquqiy modallar (`Maxfiylik siyosati`, `Ommaviy oferta`), menyu qidiruvi/filtri, dinamik sanalar va bron tasdiqlash tizimi.
4. **Barcha ma’lumotlar yagona standartga keltirildi:**
   - Wi-Fi: `300 Mbit/s`, Sariyog‘: `82%`, Nonushta: `08:00 — 22:00 (All-Day)`, Oshxona: `22:00 gacha`, Mo‘ljal: `Grand Mir mehmonxonasi yaqinida`, Yil: `2026`.
   - `index.html` footer’iga `pb-24 md:pb-0` qo‘shilib, mobil sticky bar footer’ni yopmasligi ta’minlandi.
