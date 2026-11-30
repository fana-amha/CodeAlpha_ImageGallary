# Lumina — Responsive Image Gallery (`CodeAlpha_ImageGallery`)

A responsive, modern image gallery built with semantic HTML5, CSS Grid, smooth hover transitions, category & CSS tone filters, and an accessible JavaScript lightbox viewer.

## Features

- **Responsive CSS Grid Layout**: Adapts smoothly from 4-column desktop (with featured widescreen frames) to 3-column tablet, 2-column compact, and 1-column mobile layouts.
- **Interactive Lightbox Viewer**:
  - Previous / Next button navigation and clickable thumbnail strip
  - Keyboard shortcuts (`←` / `→` to navigate, `Esc` to close, `Z` to zoom, `Space` for slideshow autoplay)
  - Touch swipe support on mobile devices
  - Click-to-zoom toggle and slideshow autoplay mode
- **Hover Effects & Smooth Transitions**: Subtle card elevation, image scale zoom, glassmorphic caption reveal, and smooth image cross-transitions.
- **Bonus Filters & Search**:
  - **Category Filters**: `All`, `Nature`, `Architecture`, `Urban`, `Minimal`
  - **CSS Tone Filters**: `Original`, `Noir`, `Warm`, `Cool`, `Vivid` (live across both the gallery grid and lightbox)
  - **Live Search**: Filter frames instantly by title, category, or description

## Project Structure

```text
├── index.html      # Semantic gallery & lightbox markup
├── styles.css      # Responsive CSS Grid, glassmorphic controls, filters & transitions
├── script.js       # Filtering, search, lightbox navigation, zoom, slideshow & keyboard/touch handlers
├── images/         # Local gallery photographs
└── README.md
```

## Getting Started

Open `index.html` directly in any modern web browser, or serve locally:

```bash
npx serve .
```
