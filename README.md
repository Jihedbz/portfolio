# Portfolio

Static portfolio site for Jihed Bouazizi. No build step: plain HTML, CSS and JavaScript.

## Publish on GitHub Pages

1. Create a new public repository on GitHub. For a root URL, name it `JihedBouazizi.github.io`.
2. Put `index.html`, `style.css`, `script.js` and this `README.md` at the root of the repository.
3. Push:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/JihedBouazizi/JihedBouazizi.github.io.git
   git push -u origin main
   ```
4. In the repository, go to **Settings → Pages**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. After a minute or two the site is live at `https://jihedbouazizi.github.io/`.

If you use a different repository name, the URL becomes `https://jihedbouazizi.github.io/<repo-name>/`.

## Editing

- Content lives in `index.html`.
- Colors and spacing are CSS variables at the top of `style.css`.
