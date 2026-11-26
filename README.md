# wangsit-coffee-info

Situs info & promosi **WangsitCoffee** ([toko online](https://wangsit-coffee.vercel.app)), dibangun di
**Adobe Experience Manager — Edge Delivery Services**, berbasis [`adobe/aem-boilerplate`](https://github.com/adobe/aem-boilerplate).

- Live: https://main--wangsit-coffee-info--sabiqsa.aem.live/
- Preview: https://main--wangsit-coffee-info--sabiqsa.aem.page/
- Konten: [da.live](https://da.live) → `sabiqsa/wangsit-coffee-info`

## Halaman

| Path | Isi |
|---|---|
| `/` | Hero, kategori produk, produk unggulan, asal biji kopi, ajakan belanja |
| `/menu` | Katalog lengkap dengan harga (Rp) |
| `/styleguide` | Design system: warna, tipografi, spacing, radius, tombol, semua block |
| `/nav`, `/footer` | Fragment header & footer |

Semua tombol "Belanja" mengarah ke toko di Vercel.

## Fitur

### Block

| Block | Variant | Fungsi |
|---|---|---|
| `hero` | — | Layout split teks + gambar, gambar LCP di-load eager, list jadi strip info |
| `cards` | `featured`, `compact` | Grid produk; `featured` = 1 item besar + list di samping |
| `menu` | `two-columns` | Daftar nama \| deskripsi \| harga, teks miring jadi badge |
| `hours` | — | Jam buka per hari, hari ini di-highlight, status buka/tutup otomatis |
| `columns` | — | Konten bebas N kolom |
| `design-tokens` | `colors`, `spacing`, `radius`, `type` | Nampilin nilai token langsung dari CSS |
| `header` / `footer` / `fragment` | — | Bawaan boilerplate, di-restyle |

### Design system (`styles/styles.css`)

- Token 2 lapis: primitive (`--color-espresso-900`, `--color-caramel-400`, …) → semantic (`--text-color`, `--accent-color`, …)
- Tipografi serif untuk heading, system font untuk body (0 KB web font)
- Skala spacing kelipatan 4 (`--space-1` … `--space-8`), radius 2 / 4 / 8px
- Tombol `primary`, `secondary`, `accent` dari format teks author (bold / italic / bold+italic)
- Section style: `cream`, `dark`, `center`, `split` (bisa digabung)
- Eyebrow otomatis: paragraf bold pendek di atas heading
- Kontras teks lolos WCAG AA, fokus keyboard terlihat, `prefers-reduced-motion` dihormati

### Performa & keamanan

- Tanpa build step, vanilla ES modules
- Loading 3 fase (eager / lazy / delayed), target Lighthouse 100
- Trusted Types + CSP di `head.html`
- Responsif dicek di 320 / 768 / 1024 / 1440px

## Struktur

```
blocks/       satu folder per block (js + css)
scripts/      scripts.js (logika project), aem.js (vendored, jangan diedit)
styles/       styles.css (design system), fonts.css, lazy-styles.css
images/       ilustrasi SVG
content/      konten simulasi untuk dev lokal (tidak di-serve)
da-content/   konten format author untuk di-upload ke da.live
```

## Develop

```bash
npm install
```

```bash
npm start
```

Dev server di http://localhost:3456 memakai konten dari `content/`.

```bash
npm run lint
```

Kode ter-deploy otomatis saat push ke `main` (AEM Code Sync). Konten dipublish terpisah dari da.live.
