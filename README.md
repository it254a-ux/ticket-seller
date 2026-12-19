# Talanta Sports City — match ticketing page (preview)

A self-contained static mirror of the Talanta Sports City event landing page,
rebranded for **Talanta Sports City** — same teams (Bayern Munich vs Ajax),
same date (Tue 5 Jan 2027), same pricing (from KSh 2,500 per seat), same
layout and theme.

## Preview

Open `index.html` directly in any browser, or serve the folder locally:

```powershell
cd C:\Users\USER\kakamega-sports-city
python -m http.server 8080
# then visit http://localhost:8080
```

No build step, no dependencies. Google Fonts (Anton, Barlow, Barlow Condensed)
load from the web; everything else is local.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole page: header, hero, stadium, hospitality, getting there, FAQ, footer |
| `styles.css` | Theme tokens + layout (light & dark mode) |
| `script.js` | Theme toggle, mobile menu, photo carousel, stub-link toast |
| `assets/logo.svg` | Talanta Sports City brand mark |
| `assets/hero-photo.jpg` | Hero backdrop (sunset, city lights, stadium silhouette) |
| `assets/crest-bayern.svg`, `assets/crest-ajax.svg` | Stylised team badges (placeholders — not official club logos) |
| `assets/stadium-exterior.svg`, `stadium-bowl.svg`, `stadium-stands.svg` | The 3 gallery photos (drawn placeholders) |
| `assets/stadium-plate.svg` | Photo plate used at the top of the hospitality cards |

## What is mirrored vs. adapted

Mirrored from the reference: layout, spacing, fonts (Anton + Barlow),
colour tokens (`#f6f4f0` paper, `#0e0c10` night, `#0a7a3d` primary green),
component structure (stats row, hospitality cards, FAQ accordion, trust
badges, footer columns + faint watermark mark), interactions (photo carousel,
dark/light toggle, mobile menu).

Venue details:

- Brand name and logo — Talanta Sports City
- Venue — **Raila Odinga International Stadium, Ngong Road, Nairobi**
- Map — Raila Odinga International Stadium, Nairobi; "Flying in" is via Jomo Kenyatta International Airport (NBO)
  International Airport (KIS), ~50 km
- Email — `info@talantasportscity.com` (placeholder)
- Footer copyright — © 2026 Talanta Sports City · Nairobi, Kenya

## Things to personalise

- Stadium name / seat count / stats — search `Talanta Sports City Stadium`
  and the `stats` list in `index.html`
- Price — `From KSh 2,500` in the hero
- Contact email — `info@talantasportscity.com` in the footer
- Real club crests / stadium photos — drop real image files into `assets/`
  and swap the `src` values (use only assets you have rights to)
- Sub-pages (seat map, hospitality details, about, FAQ, legal, login, etc.)
  are **not built yet** — those links are marked `data-stub` and show a
  "Preview only" toast instead of navigating.

- **Matches:** the hero shows the featured match; the *Upcoming matches* section lists every match as a card in `index.html` (copy a `match-card` block to add one). The 3 extra fixtures and prices are **sample placeholders** — replace them with your real ones.
