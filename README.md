# Ayesha & Shakib — Royal Islamic Digital Wedding Invitation

A luxury, mobile-first Royal Islamic wedding invitation website (Emerald Green, Champagne Gold & Ivory theme) with an interactive **65% scratch-to-reveal** wedding date & countdown gate.

**Brand:** LUMINOSOFT  
**Repository:** `https://github.com/3894-tech/-wedding.git`  
**Expected Live URL:** `https://3894-tech.github.io/-wedding/`

---

## Key Features
- Full-screen Royal Emerald & Gold animated envelope opening
- Groom's name strictly **SHAKIB** (`शाकिब`)
- Strict date privacy in UI: no date, time, Islamic date, or countdown is displayed anywhere until the visitor scratches at least **65%** of the scratch card
- Interactive HTML5 Canvas scratch card with live progress bar and golden sparkle reveal animation
- Gated countdown timer visible **only** after scratching
- Original invitation card lightbox viewer (`assets/original-card.jpg`)
- Interactive photo gallery (`assets/gallery/photo-1.jpg` … `photo-4.jpg`)
- Google Maps venue section (`QPXX+H8G Manjargaon, Maharashtra.`) with `GET DIRECTIONS` button
- Clickable `tel:` contact buttons (`9960326608`, `9370663202`)
- WhatsApp share link containing **only** names and invitation URL (no date or time)
- Manual background music toggle (no autoplay)

> **Security Note:** On a static host like GitHub Pages, client-side JavaScript cannot prevent someone from inspecting downloaded JS files to read hidden values. For cryptographic confidentiality, deliver the event details from a backend API only after scratch verification.

---

## GitHub Pages Deployment

```bash
git init
git add .
git commit -m "Royal Islamic wedding invitation: Ayesha & Shakib"
git branch -M main
git remote add origin https://github.com/3894-tech/-wedding.git
git push -u origin main
```

In GitHub → **Settings** → **Pages** → **Deploy from a branch** → **`main`** / **`/ (root)`** → **Save**.
