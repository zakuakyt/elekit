# EleKit — Electronics Kits for Teens

A clean, modern e-commerce website for EleKit, a company that sells soldering and electronics kits for teenagers.

## Stack

- Pure HTML, CSS, JavaScript — zero dependencies, zero build step
- Deployable to GitHub Pages with one push

## Local Development

Just open `index.html` in your browser. No build step needed.

```bash
# Or use a local server (optional, for cleaner experience)
npx serve .
# or
python3 -m http.server 8080
```

## Deploy to GitHub Pages

### Option 1 — Automatic (GitHub Actions)

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, select **GitHub Actions**
4. Push to `main` — the site deploys automatically

### Option 2 — Manual

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, select **Deploy from a branch**
4. Choose `main` and `/ (root)`
5. Save — your site is live at `https://yourusername.github.io/elekit`

## Project Structure

```
elekit/
├── index.html              # Main page
├── css/
│   └── style.css           # All styles
├── js/
│   └── main.js             # Products, cart, animations
└── .github/
    └── workflows/
        └── deploy.yml      # GitHub Actions CI/CD
```

## Design Notes

- **Aesthetic**: Industrial minimalism × color pops. Inspired by Teenage Engineering.
- **Typography**: Barlow Condensed (display) + Barlow (body) + Space Mono (labels/mono)
- **Colors**: Off-white base, black primary, yellow/red/blue/green accents
- **Features**: Product filter, canvas-drawn product art, cart drawer, scroll animations, mobile menu

## Customization

Products are defined in `js/main.js` in the `products` array. Each product has:

```js
{
  id: 1,
  name: "SynthWave MK-1",
  desc: "8-bit synthesizer...",
  price: 49,
  level: "beginner",     // beginner | intermediate | advanced
  parts: 47,
  hours: "3–5 hrs",
  emoji: "🎛️",
  color: "#f5c800",      // accent color used in canvas art
  bgColor: "#0a0a0a",    // card background
  isNew: true,           // shows "New" badge
  isFeatured: true,      // shows as large featured card
}
```
