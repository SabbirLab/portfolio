# Sabbir Ahmed - Portfolio

Personal portfolio of **Sabbir Ahmed**, EEE undergraduate at United International University (UIU), Bangladesh. Researcher at CENTeR and member of the UIU Mars Rover Team.

**Live site:** https://sabbirlab.github.io/portfolio/

Plain HTML, CSS and JavaScript. No framework, no build step, no paid hosting. Deploys directly on GitHub Pages.

---

## Table of contents

1. [What is on the site](#1-what-is-on-the-site)
2. [Folder structure](#2-folder-structure)
3. [Every file in `assets/`](#3-every-file-in-assets)
4. [Quick start](#4-quick-start)
5. [Publish with GitHub Pages](#5-publish-with-github-pages)
6. [How to update things](#6-how-to-update-things)
7. [The signal intro (photo and name animation)](#7-the-signal-intro-photo-and-name-animation)
8. [Contact form setup](#8-contact-form-setup)
9. [Light and dark theme](#9-light-and-dark-theme)
10. [Certificates section](#10-certificates-section)
11. [CV file](#11-cv-file)
12. [Troubleshooting](#12-troubleshooting)
13. [Performance, accessibility and privacy](#13-performance-accessibility-and-privacy)
14. [Before you publish: checklist](#14-before-you-publish-checklist)
15. [Roadmap](#15-roadmap)
16. [Credits and license](#16-credits-and-license)

---

## 1. What is on the site

| # | Section | What it shows |
|---|---------|---------------|
| - | Hero | Name, one-line role, best result (URC 2026, team result), links to GitHub, LinkedIn, CV and email. Opening animation: dots form the name and the portrait. |
| 01 | About | Short bio, portrait, base, university and field. |
| 02 | Selected work | 8 project cards with photo or pattern art, tags, description and GitHub links. |
| 03 | Experience | CENTeR (Group Team Lead, Networking Team), UIU Mars Rover Team (electrical sub-team), student leadership. |
| 04 | Milestones | ARC 2025, URC 2025, tuition waiver. Team results are marked as team results. |
| 05 | Education and toolkit | BSc EEE (UIU), Diploma in Electrical Technology (Gopalganj Polytechnic Institute), SSC (Al-Isalah Academy Bagerhat), skill tags. |
| 06 | Certificates | Cards built automatically from `certificates.js`, with category filter buttons. |
| 07 | CV | Download and view buttons. Buttons hide themselves if the PDF is missing. |
| - | Contact | Email, live Dhaka clock, social links, message form. |

Extra features:

- Light and dark theme with a toggle. Choice is remembered.
- Mobile menu, skip-to-content link, keyboard focus outlines.
- Live local time in Dhaka.
- Photo fallbacks: if an image is missing, the page shows a clean fallback (initials circle or pattern art) instead of a broken icon.

---

## 2. Folder structure

```
portfolio/
|-- index.html          Page content, all CSS and the main JavaScript
|-- signal-hero.js      Opening animation (dots form name + portrait)
|-- certificates.js     YOUR certificate list (edit this file only)
|-- README.md           This file
`-- assets/
    |-- portrait.jpg
    |-- umrt-logo.webp
    |-- uiu-logo.png
    |-- arc-2025-trophies.jpg
    |-- urc-2025.jpg
    |-- uiu-waiver.jpg
    |-- autocad.jpg
    |-- project-wifi.jpg
    |-- project-voice.jpg
    |-- project-bus.jpg
    |-- project-transformer.jpg
    |-- project-iot.jpg
    |-- project-builds.jpg
    |-- diploma-institute.jpg
    |-- school.jpg
    |-- sahmed_CV.pdf
    `-- certificates/   Certificate images and PDFs
```

Old files `style.css` and `script.js` from earlier versions are **not used any more**. They can be deleted. Everything now lives in `index.html`, `signal-hero.js` and `certificates.js`.

**Rule:** `index.html`, `signal-hero.js`, `certificates.js` and the `assets/` folder must stay together in the same folder. File names are case sensitive on GitHub Pages (`Portrait.jpg` is not `portrait.jpg`).

---

## 3. Every file in `assets/`

| File | Used in | Notes |
|------|---------|-------|
| `portrait.jpg` | Header avatar, hero photo, About photo, intro animation | Square-ish, face near the top, plain background works best. Keep under 500 KB. |
| `umrt-logo.webp` | Project 01 card | UIU Mars Rover Team badge. |
| `uiu-logo.png` | Education | University logo. |
| `arc-2025-trophies.jpg` | Milestones, ARC card | Trophy photo. |
| `urc-2025.jpg` | Milestones, URC 2025 card | Must be a real URC **2025** photo, because the caption says 2025. |
| `uiu-waiver.jpg` | Milestones, tuition waiver card | |
| `autocad.jpg` | Project 07 | Optional. Falls back to pattern art. |
| `project-wifi.jpg` | Project 02 | Optional. |
| `project-voice.jpg` | Project 03 | Optional. |
| `project-bus.jpg` | Project 04 | Optional. |
| `project-transformer.jpg` | Project 05 | Optional. |
| `project-iot.jpg` | Project 06 | Optional. |
| `project-builds.jpg` | Project 08 | Optional. |
| `diploma-institute.jpg` | Education | Optional. Falls back to a "GPI" circle. |
| `school.jpg` | Education | Optional. Falls back to an "AIA" circle. |
| `sahmed_CV.pdf` | CV section | Public file. See [CV file](#11-cv-file). |
| `certificates/` | Certificates section | Put certificate files here. |

"Optional" means the page works without it. For project cards, a missing photo simply keeps the built-in pattern art.

Picture tips:

- Project photos: landscape, about 1200 x 800 px, under 500 KB.
- School and institute photos are cropped into circles, so square-ish photos work best.
- Use JPG for photos, PNG or WebP for logos.

---

## 4. Quick start

Run locally to preview before you upload.

**Option A: open the file**

Double-click `index.html`. Most things work. Two things behave differently because of browser security on `file://`:

- The opening animation forms the **name only** (the browser blocks reading the photo on `file://`).
- The CV "missing file" check is skipped.

**Option B: local server (recommended)**

```bash
cd portfolio
python3 -m http.server 8000
```

Open http://localhost:8000. Everything behaves like the live site.

---

## 5. Publish with GitHub Pages

1. Create a **public** repository named `portfolio` (site address will be `https://YOUR-USERNAME.github.io/portfolio/`). For a root address use a repository named `YOUR-USERNAME.github.io`.
2. Upload `index.html`, `signal-hero.js`, `certificates.js`, `README.md` and the `assets` folder to the repository root. Upload the folder, not a ZIP file.
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. Wait 1 to 2 minutes. After every change, wait again, then hard refresh with **Ctrl+Shift+R** (Cmd+Shift+R on Mac).

Editing on GitHub: open a file, click the pencil icon, edit, then **Commit changes**. Pages redeploys by itself.

---

## 6. How to update things

All text lives in `index.html`. Use your editor's search (Ctrl+F) to find the words you want to change.

### Change the name, role or best-result line (hero)

Search for `hero-name`, `hero-role`, `hero-proof`. The name is two `<span>` words inside the `<h1>`. The intro animation reads the name from there, so the dots always follow the text you write.

### Add a new project card

1. Copy one full `<article class="project-card"> ... </article>` block.
2. Paste it after the last card.
3. Change the number in `<span>08</span>`, the tags, title, description and GitHub link.
4. Optional photo: save it as `assets/project-yourname.jpg` and set the `src` of the `project-photo` image to that path.

Write what **you** built, and include measured results (accuracy, efficiency, error, range, cost) where you have them. Numbers make a project credible.

### Add or change a milestone

Copy an `<article class="achievement-card">` block. Keep the wording factual and keep team results labelled as team results. Make sure the photo matches the year in the caption.

### Change education or skills

Search for `education-list` and `skill-list`.

### Change social links

Search for `social-links` (contact section) and `hero-links` (top of page).

### Change the colors

At the top of the `<style>` block, edit the variables in `:root` (dark) and `html[data-theme="light"]` (light). The main accent color is `--accent`.

### Change fonts

Fonts load from Google Fonts in the `<head>`:

- **Manrope** for body text
- **DM Mono** for small labels
- **DM Serif Display** for the name in the hero

To change the name font, edit the `<link>` for Google Fonts and the `.hero-name` rule (`font-family`). Choose a font with solid strokes, because very thin fonts make the intro dots look sparse.

---

## 7. The signal intro (photo and name animation)

Files: `signal-hero.js` plus the hero parts of `index.html`.

**What happens:** dots flow across the hero like signal waveforms, then settle into your name and your portrait. When they arrive, the real name and the real photo fade in and the animation stops. Total time is about 3 seconds.

**Controls:** `Skip intro` button while it plays, `Replay intro` button afterwards, `Esc` key to skip.

**Rules built in:**

- Plays **once per browser tab session**. Reloading in the same tab shows the final page at once.
- Switched off automatically for visitors with reduced-motion settings, data saver on, very low-end devices (2 CPU cores or fewer), hidden tabs, or when the hero is not on screen.
- The real `<h1>` text and the real `<img>` are always in the page. The canvas is only decoration, so search engines and screen readers are not affected.
- If the photo is missing, slow or blocked, the name forms alone. If anything fails, the content simply appears.
- The photo must be on the same site (`assets/portrait.jpg`). That is true on GitHub Pages.

**Tuning knobs** (top of `signal-hero.js`, object `CFG`):

| Setting | Default | Effect |
|---------|---------|--------|
| `PORTRAIT_GAP_DESKTOP` | 4 | Smaller number = more dots = more face detail (slower). |
| `PORTRAIT_GAP_MOBILE` | 3 | Same, for phones. |
| `PORTRAIT_DENSITY` | 0.95 | 0 to 1, how many candidate dots are kept. |
| `PORTRAIT_GAMMA` | 1.1 | Higher = more contrast. Try 1.3 to 1.5 if your face looks faint. |
| `VIGNETTE` | true | Soft fade toward the circle edge. Set `false` for a hard disc. |
| `MAX_DESKTOP` / `MAX_MOBILE` | 6500 / 3800 | Maximum number of dots. Lower them if a device feels slow. |

Timing: `T1` (start of move), `D2` (move duration), `FADE` (dot fade-out), all in milliseconds.

**To turn the intro off completely:** delete the line `<script src="signal-hero.js"></script>` at the end of `index.html`, and delete the first small script in `<head>` that adds the class `hero-pending`. The page then shows the name and photo immediately.

**Best photo for the effect:** head and shoulders, centered, good light, plain background.

---

## 8. Contact form setup

The form uses [Formspree](https://formspree.io).

Until you set it up, the form is in **fallback mode**: pressing Send opens the visitor's email app with the message already written, addressed to your email. Nothing is lost.

To make it a real form:

1. Create a free account at formspree.io and create a new form.
2. Copy the form ID (the part after `/f/`).
3. In `index.html`, search for `your-form-id` and replace it with your ID.
4. Commit. The form now sends messages to your inbox directly.

The form already has a hidden spam trap field and properly linked labels.

---

## 9. Light and dark theme

- Button in the top menu ("Light" or "Dark").
- Choice is saved in the browser, and applied before the page draws, so there is no flash.
- Colors are defined once as CSS variables. All sections follow them.

---

## 10. Certificates section

The section builds itself from `certificates.js`. You never edit HTML for certificates.

**Add a certificate**

1. Upload the certificate image (JPG, PNG, WebP) or PDF into `assets/certificates/`.
2. Open `certificates.js` on GitHub, click the pencil icon.
3. Copy the sample block, remove the `//` marks and fill it in:

```js
{
  title: "Certificate title",
  issuer: "Organization name",
  date: "2025-07",
  category: "Course",
  file: "my-certificate.jpg",
  link: "https://example.com/verify/123"
},
```

4. Commit. Wait 1 to 2 minutes.

| Field | Required | Meaning |
|-------|----------|---------|
| `title` | yes | Name of the certificate. |
| `issuer` | yes | Who gave it. |
| `date` | no | `"2025-07"` or `"2025"`. Used to sort newest first. |
| `category` | no | Any word. Filter buttons are made from these words. |
| `file` | no | File name inside `assets/certificates/`. |
| `link` | no | Verification URL, shows a "Verify" link. |

Keep a comma after every closing brace `}`. While the list is empty, the section shows a short "being added" message. Consider hiding the section until you have a few certificates.

---

## 11. CV file

- File: `assets/sahmed_CV.pdf`. The CV section links to this exact name.
- To update the CV, upload a new PDF with the **same file name**.
- If the file is missing, the buttons hide and the section says "CV available on request".

**Privacy warning:** this PDF is public. Do not put your **phone number or home address** in the public version. Keep a full version privately for applications.

Make sure the CV matches the website (same dates, same results, same wording). Example: write "6th worldwide and Best Asian Team at URC 2025", not "won URC 2025".

---

## 12. Troubleshooting

| Problem | Cause and fix |
|---------|---------------|
| Change does not show after upload | Wait 1 to 2 minutes, then hard refresh (Ctrl+Shift+R). Try a private window. |
| Photo does not show (shows "SA" circle) | File name must be exactly `assets/portrait.jpg`. Check lower-case and `.jpg` vs `.jpeg`. On GitHub, open the file and use Rename. |
| Image shows broken or empty | Wrong file name or wrong folder. Names are case sensitive. |
| No intro animation | It plays once per tab. Click **Replay intro**. Also check: reduced-motion setting, data saver, low-end device. |
| Intro forms the name but not the photo | Opening via `file://` (browser rule), photo missing, or photo still loading. On the live site, check `assets/portrait.jpg` exists. |
| Face looks faint or noisy in the dots | Raise `PORTRAIT_GAMMA`, lower `PORTRAIT_GAP_DESKTOP`, or use a photo with a plainer background. |
| Certificates section is empty | `certificates.js` list is empty, or has a syntax error. Check for missing commas. |
| CV buttons missing | `assets/sahmed_CV.pdf` not found. Upload it with exactly that name. |
| Form opens an email app instead of sending | Expected until you replace `your-form-id`. See [Contact form setup](#8-contact-form-setup). |
| Layout looks old after update | Browser cached the old page. Hard refresh. |

---

## 13. Performance, accessibility and privacy

**Performance**

- No libraries. Total JavaScript is small.
- Images are lazy loaded. Keep each image under about 500 KB.
- The intro stops its animation loop when done, so it does not drain battery.

**Accessibility**

- Skip-to-content link, visible keyboard focus, labelled form fields, descriptive image alt text.
- Respects the "reduce motion" system setting.
- The decorative canvas is hidden from screen readers.

**Privacy**

- No analytics, no cookies. The only browser storage is the theme choice (and a flag that the intro has played in this tab).
- Your email address is public in the page code. This is normal for a portfolio, but expect some spam.

---

## 14. Before you publish: checklist

- [ ] `assets/portrait.jpg` exists and looks good.
- [ ] Every project link opens the right repository (not only your profile).
- [ ] CV has **no phone number**, and matches the website.
- [ ] Each achievement photo matches the year in its caption.
- [ ] Dates are consistent everywhere (rover team dates, CV, LinkedIn).
- [ ] Formspree ID set, or you accept the email-app fallback.
- [ ] Certificates added, or the section is hidden.
- [ ] Tested on a phone.
- [ ] Hard refresh done, and one private-window check.

---

## 15. Roadmap

- Add the URC 2026 result (3rd worldwide, team result) as a Milestones card with a matching photo.
- Turn the two or three best projects into short case studies: problem, your role, design diagram, measured results, lessons.
- Add Cadence/VLSI work (current mirror, CMOS layout) so that the listed interests have projects behind them.
- Add a link-preview image (`og:image`) so shared links show a picture.
- Add a research output when available (paper, report or poster).
- Custom domain.

---

## 16. Credits and license

- Fonts: Manrope, DM Mono, DM Serif Display (Google Fonts, Open Font License).
- Rover team badge and competition photos belong to the UIU Mars Rover Team and the event organizers. University logo belongs to United International University.
- All personal content (text, photos, CV, project write-ups) is (c) Sabbir Ahmed. All rights reserved.
- You are welcome to learn from the structure of this site. Please replace all personal content if you reuse it.

Contact: sahmedeee7@gmail.com
