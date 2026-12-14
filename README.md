# Linktree LSP UNTAR (React + Vite)

## Cara jalanin
```
npm install
npm run dev
```
Buka alamat yang muncul di terminal (biasanya http://localhost:5173).

## Build
```
npm run build
```
Hasilnya ada di folder `dist`.

## Struktur
- `index.html`  : gerbang utama, memanggil `src/main.jsx`
- `src/main.jsx`: titik masuk React
- `src/App.jsx` : tampilan halaman
- `src/data.js` : **ubah nama, bio, dan link di sini**
- `src/components/LinkCard.jsx` : tombol link
- `src/components/Icon.jsx`     : ikon (instagram, website, whatsapp, email)
- `src/styles.css` : CSS dan animasi, warna ada di `:root`

## Ganti warna
Edit variabel di bagian `:root` pada `src/styles.css`.
