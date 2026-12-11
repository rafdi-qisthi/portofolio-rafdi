import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

// ============================================================
// DATA PENGALAMAN — ubah teks di sini sesuai kebutuhan
// ============================================================
const experiences = [
  {
    role: 'Staff IT',
    company: 'Universitas Kahuripan Kediri',
    type: 'Magang',
    period: 'Mei 2025 – April 2026',
    icon: '🖥️',
    summary:
      'Mendukung operasional IT kampus, mulai dari perangkat, jaringan, hingga monitoring sistem informasi.',
    focus: null,
    groups: [
      {
        title: 'Tugas Utama',
        main: true,
        points: [
          'Memberikan dukungan teknis kepada pengguna terkait perangkat keras dan perangkat lunak.',
          'Melakukan instalasi, konfigurasi, dan pemeliharaan perangkat komputer.',
          'Membantu monitoring sistem informasi serta troubleshooting perangkat dan jaringan.',
        ],
      },
      {
        title: 'Desain Grafis',
        main: false,
        points: [
          'Membuat desain konten feed dan banner untuk kebutuhan kampus menggunakan Canva.',
        ],
      },
    ],
    tags: ['Troubleshooting', 'Jaringan Komputer', 'Sistem Informasi', 'Canva'],
  },
  {
    role: 'IT & Desain Grafis',
    company: 'Reyu Global Media',
    type: 'Magang / PKL',
    period: 'Maret 2025 – Mei 2025',
    icon: '🎨',
    summary:
      'Fokus utama pada desain grafis untuk kebutuhan promosi perusahaan, sekaligus ikut terlibat dalam pengembangan website / sistem informasi.',
    // Porsi pekerjaan (total 100) — ditampilkan sebagai bar
    focus: [
      { label: 'Desain Grafis', value: 70 },
      { label: 'Website', value: 30 },
    ],
    groups: [
      {
        title: 'Desain Grafis',
        main: true,
        points: [
          'Mendesain konten feed Instagram untuk kebutuhan promosi perusahaan menggunakan Canva.',
          'Menyesuaikan desain dengan identitas visual (warna, font, logo) perusahaan.',
          'Berkolaborasi dengan tim untuk menyiapkan media promosi sesuai jadwal kampanye.',
        ],
      },
      {
        title: 'Website',
        main: false,
        points: [
          'Membantu mengembangkan sistem informasi berbasis Laravel sesuai kebutuhan perusahaan.',
          'Menyesuaikan tampilan antarmuka agar rapi dan mudah digunakan.',
        ],
      },
    ],
    tags: ['Canva', 'Desain Promosi', 'Social Media Content', 'Laravel', 'MySQL'],
  },
];

// ============================================================
// GALERI KARYA DESAIN
// 1. Simpan gambar di folder: public/desain/  (nama file sama persis dengan di bawah)
// 2. Ganti "title" dengan judul desainnya
// 3. (Opsional) isi "link" dengan link postingan Instagram
//
// - type: 'feed'   -> tampil di grid ala Instagram
// - type: 'banner' -> tampil di baris "Banner", ukuran mengikuti gambar asli
// - Jika "image" dikosongkan ('') akan tampil kotak kosong
// ============================================================
const sources = ['Universitas Kahuripan Kediri', 'Reyu Global Media'];

