import React, { useState } from 'react';

// ====== ISI / GANTI LINK DI SINI ======
const EVOTING_URL = 'https://evoting-sistem.vercel.app';
const GAME_URL = 'https://etika-profesi-game.vercel.app/'; 
const SKRIPSI_URL = 'https://github.com/rafdi-qisthi/skripsi-tomat';

// Gambar: taruh screenshot sendiri di folder public/projects/ dengan nama di bawah ini.
// Kalau file belum ada, kartu otomatis menampilkan emoji sebagai pengganti.
const IMG_SKRIPSI = '/skripsi.png';
const IMG_EVOTING = '/evoting.png';
const IMG_GAME = '/game.png';

const projects = [
  {
    emoji: '🍅',
    badge: 'Riset Akademis (2026)',
    title: 'Klasifikasi & Estimasi Masa Simpan Tomat',
    desc: (
      <>
        Implementasi <strong className="text-white font-bold">Convolutional Neural Network (CNN)</strong> berbasis web untuk mendeteksi kematangan dan memprediksi masa simpan. Diterapkan di <strong className="text-white">Pasar Tradisional Krian, Sidoarjo</strong> untuk kontrol kualitas produk.
      </>
    ),
    tags: ['Python Flask', 'TensorFlow'],
    link: SKRIPSI_URL,
    linkLabel: 'Lihat di GitHub',
    image: IMG_SKRIPSI,
  },
  {
    emoji: '🗳️',
    badge: 'Proyek Pribadi (2026)',
    title: 'E-Voting SuaraKita',
    desc: (
      <>
        Platform pemilihan digital dengan <strong className="text-white font-bold">login aman</strong>, manajemen DPT, kandidat, dan rekap hasil suara secara langsung. Berjalan di Cloudflare dan Vercel dengan database D1.
      </>
    ),
    tags: ['JavaScript', 'Cloudflare D1', 'Vercel'],
    link: EVOTING_URL,
    linkLabel: 'Buka Website',
    image: IMG_EVOTING,
  },
  {
    emoji: '🎮',
    badge: 'Proyek Interaktif (2025)',
    title: 'Game Etika Profesi',
    desc: (
      <>
        Game edukasi yang mengajak pemain mengambil keputusan dalam situasi dilema profesi, sehingga <strong className="text-white font-bold">nilai etika</strong> dipelajari lewat pengalaman, bukan hanya teori. Dibangun dengan React dan di-deploy di Cloudflare dan Vercel.
      </>
    ),
    tags: ['React', 'Cloudflare', 'Vercel'],
    link: GAME_URL,
    linkLabel: 'Mainkan Game',
    image: IMG_GAME,
  },
];

const cardClass =
  'group relative bg-[#0a0518]/60 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden hover:border-emerald-500/50 transition-all duration-500 shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] hover:-translate-y-2 flex flex-col';

const ProjectCard = ({ p }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = p.image && !imgFailed;

  const content = (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none z-10"></div>

      {/* Gambar / fallback emoji */}
      <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-gradient-to-br from-emerald-500/10 via-[#0a0518] to-teal-500/10">
        {showImage ? (
          <img
            src={p.image}
            alt={p.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl group-hover:scale-110 transition duration-500">
            {p.emoji}
          </div>
        )}
        <span className="absolute top-3 left-3 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30 bg-[#0a0518]/80 backdrop-blur">
          {p.badge}
        </span>
      </div>

      <div className="relative p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition leading-tight">
          {p.title}
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed mb-5 flex-grow font-light">{p.desc}</p>

        <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
          {p.tags.map((t) => (
            <span key={t} className="px-3 py-1 bg-white/5 text-slate-200 text-xs rounded border border-white/10">
              {t}
            </span>
          ))}
        </div>

        {p.link && (
          <span className="mt-4 inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold group-hover:gap-3 transition-all">
            {p.linkLabel || 'Buka'} <span aria-hidden>→</span>
          </span>
        )}
      </div>
    </>
  );

  // Kalau ada link, seluruh kartu bisa diklik (buka tab baru). Kalau tidak, kartu biasa.
  return p.link ? (
    <a href={p.link} target="_blank" rel="noopener noreferrer" className={cardClass} aria-label={`${p.title} - ${p.linkLabel || 'Buka'}`}>
      {content}
    </a>
  ) : (
    <div className={cardClass}>{content}</div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="relative z-10 w-full py-24 px-6 md:px-12 border-t border-emerald-500/20 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-emerald-500 font-mono text-sm tracking-widest uppercase mb-3 block font-bold drop-shadow-md">
              // Track Record
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white">
              Proyek <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-500 to-teal-600 drop-shadow-lg">Terpilih</span>
            </h2>
          </div>
          <p className="text-slate-300 max-w-sm text-right md:text-left font-light">
            Rangkaian karya yang mempertemukan riset terapan berbasis AI, pengembangan sistem informasi, dan perancangan antarmuka web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
