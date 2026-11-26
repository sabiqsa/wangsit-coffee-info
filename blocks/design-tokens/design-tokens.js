/*
 * Design Tokens block — dipakai di halaman /styleguide.
 * Nilainya DIBACA LANGSUNG dari CSS (getComputedStyle), jadi styleguide
 * tidak pernah basi: ganti token di styles.css → styleguide ikut berubah.
 *
 *   | Design Tokens (colors)  |
 *   | --text-color | Warna teks utama |
 *
 * Variant: colors (default) · spacing · radius · type
 */

/**
 * @param {Element} block
 */
export default function decorate(block) {
  let kind = 'colors';
  if (block.classList.contains('spacing')) kind = 'spacing';
  else if (block.classList.contains('radius')) kind = 'radius';
  else if (block.classList.contains('type')) kind = 'type';
  const styles = getComputedStyle(block);

  const list = document.createElement('ul');
  list.className = 'design-tokens-list';

  [...block.children].forEach((row) => {
    const [tokenCell, descCell] = [...row.children];
    const token = tokenCell ? tokenCell.textContent.trim() : '';
    if (!token.startsWith('--')) return;
    const value = styles.getPropertyValue(token).trim();

    const item = document.createElement('li');
    const sample = document.createElement('div');
    sample.className = 'design-tokens-sample';
    sample.setAttribute('aria-hidden', 'true');

    if (kind === 'colors') sample.style.backgroundColor = `var(${token})`;
    if (kind === 'spacing') sample.style.width = `var(${token})`;
    if (kind === 'radius') sample.style.borderRadius = `var(${token})`;
    if (kind === 'type') {
      sample.style.fontSize = `var(${token})`;
      sample.textContent = 'Kopi Nusantara';
    }

    const meta = document.createElement('div');
    meta.className = 'design-tokens-meta';
    const name = document.createElement('code');
    name.textContent = token;
    const val = document.createElement('span');
    val.className = 'design-tokens-value';
    val.textContent = value || '(tidak terdefinisi)';
    meta.append(name, val);

    if (descCell && descCell.textContent.trim()) {
      const desc = document.createElement('span');
      desc.className = 'design-tokens-desc';
      desc.textContent = descCell.textContent.trim();
      meta.append(desc);
    }

    item.append(sample, meta);
    list.append(item);
  });

  block.replaceChildren(list);
}
