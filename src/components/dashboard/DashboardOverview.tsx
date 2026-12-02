import React, { useMemo, useState } from 'react';
import {
  Users,
  CreditCard,
  ArrowRightLeft,
  GraduationCap,
  MapPin,
  Footprints,
  Bus,
  Bike,
  BarChart3,
  PieChart,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import { ITaruna } from '../../types/taruna';
import {
  BukuIndukFilterPreset,
  JurusanKey,
  StatusKategoriKey,
  TingkatKelasKey,
  classifyTransportasi,
  classifyWilayah,
  countActiveRombel,
  extractTingkatKelas,
  normalizeJurusan,
  normalizeStatusCategory,
} from '../../utils/tarunaFilters';

interface DashboardOverviewProps {
  tarunaList: ITaruna[];
  onNavigateToBukuInduk: (preset?: BukuIndukFilterPreset) => void;
}

interface DonutSegment {
  key: StatusKategoriKey;
  label: string;
  shortLabel: string;
  count: number;
  percentage: number;
  strokeClass: string;
  dotClass: string;
  textClass: string;
}

type BarMode = 'jurusan' | 'gender';

const JURUSAN_SERIES: {
  key: JurusanKey;
  shortLabel: string;
  label: string;
  fillClass: string;
  dotClass: string;
}[] = [
  {
    key: 'Nautika Kapal Penangkapan Ikan',
    shortLabel: 'NKPI',
    label: 'Nautika Kapal Penangkapan Ikan',
    fillClass: 'fill-[var(--md-sys-color-primary)]',
    dotClass: 'bg-[var(--md-sys-color-primary)]',
  },
  {
    key: 'Teknika Kapal Niaga',
    shortLabel: 'TKN',
    label: 'Teknika Kapal Niaga',
    fillClass: 'fill-cyan-600 dark:fill-cyan-400',
    dotClass: 'bg-cyan-600 dark:bg-cyan-400',
  },
  {
    key: 'Nautika Kapal Niaga',
    shortLabel: 'NKN',
    label: 'Nautika Kapal Niaga',
    fillClass: 'fill-indigo-500 dark:fill-indigo-400',
    dotClass: 'bg-indigo-500 dark:bg-indigo-400',
  },
];

const GENDER_SERIES: {
  key: 'Laki-laki' | 'Perempuan';
  shortLabel: string;
  label: string;
  fillClass: string;
  dotClass: string;
}[] = [
  {
    key: 'Laki-laki',
    shortLabel: 'Putra',
    label: 'Taruna (Laki-laki)',
    fillClass: 'fill-[var(--md-sys-color-primary)]',
    dotClass: 'bg-[var(--md-sys-color-primary)]',
  },
  {
    key: 'Perempuan',
    shortLabel: 'Putri',
    label: 'Taruni (Perempuan)',
    fillClass: 'fill-teal-600 dark:fill-teal-400',
    dotClass: 'bg-teal-600 dark:bg-teal-400',
  },
];

const TINGKAT_LIST: { key: TingkatKelasKey; label: string; subLabel: string }[] = [
  { key: 'X', label: 'Kelas X', subLabel: 'Tingkat I' },
  { key: 'XI', label: 'Kelas XI', subLabel: 'Tingkat II' },
  { key: 'XII', label: 'Kelas XII', subLabel: 'Tingkat III' },
];

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  tarunaList,
  onNavigateToBukuInduk,
}) => {
  const [hoveredStatus, setHoveredStatus] = useState<StatusKategoriKey | null>(null);
  const [barMode, setBarMode] = useState<BarMode>('jurusan');
  const [hoveredBar, setHoveredBar] = useState<{
    kelas: TingkatKelasKey;
    seriesLabel: string;
    count: number;
    percentOfClass: number;
  } | null>(null);

  const totalTaruna = tarunaList.length;

  const stats = useMemo(() => {
    let aktifCount = 0;
    let lulusCount = 0;
    let mutasiKeluarCount = 0;
    let lainnyaCount = 0;

    let kelasXCount = 0;
    let kelasXICount = 0;
    let kelasXIICount = 0;

    let tarunaCount = 0;
    let taruniCount = 0;
    let siswaPindahanCount = 0;
    let siswaBaruCount = 0;
    let penerimaKipCount = 0;

    let nkpiCount = 0;
    let tknCount = 0;
    let nknCount = 0;

    let kotaKupangCount = 0;
    let kabKupangCount = 0;
    let wilayahLainCount = 0;

    let motorCount = 0;
    let bemoCount = 0;
    let jalanKakiCount = 0;

    const classJurusanMatrix: Record<TingkatKelasKey, Record<JurusanKey, number>> = {
      X: {
        'Nautika Kapal Penangkapan Ikan': 0,
        'Teknika Kapal Niaga': 0,
        'Nautika Kapal Niaga': 0,
      },
      XI: {
        'Nautika Kapal Penangkapan Ikan': 0,
        'Teknika Kapal Niaga': 0,
        'Nautika Kapal Niaga': 0,
      },
      XII: {
        'Nautika Kapal Penangkapan Ikan': 0,
        'Teknika Kapal Niaga': 0,
        'Nautika Kapal Niaga': 0,
      },
    };

    const classGenderMatrix: Record<TingkatKelasKey, Record<'Laki-laki' | 'Perempuan', number>> = {
      X: { 'Laki-laki': 0, Perempuan: 0 },
      XI: { 'Laki-laki': 0, Perempuan: 0 },
      XII: { 'Laki-laki': 0, Perempuan: 0 },
    };

    for (const t of tarunaList) {
      const st = normalizeStatusCategory(t);
      if (st === 'AKTIF') aktifCount += 1;
      else if (st === 'LULUS') lulusCount += 1;
      else if (st === 'MUTASI_KELUAR') mutasiKeluarCount += 1;
      else lainnyaCount += 1;

      const tk = extractTingkatKelas(t);
      if (tk === 'X') kelasXCount += 1;
      else if (tk === 'XI') kelasXICount += 1;
      else kelasXIICount += 1;

      const jur = normalizeJurusan(t);
      if (jur === 'Nautika Kapal Penangkapan Ikan') nkpiCount += 1;
      else if (jur === 'Teknika Kapal Niaga') tknCount += 1;
      else nknCount += 1;

      classJurusanMatrix[tk][jur] += 1;

      const jk = t.jenisKelamin === 'Perempuan' ? 'Perempuan' : 'Laki-laki';
      if (jk === 'Perempuan') taruniCount += 1;
      else tarunaCount += 1;
      classGenderMatrix[tk][jk] += 1;

      if (t.penerimaan === 'Pindahan') siswaPindahanCount += 1;
      else siswaBaruCount += 1;

      if (t.bansosKip?.penerimaKip === 'Ya') penerimaKipCount += 1;

      const wil = classifyWilayah(t);
      if (wil === 'KOTA_KUPANG') kotaKupangCount += 1;
      else if (wil === 'KAB_KUPANG') kabKupangCount += 1;
      else wilayahLainCount += 1;

      const tr = classifyTransportasi(t);
      if (tr === 'MOTOR') motorCount += 1;
      else if (tr === 'ANGKUTAN') bemoCount += 1;
      else if (tr === 'JALAN_KAKI') jalanKakiCount += 1;
    }

    const rombelCount = countActiveRombel(tarunaList);
    const regulerKipCount = totalTaruna - penerimaKipCount;
    const persentaseKip = totalTaruna > 0 ? Math.round((penerimaKipCount / totalTaruna) * 100) : 0;

    return {
      aktifCount,
      lulusCount,
      mutasiKeluarCount,
      lainnyaCount,
      kelasXCount,
      kelasXICount,
      kelasXIICount,
      rombelCount,
      tarunaCount,
      taruniCount,
      siswaPindahanCount,
      siswaBaruCount,
      penerimaKipCount,
      regulerKipCount,
      persentaseKip,
      nkpiCount,
      tknCount,
      nknCount,
      kotaKupangCount,
      kabKupangCount,
      wilayahLainCount,
      motorCount,
      bemoCount,
      jalanKakiCount,
      classJurusanMatrix,
      classGenderMatrix,
    };
  }, [tarunaList, totalTaruna]);

  const donutSegments: DonutSegment[] = useMemo(() => {
    const pct = (val: number) => (totalTaruna > 0 ? Math.round((val / totalTaruna) * 100) : 0);
    return [
      {
        key: 'AKTIF',
        label: 'Taruna Aktif',
        shortLabel: 'Aktif',
        count: stats.aktifCount,
        percentage: pct(stats.aktifCount),
        strokeClass: 'stroke-emerald-600 dark:stroke-emerald-400',
        dotClass: 'bg-emerald-600 dark:bg-emerald-400',
        textClass: 'text-emerald-700 dark:text-emerald-300',
      },
      {
        key: 'LULUS',
        label: 'Lulus/Tamat',
        shortLabel: 'Lulus',
        count: stats.lulusCount,
        percentage: pct(stats.lulusCount),
        strokeClass: 'stroke-[var(--md-sys-color-primary)]',
        dotClass: 'bg-[var(--md-sys-color-primary)]',
        textClass: 'text-[var(--md-sys-color-primary)]',
      },
      {
        key: 'MUTASI_KELUAR',
        label: 'Mutasi Keluar',
        shortLabel: 'Mutasi',
        count: stats.mutasiKeluarCount,
        percentage: pct(stats.mutasiKeluarCount),
        strokeClass: 'stroke-amber-600 dark:stroke-amber-400',
        dotClass: 'bg-amber-600 dark:bg-amber-400',
        textClass: 'text-amber-700 dark:text-amber-300',
      },
      {
        key: 'LAINNYA',
        label: 'DO/Cuti/Lainnya',
        shortLabel: 'Non-Aktif',
        count: stats.lainnyaCount,
        percentage: pct(stats.lainnyaCount),
        strokeClass: 'stroke-[var(--md-sys-color-error)]',
        dotClass: 'bg-[var(--md-sys-color-error)]',
        textClass: 'text-[var(--md-sys-color-error)]',
      },
    ];
  }, [stats, totalTaruna]);

  const activeDonutFocus = useMemo(() => {
    if (hoveredStatus) {
      return donutSegments.find((s) => s.key === hoveredStatus) || null;
    }
    return null;
  }, [hoveredStatus, donutSegments]);

  const donutRadius = 74;
  const donutCircumference = 2 * Math.PI * donutRadius;

  const donutArcs = useMemo(() => {
    if (totalTaruna === 0) return [];
    let cumulativeFraction = 0;
    return donutSegments
      .filter((seg) => seg.count > 0)
      .map((seg) => {
        const fraction = seg.count / totalTaruna;
        const dashLength = fraction * donutCircumference;
        const gapLength = Math.max(0, donutCircumference - dashLength);
        const offset = -cumulativeFraction * donutCircumference;
        cumulativeFraction += fraction;
        return {
          ...seg,
          dashLength,
          gapLength,
          offset,
        };
      });
  }, [donutSegments, donutCircumference, totalTaruna]);

  // Bar Chart Geometry
  const barChartMax = useMemo(() => {
    let maxVal = 0;
    for (const tk of TINGKAT_LIST) {
      if (barMode === 'jurusan') {
        for (const s of JURUSAN_SERIES) {
          maxVal = Math.max(maxVal, stats.classJurusanMatrix[tk.key][s.key]);
        }
      } else {
        for (const s of GENDER_SERIES) {
          maxVal = Math.max(maxVal, stats.classGenderMatrix[tk.key][s.key]);
        }
      }
    }
    if (maxVal <= 4) return 4;
    return Math.ceil(maxVal / 2) * 2;
  }, [barMode, stats]);

  const yAxisTicks = useMemo(() => {
    return [0, Math.round(barChartMax / 2), barChartMax];
  }, [barChartMax]);

  const persenNKPI = totalTaruna > 0 ? Math.round((stats.nkpiCount / totalTaruna) * 100) : 0;
  const persenTKN = totalTaruna > 0 ? Math.round((stats.tknCount / totalTaruna) * 100) : 0;
  const persenNKN = totalTaruna > 0 ? Math.round((stats.nknCount / totalTaruna) * 100) : 0;

  const persenKotaKupang = totalTaruna > 0 ? Math.round((stats.kotaKupangCount / totalTaruna) * 100) : 0;
  const persenKabKupang = totalTaruna > 0 ? Math.round((stats.kabKupangCount / totalTaruna) * 100) : 0;
  const persenWilayahLain = totalTaruna > 0 ? Math.round((stats.wilayahLainCount / totalTaruna) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Page Header Strip */}
      <div className="pb-1">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[var(--md-sys-color-on-surface)] text-balance">
          Dashboard
        </h1>
      </div>

      {/* 4 Priority Buku Induk KPI Cards (Clickable Drill-Down) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5">
        <button
          type="button"
          onClick={() => onNavigateToBukuInduk({ status: 'AKTIF' })}
          className="group text-left rounded-3xl bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 p-5 transition-colors min-h-[44px] flex flex-col justify-between focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-primary)]"
        >
          <div className="flex items-center justify-between w-full">
            <div className="w-12 h-12 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] inline-flex items-center gap-1">
              <span className="tabular-nums">Total {totalTaruna}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </span>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold font-mono tabular-nums text-[var(--md-sys-color-on-surface)] block">
              {stats.aktifCount} Aktif
            </span>
            <span className="text-xs text-[var(--md-sys-color-on-surface-variant)] block mt-1 tabular-nums">
              {stats.lulusCount} lulus · {stats.mutasiKeluarCount} mutasi · {stats.lainnyaCount} non-aktif
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToBukuInduk({})}
          className="group text-left rounded-3xl bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 p-5 transition-colors min-h-[44px] flex flex-col justify-between focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-primary)]"
        >
          <div className="flex items-center justify-between w-full">
            <div className="w-12 h-12 rounded-2xl bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] inline-flex items-center gap-1">
              <span>Kelas X/XI/XII</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </span>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold font-mono tabular-nums text-[var(--md-sys-color-on-surface)] block">
              {stats.rombelCount} Rombel
            </span>
            <span className="text-xs text-[var(--md-sys-color-on-surface-variant)] block mt-1 tabular-nums">
              X ({stats.kelasXCount}) · XI ({stats.kelasXICount}) · XII ({stats.kelasXIICount})
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToBukuInduk({ kip: 'Ya' })}
          className="group text-left rounded-3xl bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 p-5 transition-colors min-h-[44px] flex flex-col justify-between focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-primary)]"
        >
          <div className="flex items-center justify-between w-full">
            <div className="w-12 h-12 rounded-2xl bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] inline-flex items-center gap-1 tabular-nums">
              <span>BRI · {stats.persentaseKip}%</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </span>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold font-mono tabular-nums text-[var(--md-sys-color-on-surface)] block">
              {stats.penerimaKipCount} KIP/PIP
            </span>
            <span className="text-xs text-[var(--md-sys-color-on-surface-variant)] block mt-1 tabular-nums">
              Penerima bantuan · {stats.regulerKipCount} reguler
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onNavigateToBukuInduk({
              penerimaan: stats.siswaPindahanCount > 0 ? 'Pindahan' : 'Baru',
            })
          }
          className="group text-left rounded-3xl bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 p-5 transition-colors min-h-[44px] flex flex-col justify-between focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-primary)]"
        >
          <div className="flex items-center justify-between w-full">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-200 flex items-center justify-center shrink-0">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] inline-flex items-center gap-1 tabular-nums">
              <span>{stats.siswaPindahanCount} Pindahan</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </span>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold font-mono tabular-nums text-[var(--md-sys-color-on-surface)] block">
              {stats.siswaBaruCount} Baru
            </span>
            <span className="text-xs text-[var(--md-sys-color-on-surface-variant)] block mt-1 tabular-nums">
              Jalur masuk baru {stats.siswaBaruCount} · pindahan {stats.siswaPindahanCount}
            </span>
          </div>
        </button>
      </div>

      {/* Primary Interactive Charts Row: Status Donut + Class x Jurusan Grouped Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Status Kesiswaan Donut Chart */}
        <section className="lg:col-span-5 rounded-3xl border border-[var(--md-sys-color-outline-variant)]/70 bg-[var(--md-sys-color-surface-container-lowest)] p-6 flex flex-col justify-between">
          <div className="pb-4 border-b border-[var(--md-sys-color-outline-variant)]/50">
            <h2 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] flex items-center gap-2">
              <PieChart className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" />
              <span>Status Kesiswaan Buku Induk</span>
            </h2>
          </div>

          {totalTaruna === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm font-semibold text-[var(--md-sys-color-on-surface)]">
                Belum ada data taruna tercatat.
              </p>
              <button
                type="button"
                onClick={() => onNavigateToBukuInduk({})}
                className="min-h-[44px] px-5 py-2 rounded-full text-xs font-semibold bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]"
              >
                Buka Buku Induk
              </button>
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center gap-5">
              {/* Interactive SVG Donut */}
              <div className="relative w-52 h-52 flex items-center justify-center">
                <svg
                  viewBox="0 0 220 220"
                  className="w-full h-full -rotate-90"
                  role="img"
                  aria-label="Grafik donat distribusi status kesiswaan taruna"
                >
                  {/* Base tonal track */}
                  <circle
                    cx="110"
                    cy="110"
                    r={donutRadius}
                    fill="none"
                    className="stroke-[var(--md-sys-color-surface-container)]"
                    strokeWidth="26"
                  />

                  {donutArcs.map((arc) => {
                    const isFocused = hoveredStatus === arc.key;
                    return (
                      <circle
                        key={arc.key}
                        cx="110"
                        cy="110"
                        r={donutRadius}
                        fill="none"
                        strokeWidth={isFocused ? 31 : 26}
                        strokeDasharray={`${arc.dashLength} ${arc.gapLength}`}
                        strokeDashoffset={arc.offset}
                        strokeLinecap="butt"
                        tabIndex={0}
                        role="button"
                        aria-label={`${arc.label}: ${arc.count} taruna (${arc.percentage}%). Klik untuk buka Buku Induk.`}
                        onMouseEnter={() => setHoveredStatus(arc.key)}
                        onMouseLeave={() => setHoveredStatus(null)}
                        onFocus={() => setHoveredStatus(arc.key)}
                        onBlur={() => setHoveredStatus(null)}
                        onClick={() => onNavigateToBukuInduk({ status: arc.key })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onNavigateToBukuInduk({ status: arc.key });
                          }
                        }}
                        className={`${arc.strokeClass} cursor-pointer transition-opacity outline-none ${
                          hoveredStatus && !isFocused ? 'opacity-45' : 'opacity-100'
                        }`}
                      />
                    );
                  })}
                </svg>

                {/* Center Focus Readout */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
                  {activeDonutFocus ? (
                    <>
                      <span className="text-[11px] font-semibold text-[var(--md-sys-color-on-surface-variant)] truncate max-w-[120px]">
                        {activeDonutFocus.label}
                      </span>
                      <span className="text-2xl font-bold font-mono tabular-nums text-[var(--md-sys-color-on-surface)] mt-0.5">
                        {activeDonutFocus.count}
                      </span>
                      <span className={`text-xs font-mono font-semibold tabular-nums ${activeDonutFocus.textClass}`}>
                        {activeDonutFocus.percentage}%
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-[11px] font-semibold text-[var(--md-sys-color-on-surface-variant)]">
                        Total Tercatat
                      </span>
                      <span className="text-2xl font-bold font-mono tabular-nums text-[var(--md-sys-color-on-surface)] mt-0.5">
                        {totalTaruna}
                      </span>
                      <span className="text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]">
                        Taruna/Taruni
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Interactive Status Legend Rows */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {donutSegments.map((seg) => {
                  const isFocused = hoveredStatus === seg.key;
                  return (
                    <button
                      key={seg.key}
                      type="button"
                      onMouseEnter={() => setHoveredStatus(seg.key)}
                      onMouseLeave={() => setHoveredStatus(null)}
                      onClick={() => onNavigateToBukuInduk({ status: seg.key })}
                      className={`min-h-[44px] w-full px-4 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-xs transition-colors ${
                        isFocused
                          ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                          : 'bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className={`w-3 h-3 rounded-full shrink-0 ${seg.dotClass}`} aria-hidden="true" />
                        <span className="font-semibold truncate">{seg.label}</span>
                      </span>
                      <span className="font-mono font-bold tabular-nums shrink-0">
                        {seg.count} ({seg.percentage}%)
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Right: Tingkat Kelas per Program Keahlian Grouped Bar Chart */}
        <section className="lg:col-span-7 rounded-3xl border border-[var(--md-sys-color-outline-variant)]/70 bg-[var(--md-sys-color-surface-container-lowest)] p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--md-sys-color-outline-variant)]/50">
            <h2 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" />
              <span>Komposisi Tingkat Kelas per Jurusan</span>
            </h2>

            {/* Segmented Mode Toggle */}
            <div
              className="inline-flex items-center p-1 rounded-full bg-[var(--md-sys-color-surface-container-low)] self-start sm:self-auto shrink-0"
              role="group"
              aria-label="Mode pengelompokan grafik batang"
            >
              <button
                type="button"
                onClick={() => {
                  setBarMode('jurusan');
                  setHoveredBar(null);
                }}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                  barMode === 'jurusan'
                    ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                    : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                Per Jurusan
              </button>
              <button
                type="button"
                onClick={() => {
                  setBarMode('gender');
                  setHoveredBar(null);
                }}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                  barMode === 'gender'
                    ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                    : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                Putra/Putri
              </button>
            </div>
          </div>

          {/* Interactive Focus Readout Bar (Zero Overlap Tooltip) */}
          <div className="mt-4 min-h-[38px] px-4 py-2 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] flex items-center justify-between gap-3 text-xs">
            {hoveredBar ? (
              <>
                <span className="font-semibold text-[var(--md-sys-color-on-surface)] truncate">
                  Kelas {hoveredBar.kelas} · {hoveredBar.seriesLabel}
                </span>
                <span className="font-mono font-bold text-[var(--md-sys-color-primary)] tabular-nums shrink-0">
                  {hoveredBar.count} Taruna ({hoveredBar.percentOfClass}% di Kelas {hoveredBar.kelas})
                </span>
              </>
            ) : (
              <>
                <span className="text-[var(--md-sys-color-on-surface-variant)]">
                  Arahkan kursor atau klik salah satu batang grafik untuk rincian & filter otomatis
                </span>
                <span className="font-mono font-semibold text-[var(--md-sys-color-on-surface)] tabular-nums shrink-0">
                  3 Tingkat
                </span>
              </>
            )}
          </div>

          {totalTaruna === 0 ? (
            <div className="py-12 text-center text-xs text-[var(--md-sys-color-on-surface-variant)]">
              Data tingkat kelas akan tampil otomatis setelah taruna ditambahkan.
            </div>
          ) : (
            <div className="mt-4">
              <svg
                viewBox="0 0 560 230"
                className="w-full h-56 sm:h-64 overflow-visible"
                role="img"
                aria-label="Grafik batang komposisi taruna per tingkat kelas dan program keahlian"
              >
                {/* Y-axis gridlines */}
                {yAxisTicks.map((tick) => {
                  const chartTop = 20;
                  const chartBottom = 185;
                  const chartHeight = chartBottom - chartTop;
                  const yPos = chartBottom - (tick / barChartMax) * chartHeight;
                  return (
                    <g key={tick}>
                      <line
                        x1="38"
                        x2="544"
                        y1={yPos}
                        y2={yPos}
                        className="stroke-[var(--md-sys-color-outline-variant)]/60"
                        strokeDasharray={tick === 0 ? undefined : '4 4'}
                        strokeWidth="1"
                      />
                      <text
                        x="30"
                        y={yPos + 4}
                        textAnchor="end"
                        className="fill-[var(--md-sys-color-on-surface-variant)] text-[11px] font-mono tabular-nums"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Grouped Bars per Class Level (X, XI, XII) */}
                {TINGKAT_LIST.map((tk, groupIdx) => {
                  const groupWidth = 166;
                  const groupStartX = 46 + groupIdx * groupWidth;
                  const chartTop = 20;
                  const chartBottom = 185;
                  const chartHeight = chartBottom - chartTop;

                  const classTotal =
                    tk.key === 'X'
                      ? stats.kelasXCount
                      : tk.key === 'XI'
                      ? stats.kelasXICount
                      : stats.kelasXIICount;

                  const seriesItems = barMode === 'jurusan' ? JURUSAN_SERIES : GENDER_SERIES;
                  const barWidth = barMode === 'jurusan' ? 36 : 52;
                  const barGap = barMode === 'jurusan' ? 10 : 14;
                  const totalBarsWidth =
                    seriesItems.length * barWidth + (seriesItems.length - 1) * barGap;
                  const barsOffsetX = groupStartX + (groupWidth - totalBarsWidth) / 2;

                  return (
                    <g key={tk.key}>
                      {seriesItems.map((series, sIdx) => {
                        const value =
                          barMode === 'jurusan'
                            ? stats.classJurusanMatrix[tk.key][series.key as JurusanKey]
                            : stats.classGenderMatrix[tk.key][
                                series.key as 'Laki-laki' | 'Perempuan'
                              ];

                        const rawHeight = (value / barChartMax) * chartHeight;
                        const barHeight = value > 0 ? Math.max(10, rawHeight) : 4;
                        const barX = barsOffsetX + sIdx * (barWidth + barGap);
                        const barY = chartBottom - barHeight;
                        const percentOfClass =
                          classTotal > 0 ? Math.round((value / classTotal) * 100) : 0;

                        const filterPreset: BukuIndukFilterPreset =
                          barMode === 'jurusan'
                            ? { kelas: tk.key, jurusan: series.key as JurusanKey }
                            : {
                                kelas: tk.key,
                                jenisKelamin: series.key as 'Laki-laki' | 'Perempuan',
                              };

                        return (
                          <g
                            key={series.key}
                            tabIndex={0}
                            role="button"
                            aria-label={`${tk.label} ${series.label}: ${value} taruna. Klik untuk buka Buku Induk.`}
                            onMouseEnter={() =>
                              setHoveredBar({
                                kelas: tk.key,
                                seriesLabel: series.label,
                                count: value,
                                percentOfClass,
                              })
                            }
                            onMouseLeave={() => setHoveredBar(null)}
                            onFocus={() =>
                              setHoveredBar({
                                kelas: tk.key,
                                seriesLabel: series.label,
                                count: value,
                                percentOfClass,
                              })
                            }
                            onBlur={() => setHoveredBar(null)}
                            onClick={() => onNavigateToBukuInduk(filterPreset)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onNavigateToBukuInduk(filterPreset);
                              }
                            }}
                            className="cursor-pointer outline-none group"
                          >
                            {/* Invisible enlarged touch target column */}
                            <rect
                              x={barX - 4}
                              y={chartTop}
                              width={barWidth + 8}
                              height={chartHeight}
                              fill="transparent"
                            />
                            <rect
                              x={barX}
                              y={barY}
                              width={barWidth}
                              height={barHeight}
                              rx={value > 0 ? 8 : 2}
                              className={`${
                                value > 0
                                  ? `${series.fillClass} group-hover:opacity-85`
                                  : 'fill-[var(--md-sys-color-surface-container)]'
                              } transition-opacity`}
                            />
                            {value > 0 && (
                              <text
                                x={barX + barWidth / 2}
                                y={barY - 6}
                                textAnchor="middle"
                                className="fill-[var(--md-sys-color-on-surface)] text-[11px] font-mono font-bold tabular-nums"
                              >
                                {value}
                              </text>
                            )}
                          </g>
                        );
                      })}

                      {/* X-Axis Class Label */}
                      <text
                        x={groupStartX + groupWidth / 2}
                        y={205}
                        textAnchor="middle"
                        className="fill-[var(--md-sys-color-on-surface)] text-xs font-bold"
                      >
                        {tk.label}
                      </text>
                      <text
                        x={groupStartX + groupWidth / 2}
                        y={221}
                        textAnchor="middle"
                        className="fill-[var(--md-sys-color-on-surface-variant)] text-[11px] font-mono tabular-nums"
                      >
                        {tk.subLabel} · {classTotal}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Clickable Legend Strip */}
              <div className="mt-4 pt-4 border-t border-[var(--md-sys-color-outline-variant)]/50 flex flex-wrap items-center gap-2.5">
                {(barMode === 'jurusan' ? JURUSAN_SERIES : GENDER_SERIES).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      onNavigateToBukuInduk(
                        barMode === 'jurusan'
                          ? { jurusan: item.key as JurusanKey }
                          : { jenisKelamin: item.key as 'Laki-laki' | 'Perempuan' }
                      )
                    }
                    className="min-h-[44px] px-4 py-2 rounded-full bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-secondary-container)] hover:text-[var(--md-sys-color-on-secondary-container)] text-xs font-semibold text-[var(--md-sys-color-on-surface)] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dotClass}`} aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Secondary Dynamic Analytics Row: Program Keahlian & Sebaran Wilayah/Moda */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-6 rounded-3xl border border-[var(--md-sys-color-outline-variant)]/70 bg-[var(--md-sys-color-surface-container-lowest)] p-6 flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-[var(--md-sys-color-outline-variant)]/50">
              <h2 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" />
                <span>Kompetensi Keahlian</span>
              </h2>
            </div>

            <div className="mt-5 space-y-2.5">
              {[
                {
                  jurusan: 'Nautika Kapal Penangkapan Ikan' as JurusanKey,
                  label: 'Nautika Kapal Penangkapan Ikan (NKPI)',
                  count: stats.nkpiCount,
                  pct: persenNKPI,
                  barClass: 'bg-[var(--md-sys-color-primary)]',
                },
                {
                  jurusan: 'Teknika Kapal Niaga' as JurusanKey,
                  label: 'Teknika Kapal Niaga (TKN)',
                  count: stats.tknCount,
                  pct: persenTKN,
                  barClass: 'bg-cyan-600 dark:bg-cyan-400',
                },
                {
                  jurusan: 'Nautika Kapal Niaga' as JurusanKey,
                  label: 'Nautika Kapal Niaga (NKN)',
                  count: stats.nknCount,
                  pct: persenNKN,
                  barClass: 'bg-indigo-500 dark:bg-indigo-400',
                },
              ].map((row) => (
                <button
                  key={row.jurusan}
                  type="button"
                  onClick={() => onNavigateToBukuInduk({ jurusan: row.jurusan })}
                  className="w-full text-left p-3 rounded-2xl hover:bg-[var(--md-sys-color-surface-container-low)] transition-colors min-h-[44px]"
                >
                  <div className="flex items-center justify-between text-xs mb-2 gap-2">
                    <span className="font-semibold text-[var(--md-sys-color-on-surface)] truncate">
                      {row.label}
                    </span>
                    <span className="font-mono font-bold text-[var(--md-sys-color-on-surface)] tabular-nums shrink-0">
                      {row.count} Taruna ({row.pct}%)
                    </span>
                  </div>
                  <div className="w-full h-3 bg-[var(--md-sys-color-surface-container)] rounded-full overflow-hidden">
                    <div
                      className={`h-full ${row.barClass} rounded-full`}
                      style={{ width: `${row.count > 0 ? Math.max(row.pct, 4) : 0}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-[var(--md-sys-color-outline-variant)]/50 text-center text-xs">
            <button
              type="button"
              onClick={() => onNavigateToBukuInduk({ jenisKelamin: 'Laki-laki' })}
              className="min-h-[44px] p-3 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] transition-colors"
            >
              <span className="text-[var(--md-sys-color-on-surface-variant)] block text-[11px]">
                Taruna Putra
              </span>
              <span className="font-mono font-bold text-[var(--md-sys-color-primary)] text-sm tabular-nums mt-0.5 block">
                {stats.tarunaCount} Putra
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateToBukuInduk({ jenisKelamin: 'Perempuan' })}
              className="min-h-[44px] p-3 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] transition-colors"
            >
              <span className="text-[var(--md-sys-color-on-surface-variant)] block text-[11px]">
                Taruni Putri
              </span>
              <span className="font-mono font-bold text-teal-700 dark:text-teal-300 text-sm tabular-nums mt-0.5 block">
                {stats.taruniCount} Putri
              </span>
            </button>
          </div>
        </section>

        <section className="lg:col-span-6 rounded-3xl border border-[var(--md-sys-color-outline-variant)]/70 bg-[var(--md-sys-color-surface-container-lowest)] p-6 flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-[var(--md-sys-color-outline-variant)]/50">
              <h2 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Sebaran Domisili & Moda Transportasi</span>
              </h2>
            </div>

            <div className="mt-5 space-y-2.5 text-xs">
              {[
                {
                  key: 'KOTA_KUPANG' as const,
                  label: 'Kota Kupang',
                  count: stats.kotaKupangCount,
                  pct: persenKotaKupang,
                  barClass: 'bg-[var(--md-sys-color-primary)]',
                },
                {
                  key: 'KAB_KUPANG' as const,
                  label: 'Kabupaten Kupang',
                  count: stats.kabKupangCount,
                  pct: persenKabKupang,
                  barClass: 'bg-cyan-600 dark:bg-cyan-400',
                },
                {
                  key: 'WILAYAH_LAIN' as const,
                  label: 'Wilayah Kepulauan & Kab. Lain NTT',
                  count: stats.wilayahLainCount,
                  pct: persenWilayahLain,
                  barClass: 'bg-emerald-600 dark:bg-emerald-400',
                },
              ].map((wil) => (
                <button
                  key={wil.key}
                  type="button"
                  onClick={() => onNavigateToBukuInduk({ wilayah: wil.key })}
                  className="w-full text-left p-2.5 rounded-2xl hover:bg-[var(--md-sys-color-surface-container-low)] transition-colors min-h-[44px]"
                >
                  <div className="flex justify-between mb-1.5 gap-2">
                    <span className="text-[var(--md-sys-color-on-surface)] font-medium truncate">
                      {wil.label}
                    </span>
                    <span className="font-mono font-bold text-[var(--md-sys-color-on-surface)] tabular-nums shrink-0">
                      {wil.count} Taruna ({wil.pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-[var(--md-sys-color-surface-container)] h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`${wil.barClass} h-full rounded-full`}
                      style={{ width: `${wil.count > 0 ? Math.max(wil.pct, 4) : 0}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--md-sys-color-outline-variant)]/50">
            <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] block mb-3">
              Moda Perjalanan ke Sekolah
            </span>
            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <button
                type="button"
                onClick={() => onNavigateToBukuInduk({ transportasi: 'MOTOR' })}
                className="min-h-[44px] p-3 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] transition-colors"
              >
                <Bike className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto mb-1" />
                <span className="font-mono font-bold text-[var(--md-sys-color-on-surface)] block text-sm tabular-nums">
                  {stats.motorCount}
                </span>
                <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                  Motor/Ojek
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateToBukuInduk({ transportasi: 'ANGKUTAN' })}
                className="min-h-[44px] p-3 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] transition-colors"
              >
                <Bus className="w-4 h-4 text-[var(--md-sys-color-primary)] mx-auto mb-1" />
                <span className="font-mono font-bold text-[var(--md-sys-color-on-surface)] block text-sm tabular-nums">
                  {stats.bemoCount}
                </span>
                <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                  Bemo/Angkutan
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateToBukuInduk({ transportasi: 'JALAN_KAKI' })}
                className="min-h-[44px] p-3 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] transition-colors"
              >
                <Footprints className="w-4 h-4 text-amber-600 dark:text-amber-400 mx-auto mb-1" />
                <span className="font-mono font-bold text-[var(--md-sys-color-on-surface)] block text-sm tabular-nums">
                  {stats.jalanKakiCount}
                </span>
                <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                  Jalan kaki
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
