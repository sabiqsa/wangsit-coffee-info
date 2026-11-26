/**
 * Hero block — split layout: teks di kiri, gambar di kanan (desktop).
 *
 * Author cukup nulis 1 cell: gambar + H1 + paragraf + tombol + (opsional) list info.
 * JS memisahkan gambar ke kolom sendiri, jadi author nggak perlu mikirin layout.
 *
 * Gambar hero = LCP (Largest Contentful Paint) → eager & prioritas tinggi.
 * @param {Element} block
 */
export default function decorate(block) {
  const content = document.createElement('div');
  content.className = 'hero-content';

  const media = document.createElement('div');
  media.className = 'hero-media';

  // kumpulkan semua isi cell (defensif: author bisa bikin 1 atau 2 cell)
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    [...cell.children].forEach((el) => {
      const picture = el.tagName === 'PICTURE' ? el : el.querySelector('picture');
      // paragraf yang isinya cuma gambar → pindah ke kolom media
      if (picture && el.textContent.trim() === '') media.append(picture);
      else content.append(el);
    });
  });

  const img = media.querySelector('img');
  if (img) {
    img.loading = 'eager';
    img.fetchPriority = 'high';
  }

  // list di hero = strip info singkat (jam buka, alamat, dst.)
  const info = content.querySelector('ul');
  if (info) info.className = 'hero-info';

  block.replaceChildren(content);
  if (media.children.length) block.append(media);
  else block.classList.add('no-media');
}
