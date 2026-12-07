# Portfolio — Muhammad Syabil Jihad

Website portfolio peribadi berdasarkan gaya laman Wix asal: hitam-putih, tajuk bercahaya, galeri video & gambar dengan lightbox. Statik sepenuhnya (HTML/CSS/JS), tiada build.

## Cara edit
| Fail | Isi |
| --- | --- |
| `data.js` | Nama, jawatan, bio, toolkit, pengalaman kerja, hubungan |
| `works.js` | Senarai koleksi kerja (video, VFX, animasi, 3D, branding, design) |
| `assets/` | Gambar (WebP), poster video, logo syarikat |

- **CV**: letak `assets/resume.pdf`, kemudian set `resume: "assets/resume.pdf"` dalam `data.js`. Butang *Download CV* akan muncul.
- **Video** dimainkan terus dari pelayan video Wix (`video.wixstatic.com`) sebab saiznya terlalu besar untuk GitHub (~320MB). Jangan padam video tu dari akaun Wix.
- **Tambah projek**: tambah objek baru dalam `works.js` (contoh ikut koleksi sedia ada). Untuk gambar, letak fail dalam `assets/img/...` dan isi `src` + `thumb`.

## Tengok secara lokal
```bash
python3 -m http.server 8000
```
Buka http://localhost:8000

## Live
GitHub → **Settings → Pages** → Deploy from a branch → `main` / `(root)`.
URL: https://syabilmotion.github.io/portfolio/
