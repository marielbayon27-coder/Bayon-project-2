# Kabankalan Catholic College Inc. — Landing Page

A complete, responsive institutional landing page for **Kabankalan Catholic College Inc.**,
built with HTML5, CSS3, Bootstrap 5, Bootstrap Icons, and vanilla JavaScript.

**Project Developer:** Mariel Bayon

## Official School Information

| Item | Detail |
|------|--------|
| School Name | Kabankalan Catholic College Inc. |
| Address | Guanzon St., Brgy. 1, Kabankalan City, Negros Occidental |
| Phone | +63 34 471 2574 |
| Facebook | Kabankalan Catholic College Inc. (official page name — URL not verified, not linked) |
| Tagline | "Education for Knowledge, Character, and Service." |

## Sections

- **Navigation Bar** — responsive Bootstrap navbar with smooth-scroll links and active-section highlighting.
- **Hero** — campus imagery, tagline, and calls to action (Explore Academics / Contact Us).
- **About the College** — institutional introduction using the official description.
- **Academic Programs** — cards for BSIT, BSBA, and BSA, plus a note to verify current offerings.
- **Admissions** — enrollment overview, 3-step admission process, sample requirements, and contact info.
- **Campus Life** — photo gallery of learning spaces and campus activities.
- **News & Announcements** — sample entries clearly labeled as demonstration content.
- **Contact** — official address, phone, Facebook page name, and a demonstration contact form.
- **Footer** — school info, navigation links, and copyright notice.

## Design

- Royal blue / white / gold color palette
- Modern typography, clean layout
- Smooth scroll, scroll-reveal animations, hover effects
- Fully responsive (mobile-first, Bootstrap 5 breakpoints)

## Folder Structure

```
bayon-project-2/
├── index.html          # Main landing page
├── css/
│   └── style.css       # Custom styles (palette, layout, animations)
├── js/
│   └── script.js       # Navbar, scroll spy, reveal animations, demo form
├── assets/
│   └── img/            # Local campus/life imagery (see assets/img/README.md)
├── .nojekyll           # Enables GitHub Pages deployment from root
└── README.md
```

## Run Locally

No build step required. Serve the folder with any static server:

```bash
# Python
python -m http.server 8000

# PHP (XAMPP)
# Place the folder under htdocs and open http://localhost/Bayon-project-2
```

Then open `http://localhost:8000` (or the XAMPP URL) in a browser.

## GitHub Pages Deployment

1. Push this repository to GitHub.
2. In **Settings → Pages**, set the source to **Deploy from a branch** → `master` (or `main`) → `/ (root)`.
3. The site will be available at `https://<username>.github.io/bayon-project-2/`.

The `.nojekyll` file ensures the `assets/` and `css/` folders are served correctly.

## Notes & Disclaimers

- The **contact form is a demonstration only** and is not connected to a backend.
- **News articles are sample content** for layout preview.
- **Admission requirements and schedules are placeholders** — confirm with the college.
- **No map is embedded** until the exact campus pin location is verified.
- Campus photos are illustrative imagery; they are not official photographs of KCC facilities.
- The official Facebook page is referenced by name only; no URL was invented.
