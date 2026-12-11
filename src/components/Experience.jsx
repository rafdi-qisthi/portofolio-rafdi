import React, { useState } from 'react';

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
  { type: 'feed', title: 'Sosialisasi P2MW', client: 'Universitas Kahuripan Kediri', source: 'Universitas Kahuripan Kediri', image: '/desain/Sosialisasi P2MW.png', link: '' },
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

          {/* Grid ala Instagram */}
          {feeds.length > 0 && (
          <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/10 bg-[#0a0518]/70">
            <div className="grid grid-cols-3 gap-[3px]">
              {feeds.map((w, i) => (
                <button
                  key={`${w.source}-${i}-${w.image}`}
                  type="button"
                  onClick={() => hasImage(w) && setPreview(w)}
                  className={`group relative aspect-[3/4] overflow-hidden bg-[#0a0518] text-left ${hasImage(w) ? 'cursor-zoom-in' : 'cursor-default'}`}
                >
                  {hasImage(w) ? (
                    <img src={w.image} alt={w.title} loading="lazy" onError={() => markBroken(w)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/5">
                      <span className="text-3xl opacity-60">🖼️</span>
                      <span className="text-[10px] text-slate-500 font-mono text-center px-2">{w.title}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-[#070314]/80 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-3">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-emerald-400 font-bold">{w.client}</p>
                    <p className="text-xs md:text-sm text-white font-semibold leading-snug">{w.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
          )}

          {/* Banner */}
          {banners.length > 0 && (
            <div className="max-w-4xl mx-auto mt-8">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-3">Banner</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                {banners.map((w, i) => (
                  <button
                    key={`${w.source}-${i}-${w.image}`}
                    type="button"
                    onClick={() => hasImage(w) && setPreview(w)}
                    className={`group relative w-full rounded-xl overflow-hidden border border-white/10 hover:border-emerald-500/50 bg-[#0a0518]/70 text-left transition duration-300 ${hasImage(w) ? 'cursor-zoom-in' : 'cursor-default'}`}
                  >
                    {hasImage(w) ? (
                      <img src={w.image} alt={w.title} loading="lazy" onError={() => markBroken(w)} className="w-full h-auto block group-hover:scale-[1.03] transition duration-700" />
                    ) : (
                      <div className="aspect-[16/9] flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/5">
                        <span className="text-3xl opacity-60">🖼️</span>
                        <span className="text-[10px] text-slate-500 font-mono text-center px-2">{w.title}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-[#070314]/80 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-3">
                      <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-emerald-400 font-bold">{w.client}</p>
                      <p className="text-xs md:text-sm text-white font-semibold leading-snug">{w.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* PREVIEW BESAR */}
        {preview && (
          <div
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreview(null)}
          >
            <div className={`relative w-full ${preview.type === 'banner' ? 'max-w-4xl' : 'max-w-md'}`} onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setPreview(null)}
                className="absolute -top-10 right-0 text-slate-300 hover:text-emerald-400 text-sm font-bold"
              >
                Tutup ✕
              </button>
              <img src={preview.image} alt={preview.title} className="w-full max-h-[80vh] object-contain rounded-xl border border-emerald-500/30 shadow-[0_0_40px_rgba(16,185,129,0.25)]" />
              <div className="mt-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold">{preview.client} · {preview.source}</p>
                  <p className="text-white font-semibold">{preview.title}</p>
                </div>
                {preview.link && (
                  <a href={preview.link} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-300 border border-emerald-500/40 rounded-full px-3 py-1 hover:bg-emerald-500/10 shrink-0">
                    Lihat di Instagram
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Experience;