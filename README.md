# 🪷 Living Memorial — Shri. Vayu Nandana Rao Nandipati

A beautiful, interactive living memorial where family, friends, students and
colleagues of Sri Vayu Nandana Rao Nandipati Garu can share tributes,
light virtual candles, and celebrate his life together.

---

## ✨ Features

- **Hero Memorial** — Portrait, life dates, live tribute & candle counters
- **Life Story** — Biography with timeline of his journey
- **Photo Gallery** — Annadanam event photos with lightbox
- **Tribute Wall** — Anyone can post a memory (name + relationship required)
- **Virtual Candles** — Light a candle in his memory with your name
- **Admin Mode** — PIN-protected management to delete inappropriate content
- **Fully Responsive** — Works beautifully on mobile and desktop

---

## 🔐 Admin PIN

The default admin PIN is: **2605**

To change it, open `src/App.js` and update this line near the top:
```js
const ADMIN_PIN = '2605'; // Change this to your preferred PIN
```

Access admin mode via the "Admin" button in the top-right nav, or the
"Family Admin" link in the footer.

---

## 🚀 Deploy to Netlify (Free — 5 minutes)

### Option A: Drag & Drop (Easiest)
1. Run `npm install` then `npm run build` in this folder
2. Go to [app.netlify.com](https://app.netlify.com)
3. Sign up free → drag the `build/` folder onto the page
4. Your site goes live instantly with a URL like `https://random-name.netlify.app`
5. Rename it in Site Settings → e.g. `vayunandanarao.netlify.app`

### Option B: GitHub + Auto-deploy
1. Push this folder to a GitHub repository
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import from Git"
3. Connect GitHub → select your repo
4. Build command: `npm run build` · Publish directory: `build`
5. Click Deploy — any future push auto-deploys

### Option C: Vercel
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Framework: Create React App (auto-detected)
4. Deploy — get a URL like `vayunandanarao.vercel.app`

---

## 💾 Data Storage

Tributes and candles are stored in the visitor's **browser localStorage**.
This means:
- Data persists across page refreshes on the same device/browser
- Each visitor sees tributes posted from their own device

### ⬆️ Phase 2 Upgrade (for shared data)
To make all visitors see ALL tributes together, we'll add a free Firebase/Supabase
backend in Phase 2. This is the natural next step when you're ready.

---

## 🛠 Local Development

```bash
npm install
npm start
# Opens at http://localhost:3000
```

---

## 📁 File Structure

```
memorial-app/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application
│   ├── App.css         # All styles
│   ├── images.js       # Embedded photos (auto-generated)
│   └── index.js        # React entry point
├── netlify.toml        # Netlify config
├── package.json
└── README.md
```

---

## 🔮 Phase 2 Roadmap

- [ ] Shared backend (all visitors see all tributes in real-time)
- [ ] AI memory engine — learns what Sir valued from tributes
- [ ] Education help board — community members can post/offer help
- [ ] Email notifications when new tributes are posted
- [ ] Custom domain (e.g. vayunandanarao.in)
- [ ] Anniversary reminders

---

*Built with love to honor a life beautifully lived.* 🙏
