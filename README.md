# Project Forge

Project Forge is a static coding challenge generator that can run from GitHub Pages with no build step.

## Files

- `index.html` is the app shell.
- `styles.css` contains the responsive visual design.
- `script.js` contains the generator data and browser behavior.
- `assets/project-forge-art.png` is the generated artwork used by the page.

## Publish With GitHub Pages

1. Create a GitHub repository named `project-forge`.
2. Upload these files to the repository root.
3. Open the repository settings.
4. Go to Pages.
5. Set the source to deploy from the main branch and the root folder.
6. Save, then open the Pages URL after GitHub finishes publishing.

## Customize Prompts

Edit the arrays in `script.js`:

- `products` for app ideas.
- `twists` for strange themes.
- `constraints` for technical rules.
- `bonuses` for stretch goals.

Keep labels short so the interface stays clean on phones.
