import { motion } from 'motion/react';
import { ArrowDown, HelpCircle, Settings } from 'lucide-react';
import pulleyImg from '../../assets/images/pulley_setan_real_studio_1783860211474.jpg';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-neutral-950">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-red-600/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Left Panel: Content Identity */}
      <div className="relative w-full lg:w-[50%] flex flex-col justify-center p-8 sm:p-12 md:p-24 z-10 pt-32 lg:pt-24">
        {/* Side vertical text badge */}
        <div className="absolute top-0 left-0 w-16 md:w-24 h-full bg-white/[0.01] hidden md:flex items-center justify-center border-r border-white/5">
          <span className="vertical-text uppercase tracking-[0.6em] text-[9px] opacity-30 font-tech rotate-180 text-white">
            LEARN • MAINTAIN • OPTIMIZE
          </span>
        </div>
        
        <div className="md:ml-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Branding tagline above title */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-950/40 border border-red-500/20 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              <span className="text-[10px] tracking-[0.2em] font-tech text-red-500 uppercase font-bold">
                Learn • Maintain • Optimize Your CVT
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] uppercase tracking-tighter text-white">
              CVT GUIDE <br/> 
              <span className="block text-xl sm:text-2xl md:text-3xl lg:text-4xl red-gradient-text italic font-tech leading-tight normal-case mt-2">bypulleysetan</span>
            </h1>
            
            <div className="accent-line w-24 md:w-32 my-4" />
            
            <p className="text-neutral-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl font-light">
              Website promosi dan edukasi yang membantu pengguna memahami komponen CVT, cara kerja sistem transmisi otomatis, masa pakai komponen, rekomendasi penggantian, serta rekomendasi setup sesuai kebutuhan berkendara.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#tentang-cvt"
                className="bg-neutral-900 border border-neutral-800 hover:border-red-600 px-8 py-4.5 text-[10px] sm:text-xs font-tech uppercase tracking-widest text-white hover:text-red-500 transition-all duration-300 w-full sm:w-auto text-center flex items-center justify-center gap-2 rounded-xl shadow-lg"
              >
                <HelpCircle size={14} className="text-red-500 animate-pulse" />
                <span>Pelajari CVT</span>
              </a>
              <a 
                href="#rekomendasi-setup"
                className="bg-red-600 hover:bg-neutral-100 text-white hover:text-neutral-950 px-8 py-4.5 text-[10px] sm:text-xs font-tech uppercase tracking-widest transition-all duration-300 w-full sm:w-auto text-center flex items-center justify-center gap-2 rounded-xl shadow-[0_4px_20px_rgba(220,38,38,0.25)]"
              >
                <Settings size={14} />
                <span>Rekomendasi Setup</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Panel: CVT Diagram Visual (Pulley Setan Premium Studio image) */}
      <div className="relative lg:w-[50%] flex-grow min-h-[45vh] sm:min-h-[50vh] lg:min-h-screen bg-gradient-to-br from-[#0c0c0c] to-black flex items-center justify-center p-8 sm:p-20 border-l border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.02)_0%,transparent_80%)] pointer-events-none" />
        
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <div className="w-[80%] h-[80%] rounded-full bg-red-600/[0.03] blur-[150px]" />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="relative z-10 w-full max-w-lg aspect-square flex items-center justify-center"
          >
            {/* Visual presentation box */}
            <div className="relative group cursor-pointer">
              {/* Outer glowing frame */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-red-600 to-transparent opacity-30 blur-2xl group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              
              {/* Main Rounded Image */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-neutral-950 shadow-[0_0_80px_rgba(220,38,38,0.15)] relative border border-neutral-800 flex items-center justify-center overflow-hidden">
                <img 
                  src={pulleyImg} 
                  alt="Pulley Setan Premium CVT Set" 
                  className="absolute inset-0 w-full h-full object-cover p-2 z-10 group-hover:scale-105 transition-all duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual accents */}
                <div className="absolute inset-4 border border-red-600/20 rounded-full z-20 pointer-events-none" />
                <div className="absolute inset-8 border border-dashed border-white/5 rounded-full z-20 pointer-events-none" />
                
                <div className="absolute bottom-6 right-6 bg-red-600 text-white font-tech font-black text-[10px] md:text-xs px-3 py-1.5 rounded italic shadow-[0_4px_15px_rgba(220,38,38,0.5)] z-30 uppercase tracking-widest">
                  Pulley Setan
                </div>
              </div>
              
              {/* Informative labels layered beautifully */}
              <div className="absolute -top-6 right-2 md:-right-6 z-30 bg-neutral-900/95 backdrop-blur-md border border-neutral-800 p-2.5 sm:p-3 rounded-xl transform rotate-[4deg] shadow-lg max-w-[200px] sm:max-w-none">
                <p className="text-[8px] sm:text-[9px] font-tech text-red-500 uppercase tracking-widest">Fungsi Edukasi</p>
                <p className="text-[10px] sm:text-xs font-bold text-neutral-100">DURABILITAS & OPTIMASI</p>
              </div>
              <div className="absolute -bottom-6 left-2 md:-left-6 z-30 bg-neutral-900/95 backdrop-blur-md border border-neutral-800 p-2.5 sm:p-3 rounded-xl transform rotate-[-4deg] shadow-lg max-w-[200px] sm:max-w-none">
                <p className="text-[8px] sm:text-[9px] font-tech text-red-500 uppercase tracking-widest">Setup Presisi</p>
                <p className="text-[10px] sm:text-xs font-bold text-neutral-100">CUSTOM RACIKAN MOTOR MATIC</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
          <span className="text-[9px] font-tech uppercase tracking-[0.3em] text-white">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={14} className="text-red-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
