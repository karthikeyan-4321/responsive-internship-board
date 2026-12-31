# InternshipHub — Responsive Internship Board

A beginner-friendly, responsive internship listing interface built with **semantic HTML, CSS and vanilla JavaScript**. No framework or build tools required.

> **Demo data notice:** All internship listings and companies in this project are fictional sample records. The Enquire links are demo mail links, not real application endpoints.

## Features

- Responsive layout for mobile, tablet and desktop.
- Search by role, company, domain or keyword.
- Filter by six internship domains.
- Live result count and a helpful empty-results state.
- Error state and retry interaction for future data-loading integration.
- Semantic landmarks, labelled form controls, skip link and keyboard-accessible native controls.
- Reduced-motion preference support.
- Reusable internship data rendered into cards with JavaScript.

## Project structure

```text
responsive-internship-board/
├── index.html
├── styles.css
├── script.js
├── README.md
└── screenshots/
    └── README.md
```

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Search for an internship or choose a domain from the filter.

No installation is needed.

## Deploy with GitHub Pages

1. Create a **public** repository on GitHub (for example, `responsive-internship-board`).
2. Upload `index.html`, `styles.css`, `script.js`, `README.md` and the `screenshots` folder.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select `main` and `/ (root)`, then press **Save**.
6. Wait for GitHub Pages to publish. Your preview URL will look like:
   `https://YOUR-USERNAME.github.io/responsive-internship-board/`

Replace `YOUR-USERNAME` with your GitHub username.

## Responsive testing checklist

Use browser developer tools and test these viewport widths:

| Viewport | Expected layout | Result |
|---|---|---|
| 360px mobile | Single-column cards; stacked filters; compact header | Test before submission |
| 768px tablet | Two-column cards; two-column filter panel | Test before submission |
| 1280px desktop | Three-column cards; full navigation and filter row | Test before submission |

Record the actual results after testing. Do not mark a test as passed until you have checked it.

## Accessibility checklist

- [x] Document language and page title are provided.
- [x] Main content, header, navigation and footer use semantic landmarks.
- [x] A skip link is available and visible on keyboard focus.
- [x] Search and domain controls have programmatic labels.
- [x] Native input, select, buttons and links support keyboard interaction.
- [x] Search result updates are announced using an `aria-live` region.
- [x] Reduced-motion preferences are respected.
- [ ] Run a keyboard-only test and a screen-reader check before submission.

## Screenshots

After deploying, capture your own screenshots at desktop, tablet and mobile widths. Save them in `screenshots/` with these names:

- `desktop.png`
- `tablet.png`
- `mobile.png`

Then add them below:

```md
![Desktop preview](screenshots/desktop.png)
![Tablet preview](screenshots/tablet.png)
![Mobile preview](screenshots/mobile.png)
```

## Customisation

- Edit the `internships` array in `script.js` to add or change sample cards.
- Update colours and spacing in the `:root` section of `styles.css`.
- Replace the demo email address in `script.js` with a real contact or application URL only when you have permission to do so.

## Built with

HTML5 · CSS3 · Vanilla JavaScript · GitHub Pages

---
Created as a learning project for a responsive internship board task.
