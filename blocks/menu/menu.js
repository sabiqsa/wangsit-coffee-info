/*
 * Menu block — daftar minuman/makanan + harga.
 *
 * Cara author (di dokumen / DA):
 *   | Menu                                                 |
 *   | Es Kopi Susu Gula Aren *Best seller* | Espresso, susu, gula aren | 28K |
 *   | Americano                      | Double shot, air panas    | 24K |
 *
 * Cell 1 = nama (teks miring = badge), cell 2 = deskripsi, cell 3 = harga.
 * Author bisa lupa isi cell → kode harus DEFENSIF (cek dulu baru pakai).
 */

/**
 * @param {Element} cell
 * @returns {string}
 */
const text = (cell) => (cell ? cell.textContent.trim() : '');

/**
 * @param {Element} block
 */
export default function decorate(block) {
  const list = document.createElement('ul');
  list.className = 'menu-list';

  [...block.children].forEach((row) => {
    const [nameCell, descCell, priceCell] = [...row.children];
    const name = text(nameCell);
    if (!name) return; // baris kosong → skip

    const item = document.createElement('li');
    item.className = 'menu-item';

    const head = document.createElement('div');
    head.className = 'menu-item-head';

    const title = document.createElement('h3');
    title.className = 'menu-item-name';
    // badge = teks yang di-italic author, contoh: *Best seller*
    const badgeEl = nameCell.querySelector('em');
    const badgeText = badgeEl ? badgeEl.textContent.trim() : '';
    if (badgeEl) badgeEl.remove();
    title.textContent = text(nameCell);
    head.append(title);

    if (badgeText) {
      const badge = document.createElement('span');
      badge.className = 'menu-item-badge';
      badge.textContent = badgeText;
      head.append(badge);
    }

    const price = text(priceCell);
    if (price) {
      const priceEl = document.createElement('span');
      priceEl.className = 'menu-item-price';
      priceEl.textContent = price;
      head.append(priceEl);
    }
    item.append(head);

    const desc = text(descCell);
    if (desc) {
      const descEl = document.createElement('p');
      descEl.className = 'menu-item-desc';
      descEl.textContent = desc;
      item.append(descEl);
    }

    list.append(item);
  });

  block.replaceChildren(list);
}
