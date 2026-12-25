![Engineering portfolio • Web development](./cover.svg)

[Live portfolio](https://sabbirlab.github.io/portfolio/) · [Deployment history](https://github.com/SabbirLab/portfolio/actions)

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

## Updating the portfolio

Choose **Admin Login** in the footer or run `admin` in the terminal. Select **Open visual dashboard**. Sign in on GitHub as SabbirLab. The dashboard verifies the account before delivering any editing tools.

Edit your content and use **Preview**. Choose **Publish changes** to commit the updated homepage directly to `main`. The dashboard shows the commit link while GitHub Pages deploys. Wait for **Published. Your changes are live.** or check **Deployment status**. You can also use **Download backup** to keep a local copy.

If GitHub reports that the homepage changed, download your draft, reload the current page and reapply the edits. Use **Lock dashboard** when finished. Sign out of GitHub separately on shared devices.

After committing to `main`, check [deployment history](https://github.com/SabbirLab/portfolio/actions) and verify the live page. To undo an update, restore the previous version from file history in a new commit.

## Terminal

Select the floating **CLI** button or **Terminal** in the footer. Commands run inside the page and only access portfolio features. They cannot run system commands or publish edits.

| Command | Result |
| --- | --- |
| `help` | List commands and section names |
| `about`, `skills`, `research`, `contact` | Read profile details |
| `projects` or `projects matlab` | List projects or search by keyword |
| `open 4` | Open the fourth project's engineering notes |
| `go lab`, `go education` | Jump to a section |
| `admin` | Open the private dashboard sign-in |
| `theme`, `clear`, `exit` | Switch theme, clear output or close the terminal |

Use the up and down arrows for command history and Escape to close. Ctrl+K or Command+K opens project search on the main page.

## Run locally

From the repository root, run the following command with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:8000/).

## Maintenance

| Files | Purpose |
| --- | --- |
| `index.html` | Public page, project content and embedded page data |
| `editor.html`, `editor.js` | Dashboard sign-in link and fallback for cached pages |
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
