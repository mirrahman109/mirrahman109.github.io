# Mir Ashikur Rahman: Portfolio

A personal academic and industry portfolio built with plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Updating content: edit `data.js` only

All text, links and lists live in **[data.js](data.js)**. The page builds itself from that file.

| To… | Do this in `data.js` |
|-----|----------------------|
| Add a project / paper / job | Copy an existing `{ ... }` block in that list and change the text |
| Remove an item | Delete its `{ ... }` block |
| Hide a whole section | Remove its id from `sections` (or empty its list) |
| Reorder sections | Reorder the `sections` list (the sidebar follows) |
| Rename a section | Change it in `titles` |
| Add a social link | Add to `socials` (icons: email, linkedin, github, scholar, researchgate, orcid, x, facebook, kaggle, leetcode, codeforces, website) |
| Feature a project | Add `featured: true` |
| Add a project screenshot | Put it in `images/` and add `image: "images/name.png"` |
| Adjust the photo crop | Change `photoPosition` and `photoZoom` |
| Add a blog post | Add `{ title, description, image, url }` to `blog` (cover image in `images/`) |
| Add an activity | Add `{ image, title, description }` to `activities` (photo in `images/`) |
| Add news items | Add `{ date: "...", text: "..." }` to `news` and add `"news"` to `sections` |

Text formatting inside strings: `**bold**`, `*italic*`, `[link text](https://url)`.

The **Latest on GitHub** section loads your newest public repositories automatically, so new repos show up with no edits.

## Files

| File | Purpose |
|------|---------|
| `data.js` | **All your content** |
| `styles.css` | Theme and layout. Colours are at the top (`--accent`, `--bg`, …) |
| `app.js` | Builds the page from `data.js`. No need to touch it |
| `index.html` | Page shell. No need to touch it |
| `images/` | Photo and screenshots |
| `Mir_Ashikur_Rahman_CV.pdf` | Linked from the "Download CV" button. Replace it with a new file of the same name to update |

## Run locally

Double-click `index.html`, or use the VS Code **Live Server** extension. The GitHub section needs an internet connection.

## Free hosting

**GitHub Pages:** create a repo named `mirrahman109.github.io`, push these files, then go to Settings → Pages → Deploy from branch `main` / root. Your site will be live at `https://mirrahman109.github.io`.

**Netlify Drop:** drag this folder onto https://app.netlify.com/drop.
