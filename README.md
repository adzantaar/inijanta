# Adzanta Anandapa Rusata — Portfolio

React + Vite + Tailwind CSS v4 + Motion + Lucide.

## Edit your content
Everything lives in **`src/content/site.js`** (name, photos, about text, certificates,
tools, projects, contact links). Images go in `public/assets/…` and are referenced as `assets/...`.

### Certificates
* Drop the image into `public/assets/certificates/` and add one object to `certificates`.
* Or use the **Edit content** dock (bottom-right) in the browser: add / edit / delete certificates,
  replace the hero + about photo and the project screenshots. Press **Export** to get the code + image
  files to make the changes permanent. Set `features.contentManager` to `false` before publishing.

## Run
```
npm install
npm run dev     # development
npm run build   # production build → dist/
```
