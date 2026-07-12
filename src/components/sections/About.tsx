import { motion } from 'motion/react';
import { Award, ShieldCheck, Settings, Eye, Target, Sparkles, Compass } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-black border-t border-neutral-900 relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-red-500 font-tech tracking-[0.4em] text-[10px] uppercase mb-4 block">
            PROFIL & FILOSOFI REKAYASA
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            TENTANG <span className="red-gradient-text italic font-tech">PULLEY SETAN</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mt-4" />
        </div>

        {/* 1. Brand Story & Research Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left Panel: Stats */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative p-8 bg-neutral-950 border border-neutral-800 rounded-2xl"
            >
              <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 bg-red-600 text-white text-[9px] font-tech font-black px-3 py-1.5 uppercase tracking-widest rounded italic shadow-md">
                RESEARCH FOUNDATION
              </div>

              <span className="text-xs font-tech text-red-500 uppercase tracking-widest block mb-2">ENGINEERING PROFILE</span>
              <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-4">
                PULLEY SETAN <br/>
                <span className="red-gradient-text italic font-tech">BY SHIIJULL</span>
              </h3>
              
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                Berawal dari riset jalanan ilmiah dan dedikasi mendalam terhadap rekayasa sistem kirian motor matic. Kami melakukan pembubutan presisi, pengujian derajat puli, serta optimasi jalur roller demi menghasilkan akselerasi transmisi linear tanpa membebani performa jangka panjang mesin.
              </p>

              <div className="border-t border-neutral-900 pt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-lg sm:text-xl font-black text-white font-mono">13.6°</p>
                  <p className="text-[9px] text-neutral-500 uppercase tracking-wider font-tech mt-1">SUDUT CUSTOM</p>
                </div>
                <div className="border-x border-neutral-900">
                  <p className="text-lg sm:text-xl font-black text-red-500 font-mono">100%</p>
                  <p className="text-[9px] text-neutral-500 uppercase tracking-wider font-tech mt-1">RISET JALANAN</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-black text-white font-mono">OEM</p>
                  <p className="text-[9px] text-neutral-500 uppercase tracking-wider font-tech mt-1">BAHAN PREMIUM</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Panel: Profil Detail */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-xs font-tech text-red-500 uppercase tracking-[0.2em] block mb-2">BRAND STORY & EXPERTISE</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-none mb-6">
                PENGALAMAN & REKAYASA <br/>
                <span className="text-neutral-400 italic">TRANSMISI YANG MATANG.</span>
              </h3>
              
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-8 font-light">
                Setiap komponen kirian custom dari Pulley Setan dikerjakan secara individual menggunakan komponen dasar orisinal standar pabrik (OEM). Kami mendesain ulang derajat dinding kipas puli depan, mengikis jalur jalur roller (ramp guide), serta melubangi dinding mangkok kopling dengan perhitungan keseimbangan (balancing) yang sangat teliti. Kami menolak produksi massal yang mengesampingkan kontrol kualitas demi menjamin durabilitas suku cadang di berbagai kondisi cuaca dan lintasan.
              </p>

              {/* Core Values Rows */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans">
                <div className="flex gap-3.5 items-start">
                  <div className="p-2.5 bg-red-600/10 text-red-500 border border-red-500/20 rounded-xl shrink-0">
                    <Compass size={16} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wider font-tech mb-1">Akurasi Kemiringan</h4>
                    <p className="text-neutral-400 font-light leading-relaxed">
                      Sudut derajat dihitung presisi untuk menaikkan kurva torsi mesin pada putaran RPM rendah-menengah.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="p-2.5 bg-red-600/10 text-red-500 border border-red-500/20 rounded-xl shrink-0">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wider font-tech mb-1">Daya Tahan Teruji</h4>
                    <p className="text-neutral-400 font-light leading-relaxed">
                      Suku cadang dirancang andal untuk perjalanan jarak jauh, rute pegunungan curam, maupun kemacetan padat perkotaan.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 2. Vision and Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Visi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-neutral-950/40 border border-neutral-850 p-6 sm:p-8 rounded-2xl relative"
          >
            <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-xl w-fit mb-5 text-red-500">
              <Eye size={20} />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-tech mb-3">Visi Pulley Setan</h4>
            <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
              Menjadi pusat edukasi terpercaya dan rujukan utama penyediaan teknologi kirian motor matic berkualitas tinggi yang aman digunakan harian, awet, serta mampu meningkatkan performa transmisi secara presisi dan efisien di seluruh Indonesia.
            </p>
          </motion.div>

          {/* Misi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-neutral-950/40 border border-neutral-850 p-6 sm:p-8 rounded-2xl relative"
          >
            <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-xl w-fit mb-5 text-red-500">
              <Target size={20} />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-tech mb-3">Misi Pulley Setan</h4>
            <ul className="space-y-3 text-neutral-400 text-xs sm:text-sm font-light">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0 mt-1.5" />
                <span>Menghadirkan konten edukasi berkala seputar sistem mekanis transmisi otomatis motor matic kepada masyarakat luas.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0 mt-1.5" />
                <span>Melakukan inovasi riset berkelanjutan pada pembubutan derajat katrol CVT demi ketahanan masa pakai yang tangguh.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0 mt-1.5" />
                <span>Membantu pengendara menemukan setup kirian yang paling efisien, aman, dan nyaman sesuai dengan berat badan dan rute perjalanan harian.</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* 3. Product Philosophy Callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-neutral-950 via-neutral-900/60 to-neutral-950 border border-neutral-800 rounded-3xl p-8 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
          <div className="p-3.5 bg-red-600/10 border border-red-600/20 rounded-full w-fit mx-auto mb-5 text-red-500">
            <Sparkles size={20} className="animate-pulse" />
          </div>
          <h4 className="text-md sm:text-lg font-black uppercase tracking-wider text-white font-tech mb-3">Filosofi Produk Kirian Custom</h4>
          <p className="text-neutral-300 text-xs sm:text-sm max-w-3xl mx-auto leading-relaxed font-light mb-4">
            "Kami percaya bahwa motor matic yang nyaman bukanlah motor yang dipaksakan kencang dengan mengorbankan keamanan berkendara. Filosofi kami adalah memaksimalkan efisiensi transfer daya kirian. Dengan mengurangi gesekan berlebih, melepas timbunan debu, dan menyesuaikan sudut kemiringan katrol depan, kami melepas potensi tersembunyi mesin matic Anda agar mengalirkan torsi secara merata sejak sentuhan gas pertama—menghasilkan kenyamanan sejati berkendara harian tanpa mengorbankan keandalan mesin."
          </p>
          <span className="text-[10px] font-tech text-red-500 tracking-widest font-bold uppercase">— TIM REKAYASA TEKNIK PULLEY SETAN</span>
        </motion.div>

      </div>
    </section>
  );
}
