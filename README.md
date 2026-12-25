# Maira Developer portfolio
Static site, no build step. Deploy on Vercel with framework preset "Other" and no build command.

- Preview: open `index.html`, or run `python3 -m http.server`.
- Domain tags and sitemap: `python3 set-domain.py https://your-domain`
- Edit CSS/JS in `src/`, then regenerate the minified files:
  `npx esbuild@0.24.0 src/styles.css --minify --loader:.css=css --outfile=assets/css/styles.min.css --allow-overwrite`
  `npx esbuild@0.24.0 src/main.js --minify --outfile=assets/js/main.min.js --allow-overwrite`
- Contact form opens the visitor's email app (mailto). It does not use Web3Forms.
- New CV: replace `Maira-Memon-CV.pdf` and `assets/img/maira-cv-preview-1406.webp`.
