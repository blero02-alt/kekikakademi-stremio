
# KekikAkademi (Demo) — Stremio Addon

Ky është një shembull *i sigurt* dhe funksional i një **Stremio addon** që shfaq një katalog të vogël filmash/serialesh turke
nga burime zyrtare (p.sh. YouTube/TRT). Shërben si bazë që ju ta zgjeroni me burime ligjore.

## Si ta përdorësh lokalisht
```bash
npm install
npm start
```
Pastaj në Stremio → Addons → Install via URL → fut:
```
http://localhost:7000/manifest.json
```

## Deploy në Vercel (shumë i thjeshtë)
1. Krijo një account falas në https://vercel.com/
2. Kliko **New Project** → **Import** këtë folder (ose ngarko si zip).
3. Build command: `npm install`
4. Output dir: (bosh)
5. Start command: `node server.js` (ose përdor vercel.json)

Pas deploy do marrësh një URL si:
```
https://kekikakademi-stremio-yourname.vercel.app/manifest.json
```
Fute këtë URL në Stremio.

## Personalizim
- Shto tituj të tjerë në `catalog` te `server.js`.
- Për çdo `id`, shto link-un zyrtar në `streams`.
- Mos shto burime që shkelin të drejta autori.
