# nols — portfolio

Personal portfolio of Noelia Intriago, live at https://noeliaintriago.github.io. Plain HTML, CSS and JavaScript: no build step.

- `index.html`: page structure (default English text, with `data-i18n` keys)
- `i18n.js`: all text in English and Spanish, plus the `PROJECTS` and `SKILLS` data
- `main.js`: rendering, language and theme toggles, sticky nav
- `style.css`: styles, light and dark themes
- `assets/`: project icons, screenshots and the link-preview image (`og.png`)
- `case/accounts-payable.html`: the accounts payable case study (text and data in `i18n.js`, under `case.*` and `CASE`)
- `cv/`: CV source (`cv.html`) and the generated PDFs

## Run locally

```sh
python -m http.server 8000
# open http://localhost:8000
```

## Add a project screenshot

Put the image in `assets/` and add `shot: 'assets/file.jpg'` to the project in `i18n.js`.
Projects with a screenshot get a wide card automatically.

## Regenerate the CV PDFs

Edit `cv/cv.html`, then:

```sh
cd cv
for l in en es; do
  google-chrome-stable --headless=new --no-pdf-header-footer --virtual-time-budget=6000 \
    --print-to-pdf=noelia-intriago-cv-$l.pdf "file://$PWD/cv.html?lang=$l"
done
```
