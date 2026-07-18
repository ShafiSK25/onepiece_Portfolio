# 🏴‍☠️ One Piece Portfolio — Shaik Adam Shafi

A React + Vite portfolio styled as a One Piece adventure log. The career content comes straight from the resume, restyled as a pirate's bounty logbook.

## ✨ Highlights

- **Hero / Wanted Poster** — animated Jolly Roger, bounty, ocean waves
- **Captain's Log (About)** — parchment logbook with red spine, ruled lines
- **Devil Fruits & Haki (Skills)** — six themed skill cards
- **Bounty Board (Projects)** — 4 wanted posters pinned with red pins, slightly rotated
- **The Marina (Education)** — Marine HQ stamp + coursework chips
- **Send a Signal Flare (Contact)** — click-to-copy contact items

## 🚀 Run it

```bash
cd "C:\Users\adams\OneDrive\Desktop\anime portfolio"
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## 🏗 Build for production

```bash
npm run build
npm run preview
```

## 🗂 Structure

```
src/
  App.jsx
  main.jsx
  data/resume.js              # All content from the resume
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx                 # Captain's Log
    Skills.jsx                # Devil Fruits & Haki
    Projects.jsx              # Bounty Board
    Education.jsx             # The Marina
    Contact.jsx               # Signal Flare
    Footer.jsx
    JollyRoger.jsx            # Reusable SVG skull-and-crossbones
    WantedPoster.jsx          # Optional wanted poster component
  styles/index.css
public/
  jolly-roger.svg
```

## 🎨 Theme

- Deep ocean blue + parchment cream + treasure gold
- Fonts: **Pirata One** (titles), **Cinzel** (display), **IM Fell English SC** (body)
- Custom gold scrollbar, animated waves, swaying flag, spinning compass

Enjoy the voyage! ☠️⚓