const designWorks = [
    // ---------- UNIVERSITAS KAHURIPAN KEDIRI — 9 desain feed IG ----------
  { type: 'feed', title: 'Twibbon 17 Agustus 2026', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Twibbon 17 Agust.png', link: '' },
  { type: 'feed', title: 'Sosialisasi PKM', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Sosialisasi PKM.png', link: '' },
  { type: 'feed', title: 'Ucapan Selamat P2MW Kelompok 1', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Ucapan P2MW 1.png', link: '' },
  { type: 'feed', title: 'Ucapan Selamat P2MW Kelompok 2', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Ucapan P2MW 2.png', link: '' },
  { type: 'feed', title: 'Twibbon PKKMB 2026', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Twibbon PKKMB.png', link: '' },
  { type: 'feed', title: 'Maskot PKKMB 2026', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Maskot PKKMB.png', link: '' },


  // ---------- REYU GLOBAL MEDIA — 3 desain feed IG ----------
  { type: 'feed', title: 'Promosi Hotel Gajah Mas', client: 'Reyu Global Media', source: 'Reyu Global Media', image: '/desain/reyu.jpeg', link: '' },
  { type: 'feed', title: 'Promosi Hotel Gajah Mas', client: 'Reyu Global Media', source: 'Reyu Global Media', image: '/desain/reyu2.jpeg', link: '' },
  { type: 'feed', title: 'Promosi Hotel Gajah Mas', client: 'Reyu Global Media', source: 'Reyu Global Media', image: '/desain/reyu3.jpeg', link: '' },

  
  // ---------- UNIVERSITAS KAHURIPAN KEDIRI — 3 desain banner ----------
  { type: 'banner', title: 'Banner Selamat dan Sukses', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Banner Selamat dan Sukses.png', link: '' },
  { type: 'banner', title: 'Banner Idul Fitri', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Banner Idul Fitri.png', link: '' },
  { type: 'banner', title: 'Banner Ramadhan', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Banner Ramadhan.jpg', link: '' },
];

const Experience = () => {
  const [filter, setFilter] = useState('Semua');
  const [preview, setPreview] = useState(null);
  // Gambar yang gagal dimuat (file belum ada) akan tampil sebagai kotak kosong
  const [broken, setBroken] = useState({});
  const hasImage = (w) => w.image && !broken[w.image];
  const markBroken = (w) => setBroken((b) => ({ ...b, [w.image]: true }));
  const shown = filter === 'Semua' ? designWorks : designWorks.filter((w) => w.source === filter);
  const feeds = shown.filter((w) => w.type !== 'banner');
  const banners = shown.filter((w) => w.type === 'banner');

  // Daftar karya yang bisa dibuka di preview (untuk tombol sebelumnya / berikutnya)
  const viewable = [...feeds, ...banners].filter(hasImage);
  const currentIndex = preview ? viewable.indexOf(preview) : -1;
  const showPrev = () => currentIndex > 0 && setPreview(viewable[currentIndex - 1]);
  const showNext = () => currentIndex < viewable.length - 1 && setPreview(viewable[currentIndex + 1]);

  // Saat preview terbuka: kunci scroll halaman + dukungan keyboard (Esc, panah kiri/kanan)
  useEffect(() => {
    if (!preview) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setPreview(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  });

  return (
    <section id="experience" className="relative z-10 w-full py-24 px-6 md:px-12 border-t border-emerald-500/20 bg-transparent scroll-mt-20">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-emerald-500 font-mono text-sm tracking-widest uppercase mb-3 block font-bold drop-shadow-md">
              // Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white">
              Pengalaman <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-500 to-teal-600 drop-shadow-lg">Magang & PKL</span>
            </h2>
          </div>
          <p className="text-slate-300 max-w-sm text-right md:text-left font-light">
            Pengalaman praktik kerja dan dukungan operasional yang memadukan desain visual promosi, pengelolaan sistem, dan bantuan teknis.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/60 via-emerald-500/20 to-transparent hidden md:block"></div>

          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.company + exp.role} className="relative md:pl-20">
                {/* Titik timeline */}
                <div className="hidden md:flex absolute left-0 top-6 w-12 h-12 bg-[#0a0518] rounded-full items-center justify-center text-2xl border border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.25)]">
                  {exp.icon}
                </div>

                <div className="group bg-[#0a0518]/70 backdrop-blur-md rounded-2xl border border-white/5 hover:border-emerald-500/50 transition-all duration-500 shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] p-6 md:p-8">

                  {/* Judul */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-5">
                    <div className="flex gap-4 items-start">
                      <div className="md:hidden w-12 h-12 shrink-0 bg-emerald-500/10 rounded-full flex items-center justify-center text-2xl border border-emerald-500/30">
                        {exp.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition leading-tight">{exp.role}</h3>
                        <p className="text-slate-200 font-medium mt-1">{exp.company}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 lg:justify-end">
                      <span className="text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">{exp.type}</span>
                      <span className="text-slate-300 text-xs font-medium px-3 py-1 rounded-full border border-white/10 bg-white/5">{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light mb-6 max-w-3xl">{exp.summary}</p>

                  {/* Porsi pekerjaan */}
                  {exp.focus && (
                    <div className="mb-6 max-w-xl">
                      <p className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-2">Porsi Pekerjaan</p>
                      <div className="flex w-full h-2.5 rounded-full overflow-hidden bg-white/10">
                        {exp.focus.map((f, i) => (
                          <div
                            key={f.label}
                            className={i === 0 ? 'bg-gradient-to-r from-teal-500 to-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]' : 'bg-slate-500/60'}
                            style={{ width: `${f.value}%` }}
                          ></div>
                        ))}
                      </div>
                      <div className="flex justify-between text-xs mt-2">
                        {exp.focus.map((f, i) => (
                          <span key={f.label} className={i === 0 ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                            {f.label} · {f.value}%
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Rincian tugas */}
                  <div className={`grid gap-6 ${exp.groups.length > 1 ? 'md:grid-cols-2' : ''}`}>
                    {exp.groups.map((g) => (
                      <div
                        key={g.title}
                        className={`rounded-xl p-5 border ${g.main ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-white/10 bg-white/[0.02]'}`}
                      >
                        <h4 className={`font-bold mb-3 flex items-center gap-2 ${g.main ? 'text-emerald-300' : 'text-slate-200'}`}>
                          {g.title}
                          {g.main && exp.groups.length > 1 && (
                            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Fokus Utama</span>
                          )}
                        </h4>
                        <ul className="space-y-2">
                          {g.points.map((p) => (
                            <li key={p} className="flex gap-3 text-sm text-slate-300 font-light leading-relaxed">
                              <span className="text-emerald-500 mt-0.5">▹</span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-white/10">
                    {exp.tags.map((t) => (
                      <span key={t} className="px-3 py-1 bg-white/5 text-slate-200 text-xs rounded border border-white/10">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GALERI DESAIN */}
        <div className="mt-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <span className="text-emerald-500 font-mono text-xs tracking-widest uppercase mb-2 block font-bold">// Design Works</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white">Karya Desain Selama Magang</h3>
              <p className="text-slate-400 text-sm font-light mt-2 max-w-md">Konten feed Instagram dan banner yang saya desain di Reyu Global Media dan Universitas Kahuripan Kediri.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Semua', ...sources].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border transition duration-300 ${
                    filter === s
                      ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white border-transparent shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                      : 'border-white/10 text-slate-300 hover:border-emerald-500/50 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Grid feed — gaya kartu, sama seperti banner */}
          {feeds.length > 0 && (
            <div className="max-w-4xl mx-auto">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-3">Feed Instagram</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {feeds.map((w, i) => (
                  <button
                    key={`${w.source}-${i}-${w.image}`}
                    type="button"
                    onClick={() => hasImage(w) && setPreview(w)}
                    className={`group w-full rounded-xl overflow-hidden border border-white/10 hover:border-emerald-500/50 bg-[#0a0518] text-left transition duration-300 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)] ${hasImage(w) ? 'cursor-zoom-in' : 'cursor-default'}`}
                  >
                    {/* Kotak feed berukuran sama (4:5, ukuran feed Instagram).
                        Gambar tampil utuh, sisa ruang diisi versi buram dari gambar yang sama */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#070314]">
                      {hasImage(w) ? (
                        <>
                          <img src={w.image} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-60" />
                          <img src={w.image} alt={w.title} loading="lazy" onError={() => markBroken(w)} className="absolute inset-0 w-full h-full object-contain group-hover:scale-[1.03] transition duration-700" />
                        </>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/5">
                          <span className="text-3xl opacity-60">🖼️</span>
                        </div>
                      )}
                    </div>
                    <div className="px-3 py-2.5 border-t border-white/10">
                      <p className="text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-emerald-400 font-bold leading-tight sm:truncate mb-0.5">{w.client}</p>
                      <p className="text-xs sm:text-sm text-white font-semibold leading-snug line-clamp-2 sm:line-clamp-1">{w.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Banner */}
          {banners.length > 0 && (
            <div className="max-w-4xl mx-auto mt-10">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-3">Banner</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {banners.map((w, i) => (
                  <button
                    key={`${w.source}-${i}-${w.image}`}
                    type="button"
                    onClick={() => hasImage(w) && setPreview(w)}
                    className={`group w-full rounded-xl overflow-hidden border border-white/10 hover:border-emerald-500/50 bg-[#0a0518] text-left transition duration-300 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)] ${hasImage(w) ? 'cursor-zoom-in' : 'cursor-default'}`}
                  >
                    {/* Kotak banner berukuran sama (16:7). Gambar tampil utuh (tidak terpotong),
                        sisa ruang diisi versi buram dari gambar yang sama */}
                    <div className="relative aspect-[16/7] overflow-hidden bg-[#070314]">
                      {hasImage(w) ? (
                        <>
                          <img src={w.image} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-60" />
                          <img src={w.image} alt={w.title} loading="lazy" onError={() => markBroken(w)} className="absolute inset-0 w-full h-full object-contain group-hover:scale-[1.03] transition duration-700" />
                        </>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/5">
                          <span className="text-3xl opacity-60">🖼️</span>
                        </div>
                      )}
                    </div>
                    <div className="px-3 py-2.5 border-t border-white/10">
                      <p className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold truncate">{w.client}</p>
                      <p className="text-sm text-white font-semibold leading-snug truncate">{w.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* PREVIEW BESAR — dirender langsung ke <body> agar tidak tertutup navbar */}
        {preview && createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-[#05020f]/95 backdrop-blur-md flex flex-col"
            onClick={() => setPreview(null)}
            role="dialog"
            aria-modal="true"
          >
            {/* Bar atas */}
            <div
              className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-emerald-400 font-bold truncate">
                  {preview.client === preview.source ? preview.client : `${preview.client} · ${preview.source}`}
                </p>
                <p className="text-white font-semibold text-sm sm:text-base leading-snug truncate">{preview.title}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden sm:inline text-xs font-mono text-slate-400">
                  {currentIndex + 1} / {viewable.length}
                </span>
                {preview.link && (
                  <a href={preview.link} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-block text-xs text-emerald-300 border border-emerald-500/40 rounded-full px-3 py-1.5 hover:bg-emerald-500/10">
                    Lihat di Instagram
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Tutup preview"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500/30 border border-white/20 text-white text-lg font-bold flex items-center justify-center transition"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Gambar + navigasi */}
            <div className="relative flex-1 min-h-0 flex items-center justify-center px-14 sm:px-24 py-6">
              <img
                src={preview.image}
                alt={preview.title}
                onClick={(e) => e.stopPropagation()}
                className="h-full w-auto max-w-full object-contain"
              />

              {currentIndex > 0 && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); showPrev(); }}
                  aria-label="Sebelumnya"
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-emerald-500/30 border border-white/20 text-white text-xl flex items-center justify-center transition"
                >
                  ‹
                </button>
              )}
              {currentIndex < viewable.length - 1 && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); showNext(); }}
                  aria-label="Berikutnya"
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-emerald-500/30 border border-white/20 text-white text-xl flex items-center justify-center transition"
                >
                  ›
                </button>
              )}
            </div>
          </div>,
          document.body
        )}

      </div>
    </section>
  );
};

export default Experience;