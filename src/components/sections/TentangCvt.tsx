import { motion } from 'motion/react';
import { HelpCircle, RefreshCw, Layers, ShieldCheck, HeartPulse } from 'lucide-react';

export default function TentangCvt() {
  const points = [
    {
      title: 'Apa itu CVT?',
      icon: <HelpCircle className="w-5 h-5 text-red-500" />,
      desc: 'CVT (Continuously Variable Transmission) adalah sistem transmisi daya otomatis pada motor matic yang menyalurkan tenaga mesin ke roda belakang tanpa menggunakan gigi transmisi konvensional. Sistem ini menggunakan sepasang katrol (pulley) dinamis dan sabuk karet (V-Belt).'
    },
    {
      title: 'Bagaimana Cara Kerjanya?',
      icon: <RefreshCw className="w-5 h-5 text-red-500 animate-spin" style={{ animationDuration: '6s' }} />,
      desc: 'Sistem CVT bekerja secara otomatis dengan menyesuaikan rasio diameter katrol depan (primary) dan katrol belakang (secondary). Perubahan diameter ini dipicu oleh gaya sentrifugal dari roller di pulley depan seiring meningkatnya putaran mesin (RPM), sehingga tarikan motor terasa halus tanpa entakan gigi.'
    },
    {
      title: 'Kelebihan Sistem CVT',
      icon: <Layers className="w-5 h-5 text-red-500" />,
      desc: 'CVT memberikan penyaluran tenaga yang sangat halus dan linear, meminimalkan gejala kehilangan tenaga saat berakselerasi, meningkatkan efisiensi bahan bakar karena RPM mesin selalu dijaga pada rentang optimal, serta mempermudah pengendaraan harian di perkotaan.'
    },
    {
      title: 'Pentingnya Perawatan Berkala',
      icon: <HeartPulse className="w-5 h-5 text-red-500" />,
      desc: 'CVT bekerja secara mekanis dengan gesekan tinggi yang menghasilkan debu halus di dalam blok transmisi. Tanpa pembersihan rutin, pelumasan ulang (greasing), dan penggantian komponen yang aus seperti roller atau V-belt tepat waktu, performa motor matic akan merosot tajam (gredek, slip, boros BBM) bahkan berisiko mogok.'
    }
  ];

  return (
    <section id="tentang-cvt" className="relative py-24 sm:py-32 bg-black overflow-hidden border-t border-neutral-900">
      {/* Background visual accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(220,38,38,0.02)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-red-500 font-tech tracking-[0.4em] text-[10px] uppercase mb-4 block">
            Edukasi Transmisi Otomatis
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            TENTANG <span className="red-gradient-text italic font-tech">CVT MOTOR MATIC</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mt-4" />
          <p className="mt-6 text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Pahami dasar mekanis, cara kerja, serta pentingnya menjaga kondisi suku cadang kirian motor matic Anda untuk performa harian yang selalu prima.
          </p>
        </div>

        {/* Content Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Left Column: Visual CVT Simulation / Flow */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-neutral-950/60 border border-neutral-800/80 rounded-2xl p-6 sm:p-8 relative"
            >
              <div className="absolute -top-3 left-6 bg-red-600 text-white text-[9px] font-tech font-black px-2.5 py-1 uppercase tracking-widest rounded italic">
                CVT WORKFLOW DIAGRAM
              </div>

              <div className="space-y-6 pt-4 font-sans text-xs">
                {/* Flow Step 1 */}
                <div className="flex items-start gap-4 p-3 bg-neutral-900/40 rounded-xl border border-neutral-900/50">
                  <div className="w-6 h-6 rounded-full bg-red-950/80 border border-red-600/40 flex items-center justify-center text-[10px] text-red-500 font-mono font-bold shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-[10px] tracking-wider mb-1 font-tech">Putaran Mesin Utama</h4>
                    <p className="text-neutral-400 font-light leading-relaxed">Kruk as memutar pulley depan (primary) sesuai bukaan gas pengendara.</p>
                  </div>
                </div>

                {/* Flow Step 2 */}
                <div className="flex items-start gap-4 p-3 bg-neutral-900/40 rounded-xl border border-neutral-900/50">
                  <div className="w-6 h-6 rounded-full bg-red-950/80 border border-red-600/40 flex items-center justify-center text-[10px] text-red-500 font-mono font-bold shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-[10px] tracking-wider mb-1 font-tech">Ekspansi Sentrifugal Roller</h4>
                    <p className="text-neutral-400 font-light leading-relaxed">Roller bergulir keluar mendorong katrol primary menyempit, melempar V-Belt ke lingkaran luar.</p>
                  </div>
                </div>

                {/* Flow Step 3 */}
                <div className="flex items-start gap-4 p-3 bg-neutral-900/40 rounded-xl border border-neutral-900/50">
                  <div className="w-6 h-6 rounded-full bg-red-950/80 border border-red-600/40 flex items-center justify-center text-[10px] text-red-500 font-mono font-bold shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-[10px] tracking-wider mb-1 font-tech">Penyusutan Katrol Secondary</h4>
                    <p className="text-neutral-400 font-light leading-relaxed">Katrol belakang terpaksa merenggang, menarik V-Belt masuk ke lingkaran dalam pulley belakang.</p>
                  </div>
                </div>

                {/* Flow Step 4 */}
                <div className="flex items-start gap-4 p-3 bg-neutral-900/40 rounded-xl border border-neutral-900/50">
                  <div className="w-6 h-6 rounded-full bg-red-950/80 border border-red-600/40 flex items-center justify-center text-[10px] text-red-500 font-mono font-bold shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-[10px] tracking-wider mb-1 font-tech">Transfer Gaya Kopling Ganda</h4>
                    <p className="text-neutral-400 font-light leading-relaxed">Kampas kopling belakang mengembang menjepit mangkok kopling, menyalurkan putaran penuh ke roda.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Educational Detail Cards */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {points.map((p, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-neutral-900/20 border border-neutral-800/80 hover:border-red-600/30 rounded-2xl p-6 transition-all duration-300 backdrop-blur-sm group"
                >
                  <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-xl w-fit mb-4 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                    {p.icon}
                  </div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider mb-2 font-tech">
                    {p.title}
                  </h3>
                  <p className="text-neutral-400 text-xs leading-relaxed font-light">
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Crucial Note Callout */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-red-950/20 border border-red-600/30 p-5 rounded-2xl flex gap-4 items-start"
            >
              <ShieldCheck className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white uppercase tracking-widest font-tech block mb-1">
                  Catatan Keamanan Transmisi:
                </span>
                <p className="text-[11px] text-neutral-300 font-light leading-relaxed">
                  Menjaga kebersihan rongga CVT dan melakukan penggantian suku cadang tepat waktu dapat menghemat pengeluaran perbaikan hingga 70%, menghindari kerusakan merembet ke girboks, kruk as, serta menjaga konsumsi bahan bakar bensin matic tetap optimal.
                </p>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
