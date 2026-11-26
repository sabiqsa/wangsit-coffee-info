/*
 * Hours block — jam buka + status "Buka sekarang / Tutup".
 *
 * Cara author:
 *   | Hours                |
 *   | Senin   | 07:00 - 22:00 |
 *   | ...     | ...           |
 *   | Minggu  | Tutup         |
 *
 * Contoh block yang punya logika (bukan cuma styling):
 * baris hari ini di-highlight dan ada badge status.
 */

const DAYS = [
  ['minggu', 'sunday'],
  ['senin', 'monday'],
  ['selasa', 'tuesday'],
  ['rabu', 'wednesday'],
  ['kamis', 'thursday'],
  ['jumat', "jum'at", 'friday'],
  ['sabtu', 'saturday'],
];

/**
 * "07:00 - 22:00" → { open: 420, close: 1320 } (menit sejak 00:00)
 * @param {string} value
 * @returns {{open: number, close: number} | null}
 */
export function parseRange(value) {
  const match = value.match(/(\d{1,2})[:.](\d{2})\s*[-–]\s*(\d{1,2})[:.](\d{2})/);
  if (!match) return null;
  const [, h1, m1, h2, m2] = match.map(Number);
  return { open: h1 * 60 + m1, close: h2 * 60 + m2 };
}

/**
 * @param {Element} block
 */
export default function decorate(block) {
  const now = new Date();
  const today = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  const list = document.createElement('dl');
  list.className = 'hours-list';
  let isOpen = false;

  [...block.children].forEach((row) => {
    const [dayCell, timeCell] = [...row.children];
    if (!dayCell) return;
    const day = dayCell.textContent.trim();
    const time = timeCell ? timeCell.textContent.trim() : '';

    const dt = document.createElement('dt');
    dt.textContent = day;
    const dd = document.createElement('dd');
    dd.textContent = time || '—';

    const dayIndex = DAYS.findIndex((names) => names.includes(day.toLowerCase()));
    if (dayIndex === today) {
      dt.classList.add('hours-today');
      dd.classList.add('hours-today');
      const range = parseRange(time);
      isOpen = !!range && minutes >= range.open && minutes < range.close;
    }
    list.append(dt, dd);
  });

  const status = document.createElement('p');
  status.className = `hours-status ${isOpen ? 'is-open' : 'is-closed'}`;
  status.textContent = isOpen ? 'Buka sekarang' : 'Sedang tutup';

  block.replaceChildren(status, list);
}
