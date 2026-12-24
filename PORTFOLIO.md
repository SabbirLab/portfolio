# Sabbir Ahmed • engineering portfolio

Extract the archive, then open index.html in a browser. No installation or build is required. For a local HTTP preview, run `python -m http.server 8000` from this folder and open http://localhost:8000/.

## Publish to SabbirLab/portfolio

1. Create a branch from main and copy the extracted files into the repository root. Keep any existing CNAME, workflows and unrelated files. Merge the assets folder with your existing one.
2. Review the diff before merging. The PDF and certificate scans come from the public repository. Check that you still want all contact details and credentials visible.
3. Merge into the GitHub Pages publishing branch. Open the deployed page and check the CV, contact address, project links and certificates. Update the social preview image URL in index.html if you change the hosting address.

## Maintenance

- Edit project descriptions and categories in index.html. Filters are generated from data-category attributes. Wi-Fi and CupCarbon currently have on-page notes only. Add verified links when available.
- Change typography, colours and responsive layouts in portfolio.css. Local font licenses are in the repository root.
- Update certificate metadata in certificates.js and store the original files in assets/certificates. Use filenames without directory separators.
- portfolio.js handles themes, filters, previews, menu navigation and copy-to-clipboard. Copy requires browser permission. Email links open a mail app. There is no server endpoint or tracking.
- signal-hero.js contains the existing optional canvas animation. Browsers may restrict canvas access to local images under file URLs. Use the HTTP preview for the full effect.
- Replace assets/sahmed_CV.pdf to update the CV. Keep the filename or update both links.

## Release checks

Test mobile and desktop navigation, both themes, project and certificate filters, PDF links, Escape to close previews, text zoom, reduced motion and keyboard focus. Check every external destination before announcing a new release.
