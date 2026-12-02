/**
 * Utilitas pemformatan tanggal dan waktu standar regional Indonesia
 * Format Tanggal: 01 Januari 2026 (2-digit tanggal, nama bulan bahasa Indonesia lengkap, 4-digit tahun)
 * Format Jam: Waktu Indonesia Tengah (WITA - UTC+8) untuk Kupang, Nusa Tenggara Timur
 * Sesuai aturan global: tidak boleh ada spasi sebelum dan sesudah tanda /
 */

const BULAN_INDONESIA = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember'
];

/**
 * Format string atau objek Date menjadi format baku: 01 Januari 2026
 */
export function formatDateIndo(value: string | Date | null | undefined): string {
  if (!value) return '-';

  if (value instanceof Date) {
    if (isNaN(value.getTime())) return '-';
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Makassar', // WITA UTC+8 (Kupang, NTT)
        year: 'numeric',
        month: 'numeric',
        day: 'numeric'
      }).formatToParts(value);

      let year = 2026;
      let month = 1;
      let day = 1;

      for (const part of parts) {
        if (part.type === 'year') year = parseInt(part.value, 10);
        if (part.type === 'month') month = parseInt(part.value, 10);
        if (part.type === 'day') day = parseInt(part.value, 10);
      }

      const paddedDay = String(day).padStart(2, '0');
      const monthName = BULAN_INDONESIA[month - 1] || 'Januari';
      return `${paddedDay} ${monthName} ${year}`;
    } catch {
      const day = String(value.getDate()).padStart(2, '0');
      const month = BULAN_INDONESIA[value.getMonth()] || 'Januari';
      const year = value.getFullYear();
      return `${day} ${month} ${year}`;
    }
  }

  const str = String(value).trim();
  if (!str) return '-';

  // Format existing: e.g. "1 Januari 2026" or "01 Januari 2026"
  const indoWordMatch = str.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (indoWordMatch) {
    const day = String(parseInt(indoWordMatch[1], 10)).padStart(2, '0');
    const month = indoWordMatch[2];
    const year = indoWordMatch[3];
    return `${day} ${month} ${year}`;
  }

  // Format ISO: YYYY-MM-DD
  const isoMatch = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    const year = parseInt(isoMatch[1], 10);
    const month = parseInt(isoMatch[2], 10);
    const day = parseInt(isoMatch[3], 10);
    const paddedDay = String(day).padStart(2, '0');
    const monthName = BULAN_INDONESIA[month - 1] || BULAN_INDONESIA[0];
    return `${paddedDay} ${monthName} ${year}`;
  }

  // Format Slash: DD/MM/YYYY or D/M/YYYY
  const slashMatch = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (slashMatch) {
    const day = parseInt(slashMatch[1], 10);
    const month = parseInt(slashMatch[2], 10);
    const year = parseInt(slashMatch[3], 10);
    const paddedDay = String(day).padStart(2, '0');
    const monthName = BULAN_INDONESIA[month - 1] || BULAN_INDONESIA[0];
    return `${paddedDay} ${monthName} ${year}`;
  }

  // Fallback: parse as Date
  const parsed = new Date(str);
  if (!isNaN(parsed.getTime())) {
    return formatDateIndo(parsed);
  }

  return str;
}

/**
 * Format jam dalam zona Waktu Indonesia Tengah (WITA - UTC+8)
 * Contoh: 14:30 WITA atau 14:30:45 WITA
 */
export function formatTimeWITA(date: Date = new Date(), includeSeconds: boolean = false): string {
  try {
    const formatter = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Makassar', // WITA UTC+8
      hour: '2-digit',
      minute: '2-digit',
      second: includeSeconds ? '2-digit' : undefined,
      hour12: false
    });
    // Format id-ID kadang menggunakan titik (14.30), ubah ke titik dua baku (14:30)
    const timeStr = formatter.format(date).replace(/\./g, ':');
    return `${timeStr} WITA`;
  } catch {
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
    const witaDate = new Date(utc + (3600000 * 8));
    const h = String(witaDate.getHours()).padStart(2, '0');
    const m = String(witaDate.getMinutes()).padStart(2, '0');
    const s = String(witaDate.getSeconds()).padStart(2, '0');
    return includeSeconds ? `${h}:${m}:${s} WITA` : `${h}:${m} WITA`;
  }
}

/**
 * Format gabungan tanggal dan waktu WITA
 * Contoh: 01 Januari 2026 · 14:30 WITA
 */
export function formatDateTimeWITA(date: Date = new Date(), includeSeconds: boolean = false): string {
  return `${formatDateIndo(date)} · ${formatTimeWITA(date, includeSeconds)}`;
}

/**
 * Tanggal hari ini dalam format regional Indonesia (01 Januari 2026)
 */
export function getCurrentDateIndo(): string {
  return formatDateIndo(new Date());
}
