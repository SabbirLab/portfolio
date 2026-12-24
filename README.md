# Sabbir Ahmed · Electrical & Electronic Engineering

[Live portfolio](https://sabbirlab.github.io/portfolio/) · [Visual editor](https://sabbirlab.github.io/portfolio/editor.html) · [Deployment history](https://github.com/SabbirLab/portfolio/actions)

I study Electrical and Electronic Engineering at United International University in Dhaka, Bangladesh. My interests include power systems, analog and mixed-signal VLSI, renewable energy and embedded systems.

## Interactive lab

[Open the lab](https://sabbirlab.github.io/portfolio/#lab) to try five short demonstrations.

- **Wi-Fi RSSI** — Move the router to cover both desks. The simulated map uses a minimum distance of 1 m and an optional 7 dB wall loss. The [ESP32 project](https://sabbirlab.github.io/portfolio/#wifi) shows the separate measurement-based map.
- **VLSI** — Toggle the two inputs of a CMOS NAND gate to discover its truth table. The diagram models transistors as ideal switches.

- **Digital logic** — Select left, right or both and advance one clock edge at a time. The walkthrough follows the seven states documented in our [Verilog controller](https://github.com/SabbirLab/ford-thunderbird-sequential-taillight-fsm). Left takes priority when both requests arrive in idle. The accompanying waveform comes from the project repository.
- **Transformer** — Compare our recorded readings of 22 V at no load and 20 V under rated load. The [100 VA transformer project](https://github.com/SabbirLab/Design-and-Construction-of-a-100-VA-Single-Phase-Step-Down-Transformer-220V-22V-) documents the measurements and calculations.
- **Solar PV** — Explore an illustrative 5 kW array with 96% conversion efficiency and a 4 kW AC limit. This simplified calculation uses a linear response to irradiance and omits shading, wiring and temperature effects. It gives instantaneous power, not energy yield or measured site data.

## Selected work

- [Sequential tail lights](https://sabbirlab.github.io/portfolio/#logic) includes a Cadence and Verilog design by Sabbir Ahmed and Hasan Rayhan Rabbe. The project reports 12 successful testbench checks.
- [Transformer test](https://sabbirlab.github.io/portfolio/#transformer) explains the difference between voltage regulation and efficiency.

- [Residential electrical design](https://sabbirlab.github.io/portfolio/#building) covers the load calculations, lighting plan and power distribution for a six-storey building.
- [UIU Mars Rover Team](https://sabbirlab.github.io/portfolio/#rover) describes my work on electronics integration and subsystem testing.
- [MATLAB voice access system](https://sabbirlab.github.io/portfolio/#voice-access) compares recorded speech with reference samples using frequency analysis and normalized cross-correlation.

## Update the portfolio without writing code

1. Open **Admin Login** in the footer and choose **Open portfolio editor**. The editor loads the current public homepage. Anyone can make a local copy. GitHub checks repository permissions when publishing.
2. Pick a section to edit. Use **Save draft** to keep a copy in this browser on this device. Reopen the editor and choose to resume the draft. **Discard draft** removes the browser copy and reloads the live page.
3. Select **Preview** and review the text, images and links. The preview uses relative site files. Check the live CV and external links again after publishing.
4. Select **Publish changes** and **Download index.html**. If the browser adds a suffix such as `(1)`, rename the downloaded file to exactly `index.html`. The page includes new uploads and references the existing repository assets.
5. Choose **Open GitHub** and sign in with an account that can write to [SabbirLab/portfolio](https://github.com/SabbirLab/portfolio). Upload only the new `index.html` to the repository root on `main`. Check the filename, enter a short summary and select **Commit changes**. If GitHub requires a pull request, merge the reviewed change through that workflow.
6. Wait for [GitHub Pages](https://github.com/SabbirLab/portfolio/actions) to finish deploying. Refresh the live site and check your changes. If the editor warns that the public page changed while you were editing, start from the current version and reapply your edits to avoid overwriting someone else's work.

### What can I change?

| Editor section | Content |
| --- | --- |
| Profile | Name, headline, bio, availability, card subtitle, footer text, portrait and PDF CV |
| Contact | Email, location and social links |
| Expertise | Four card skills, tools and expertise cards |
| Research | Proposed studies, metrics and separate research records with optional report links |
| Background | Education, roles, awards text and academic recognition |
| Projects | Add projects, edit categories, images, links and notes, or remove non-featured projects. The five linked projects stay editable in place to preserve homepage links. |
| Certificates | Add, edit or remove credentials, verification links and certificate scans |

Use JPG, PNG or WebP images. The CV accepts PDF, and certificates accept images or PDF. Each upload can be up to 4 MB. The editor limits the exported page to 12 MB including embedded files. Compress large images before uploading. Keep backups of original files.

**Privacy** — The editor does not ask for a password or access token. Only enter GitHub credentials on GitHub. Drafts use IndexedDB and can be lost if browser data is cleared. Published content, previous revisions and files in this public repository can be read by others. Check CVs and certificates for private information before publishing.

## Prepare a project before publication

Under **Projects → Private project draft**, save one unfinished project locally. You can enter partial notes, leave fields blank, and return from the same browser. This separate saved draft stays out of normal previews and downloads. A person using your browser profile could still access it. Back up your work elsewhere before clearing site data.

Once the results are ready, fill in the design and test conditions, results, limitations and image. Select **Add to Projects**, review the new card, save the page draft and publish using the steps above. Use **Clear** in the private project window to remove the separate working copy.

Use the **Research** tab to edit study questions and metrics. Add a research record only when you have work to report. Include the status, date, authors, methods and findings, with an optional HTTPS link to the report.

## Terminal

Select the floating **CLI** button or **Terminal** in the footer. Commands run inside the page and only access portfolio features. They cannot run system commands or publish edits.

| Command | Result |
| --- | --- |
| `help` | List commands and section names |
| `about`, `skills`, `research`, `contact` | Read profile details |
| `projects` or `projects matlab` | List projects or search by keyword |
| `open 4` | Open the fourth project's engineering notes |
| `go lab`, `go education` | Jump to a section |
| `theme`, `admin`, `clear`, `exit` | Switch theme, open the editor menu, clear output or close the terminal |

Use the up and down arrows for command history and Escape to close. Ctrl+K or Command+K opens project search on the main page.

## Run locally

From the repository root, run the following command with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:8000/) or [the editor](http://127.0.0.1:8000/editor.html). The editor fetches the homepage over HTTP. No build step, database or application server is needed for GitHub Pages.

## Maintenance

| Files | Purpose |
| --- | --- |
| `index.html` | Public page, project content and embedded editor data |
| `editor.html`, `editor.js` | Local form, drafts, preview and page export |
| `portfolio.css`, `console.css` | Layout, responsive styling, light and dark themes, card animation and dialogs |
| `portfolio.js`, `profile.js` | Filters, search, image viewer, contact drafts, project links, clock and motion controls |
| `lab.js`, `lab.css`, `waveform.png` | Interactive experiments, research cards and digital simulation waveform |
| `console.js` | Portfolio terminal and footer actions |
| `certificates.js` | Initial certificate list. After the first editor export, the embedded list in `index.html` takes priority. |
| `assets/` | Original images, CV and scans used by the initial page |

The contact form opens a draft in the visitor's mail application. It does not send messages automatically. The animation supports pausing and reduced motion.

**Restore an earlier homepage** — Open [index.html history](https://github.com/SabbirLab/portfolio/commits/main/index.html), open the last working version, download its raw file and upload it as `index.html` in a new commit. If a change also modified scripts or styles, restore the matching versions from the same revision. Verify the deployment before starting another draft.

## Credits and rights

Plus Jakarta Sans, Manrope and JetBrains Mono are served locally. See the included font licenses. Social icons use Font Awesome Free under CC BY 4.0. The rover team badge and competition photos belong to the UIU Mars Rover Team and event organizers. The university logo belongs to United International University.

Personal text, photos, CV and project write-ups © Sabbir Ahmed. All rights reserved. You may learn from the structure of this site. Replace personal content before reusing it.

[LinkedIn](https://www.linkedin.com/in/sabbirahmed360/) · [Email](mailto:sahmedeee7@gmail.com)
