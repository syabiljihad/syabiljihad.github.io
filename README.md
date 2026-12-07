# Portfolio Website

Website portfolio peribadi — ringkas, responsif (telefon & desktop), ada mod gelap/terang, dan mudah diedit.

## Cara edit kandungan
Semua teks (nama, jawatan, kemahiran, pengalaman, projek, hubungan) ada dalam **`data.js`**. Edit fail itu sahaja — tak perlu sentuh HTML/CSS.

- Gambar profil & gambar projek → letak dalam folder `assets/`, kemudian tulis path dalam `data.js`.
- CV → letak `assets/resume.pdf`.

## Tengok secara lokal
Buka `index.html` terus dalam browser, atau:

```bash
python3 -m http.server 8000
```

kemudian buka http://localhost:8000

## Publish percuma dengan GitHub Pages
1. Push ke branch `main`.
2. GitHub repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
3. Website akan live di `https://<username>.github.io/portfolio/` dalam beberapa minit.
