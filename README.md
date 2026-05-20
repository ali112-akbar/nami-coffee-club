# Nami — The Coffee Club

A modern, animated, fully-responsive website for **Nami — The Coffee Club**, a specialty cafe located in Cascina (Pisa), Tuscany, Italy.

🌐 **Instagram:** [@nami_thecoffeclub](https://www.instagram.com/nami_thecoffeclub/)

---

## Design System

**Palette:** Black · White · Purple
- Black `#0a0a0c` — primary
- White `#ffffff` / Paper `#f6f5f8` — surfaces
- Purple `#7c4dff` — accent

**Typography:**
- `Cormorant Garamond` — display / headings
- `Inter` — body / UI

**Motion:** Scroll reveals (IntersectionObserver), animated stat counters, marquee, parallax hero, cursor-glow, CSS coffee cup mockups with steam.

---

## Project Structure

```
nami/
├── index.html          → Home page
├── menu.html           → Full menu (with category filters)
├── about.html          → Story, values, team
├── contact.html        → Contact form, map, FAQ
├── css/
│   └── style.css       → Complete stylesheet
├── js/
│   └── script.js       → Animations, filters, form
├── images/             → (drop product photos here)
├── .vscode/
│   ├── settings.json   → Editor config
│   ├── extensions.json → Recommended extensions
│   └── launch.json     → Debug profiles
└── nami.code-workspace → VS Code workspace
```

---

## Running locally

### Option 1 — Live Server (recommended)
1. Open the folder in VS Code
2. Install the **Live Server** extension (you'll be prompted automatically)
3. Right-click `index.html` → **Open with Live Server**
4. The site opens at `http://localhost:5500`

### Option 2 — Just open the file
Double-click `index.html`. Works in any modern browser.

---

## Features

- ✦ Fully responsive (mobile, tablet, desktop)
- ✦ Scroll-triggered reveal animations
- ✦ Animated number counters
- ✦ Coffee cup CSS mockups (light, dark, purple variants)
- ✦ Steam animations
- ✦ Sticky menu category filter
- ✦ Cursor-glow follower (desktop)
- ✦ Hero parallax effect
- ✦ Marquee text strip
- ✦ Smooth scroll
- ✦ Accessible (semantic HTML, reduced-motion support, keyboard-friendly)
- ✦ Italian content (Tuscany context, Italian menu items)

---

## Customizing

**Update content:** edit text directly in the `.html` files.
**Update palette:** change CSS custom properties at the top of `css/style.css` (`:root` block).
**Update Instagram handle:** find & replace `nami_thecoffeclub`.
**Update contact info:** edit `contact.html` and footers across all pages.

---

## License

Made for Nami — The Coffee Club, 2026.
