import React from 'react';

// ============================================================
// TEMPLATE PESAN — ubah teks di sini
// ============================================================
const EMAIL = 'rafdizulqisthi07@gmail.com';
const WA_NUMBER = '6281235905493';

const emailSubject = 'Peluang Karier untuk Rafdi Zul Qisthi';
const emailBody = `Hallo Rafdi,

`;

const waMessage = `Hallo Rafdi, `;

const emailLink = `mailto:${EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative z-10 w-full py-24 px-6 md:px-12 bg-transparent border-t border-emerald-500/20 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        
        <span className="text-emerald-500 font-mono text-sm tracking-widest uppercase mb-3 block font-bold drop-shadow-md">
          // Terbuka Untuk Peluang Baru
        </span>

        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Mencari Talenta <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-500 to-teal-600 drop-shadow-lg">
            Untuk Tim Anda?
          </span>
        </h2>

        <p className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Saat ini saya terbuka untuk peluang karier purnawaktu (full-time). Jika perusahaan Anda membutuhkan talenta di bidang pengembangan web, desain grafis, maupun AI, mari terhubung dan berdiskusi.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">

          {/* EMAIL */}
          <a
            href={emailLink}
            className="group flex items-center gap-4 px-8 py-4 bg-[#0a0518]/80 backdrop-blur-sm border border-white/10 rounded-full hover:border-emerald-500 hover:bg-emerald-500/10 transition duration-500 w-full sm:w-auto justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]"
          >
            <span className="text-2xl text-emerald-400 group-hover:scale-110 group-hover:text-emerald-300 group-hover:-translate-y-1 transition duration-500 drop-shadow-md">
              📧
            </span>
            <div className="text-left">
              <p className="text-[11px] text-slate-400 uppercase tracking-widest font-medium">
                Kirim Email
              </p>
              <p className="text-slate-200 font-bold group-hover:text-white transition">
                {EMAIL}
              </p>
            </div>
          </a>

          {/* WHATSAPP */}
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 px-8 py-4 bg-[#0a0518]/80 backdrop-blur-sm border border-white/10 rounded-full hover:border-emerald-500 hover:bg-emerald-500/10 transition duration-500 w-full sm:w-auto justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]"
          >
            <span className="text-2xl text-emerald-400 group-hover:scale-110 group-hover:text-emerald-300 group-hover:-translate-y-1 transition duration-500 drop-shadow-md">
              💬
            </span>
            <div className="text-left">
              <p className="text-[11px] text-slate-400 uppercase tracking-widest font-medium">
                WhatsApp
              </p>
              <p className="text-slate-200 font-bold group-hover:text-white transition">
                Chat Langsung
              </p>
            </div>
          </a>

        </div>
      </div>
    </section>
  );
};

export default Contact;