const WA = '6285954638979';

const PRICES = {
  tenda: 350000,
  kursi: 3000,
  meja: 15000,
  sound: 500000,
} as const;

type EventType = 'pengajian' | 'khitanan' | 'nikahan' | 'lainnya';

const EXTRA_RATIO: Record<EventType, number> = {
  pengajian: 0,
  khitanan: 0.05,
  nikahan: 0.1,
  lainnya: 0.05,
};

const EVENT_NAMES: Record<EventType, string> = {
  pengajian: 'Pengajian atau syukuran',
  khitanan: 'Khitanan',
  nikahan: 'Pernikahan',
  lainnya: 'Acara lain',
};

const formatRp = (n: number): string => 'Rp ' + n.toLocaleString('id-ID');

const formatDateId = (date: Date): string =>
  date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

const formatRange = (startValue: string, hari: number): string => {
  if (!startValue) return '-';
  const [y, m, d] = startValue.split('-').map(Number);
  if (!y || !m || !d) return '-';
  const start = new Date(y, m - 1, d);
  if (hari <= 1) return formatDateId(start);
  const end = new Date(y, m - 1, d + hari - 1);
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()} - ${formatDateId(end)}`;
  }
  return `${formatDateId(start)} - ${formatDateId(end)}`;
};

export function initCalculator(): void {
  const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;

  const acaraEl = el<HTMLSelectElement>('acara');
  const tamuEl = el<HTMLInputElement>('tamu');
  const tanggalEl = el<HTMLInputElement>('tanggal');
  const hariEl = el<HTMLSelectElement>('hari');
  const soundEl = el<HTMLInputElement>('sound');
  const rinciEl = el<HTMLUListElement>('rinci');
  const totalEl = el<HTMLElement>('total');
  const waEl = el<HTMLAnchorElement>('wa');
  const waNoteEl = el<HTMLElement>('wanote');

  if (!acaraEl || !tamuEl || !tanggalEl || !hariEl || !soundEl || !rinciEl || !totalEl || !waEl || !waNoteEl) return;

  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  tanggalEl.min = todayIso;
  if (!tanggalEl.value) tanggalEl.value = todayIso;

  const render = () => {
    const tamu = Math.min(2000, Math.max(1, parseInt(tamuEl.value, 10) || 1));
    const ev = acaraEl.value as EventType;
    const hari = +hariEl.value;
    const sound = soundEl.checked;
    const rentangTanggal = formatRange(tanggalEl.value, hari);

    const kursi = Math.ceil(tamu * (1 + EXTRA_RATIO[ev]));
    const meja = Math.ceil(tamu / 8);
    const tenda = Math.ceil(kursi / 24);
    const total = (tenda * PRICES.tenda + kursi * PRICES.kursi + meja * PRICES.meja + (sound ? PRICES.sound : 0)) * hari;

    rinciEl.innerHTML =
      `<li><span>Tenda 4x6 m</span><b>${tenda}</b></li>` +
      `<li><span>Kursi</span><b>${kursi}</b></li>` +
      `<li><span>Meja</span><b>${meja}</b></li>` +
      `<li><span>Sound system</span><b>${sound ? 'Ya' : 'Tidak'}</b></li>` +
      `<li><span>Tanggal acara</span><b>${rentangTanggal}</b></li>`;
    totalEl.textContent = formatRp(total);

    const msg =
      `Halo Gelaran, saya mau tanya ketersediaan.\n` +
      `Acara: ${EVENT_NAMES[ev]}\n` +
      `Tamu: ${tamu} orang\n` +
      `Tanggal acara: ${rentangTanggal} (${hari} hari)\n` +
      `Tenda: ${tenda}, Kursi: ${kursi}, Meja: ${meja}${sound ? ', Sound system' : ''}\n` +
      `Perkiraan: ${formatRp(total)}`;

    waEl.href = WA ? `https://wa.me/${WA}?text=${encodeURIComponent(msg)}` : '#hitung';
    waNoteEl.hidden = !!WA;
  };

  [acaraEl, tamuEl, tanggalEl, hariEl, soundEl].forEach((input) => input.addEventListener('input', render));
  render();
}
