# Axadov Abdulbosit — Portfolio

React + Vite asosidagi premium shaxsiy portfolio sayti.

## 1. Kompyuterda ishga tushirish
Node.js 18+ kerak (https://nodejs.org).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ papkasiga tayyor sayt
npm run preview    # build'ni tekshirish
```

## 2. Matn, rasm va havolalarni almashtirish
Hammasi bitta faylda: **`src/data/siteData.js`**

| Nima | Qayerda |
|---|---|
| Telegram havolasi | `links.telegram` → `'https://t.me/username'` (bo'sh bo'lsa tugma "tez orada" bo'ladi) |
| Asosiy rasm (Hero) | `public/images/hero.jpg` qo'ying → `person.heroImage: img('hero.jpg')` |
| About rasmi | `public/images/about.jpg` → `person.aboutImage` |
| Loyihalar | `projects` ro'yxati: `image`, `title`, `text` (rasmlar `public/images/` ichida) |
| Ranglar | `src/styles/global.css` boshidagi `:root` |

Tavsiya: rasmlar 4:5 (hero/about) va 4:3 (loyihalar) nisbatda, `.jpg`/`.webp`, 300 KB dan kichik bo'lsin.

## 3. GitHub'ga joylash (GitHub Pages)
1. github.com da yangi repo oching, masalan `portfolio` (Public).
2. Loyiha papkasida:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```
3. GitHub'da: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. **Actions** bo'limida "Deploy to GitHub Pages" tugashini kuting (1–2 daqiqa).
   Sayt: `https://USERNAME.github.io/portfolio/`

Keyingi har bir `git push` saytni avtomatik yangilaydi.

## 4. Vercel (muqobil, eng oson)
1. GitHub'ga push qiling → https://vercel.com → **Add New → Project** → repo'ni tanlang.
2. Sozlamalar avtomatik (Vite). **Deploy** bosing.

## 5. SEO
`index.html` da title, description, Open Graph va JSON-LD bor. Sayt manzili aniq bo'lgach `canonical` ichidagi `YOUR-DOMAIN.example` ni almashtiring.

## Tuzilma
```
src/
  data/siteData.js     ← barcha matn/havola/rasm
  components/          ← Navbar, Hero, Stats, Services, About, Projects, Contact, Footer
  styles/              ← global.css, layout.css, sections.css
public/images/         ← rasmlar (hozir placeholder)
.github/workflows/     ← GitHub Pages deploy
```
