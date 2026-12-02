import React, { useState } from 'react';
import { Terminal, Copy, Check, ExternalLink, AlertCircle, ShieldAlert, Cpu } from 'lucide-react';

export const LocalSetupGuide: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const steps = [
    {
      title: 'Langkah 1: Buka Terminal di Folder Proyek Lokal',
      desc: 'Buka Windows Terminal, PowerShell, atau Command Prompt dan navigasikan ke direktori kerja Anda:',
      cmd: `cd D:\\VibeCoding\\aplikasi-taruna-tailadmin`,
    },
    {
      title: 'Langkah 2: Pasang Dependensi Inti',
      desc: 'Pastikan Node.js v20+ atau v22+ telah terpasang. Jalankan pemasangan seluruh paket:',
      cmd: `npm install lucide-react motion @tailwindcss/vite tailwindcss`,
    },
    {
      title: 'Langkah 3: Konfigurasi Berkas Lingkungan (.env)',
      desc: 'Salin file contoh konfigurasi dan atur port serta URL backend:',
      cmd: `copy .env.example .env`,
    },
    {
      title: 'Langkah 4: Jalankan Server Pengembangan (Vite)',
      desc: 'Mulai dev server lokal di port 3000:',
      cmd: `npm run dev`,
    },
    {
      title: 'Langkah 5: Buka di Peramban Web',
      desc: 'Akses antarmuka TailAdmin melalui peramban web:',
      cmd: `http://localhost:3000`,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Terminal className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Panduan Setup Mesin Lokal Windows
        </h2>
        <p className="text-xs text-slate-500 font-mono mt-0.5">
          Direktori: D:\VibeCoding\aplikasi-taruna-tailadmin
        </p>
      </div>

      {/* Steps List */}
      <div className="space-y-4">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                Tahap {idx + 1}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {step.desc}
            </p>
            <div className="flex items-center justify-between bg-slate-950 text-indigo-300 p-3 rounded-lg font-mono text-xs">
              <code>{step.cmd}</code>
              <button
                onClick={() => copyToClipboard(step.cmd, idx)}
                className="p-1.5 text-slate-400 hover:text-white transition-colors"
                title="Salin perintah"
              >
                {copiedIndex === idx ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Troubleshooting card */}
      <div className="p-5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs space-y-2">
        <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Tips Mengatasi Kendala Umum di Windows</span>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-amber-900/80 dark:text-amber-200/80">
          <li><strong>Execution Policy Restricted di PowerShell:</strong> Jika muncul error script execution, buka PowerShell sebagai Administrator lalu jalankan: <code className="bg-amber-100 dark:bg-amber-900/60 px-1 py-0.5 rounded font-mono">Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass</code>.</li>
          <li><strong>Port 3000 Terpakai:</strong> Vite secara otomatis akan menawarkan port berikutnya (misal 3001), atau ubah di <code className="font-mono">vite.config.ts</code>.</li>
          <li><strong>Tailwind CSS v4:</strong> Pastikan di <code className="font-mono">src/index.css</code> baris paling atas menggunakan <code className="font-mono">@import "tailwindcss";</code> dan <code className="font-mono">@custom-variant dark (&:where(.dark, .dark *));</code>.</li>
        </ul>
      </div>
    </div>
  );
};
