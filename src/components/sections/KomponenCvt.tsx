import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CVT_COMPONENTS, CvtComponentDetail } from '../../constants';
import { Eye, X, BookOpen, Clock, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';

// Import local premium product images
import pulleyImg from '../../assets/images/pulley_setan_real_studio_1783860211474.jpg';
import rollerImg from '../../assets/images/roller_custom_premium_1783859341820.jpg';
import mangkokImg from '../../assets/images/mangkok_ganda_premium_1783859545336.jpg';
import kampasImg from '../../assets/images/kampas_ganda_fixed_1783859557759.jpg';
import perCvtImg from '../../assets/images/per_cvt_premium_1783859445011.jpg';
import perSentriImg from '../../assets/images/per_sentri_premium_1783859455786.jpg';
import vbeltImg from '../../assets/images/vbelt_premium_studio_1783860767677.jpg';

const imageMap: Record<string, string> = {
  pulley: pulleyImg,
  roller: rollerImg,
  mangkok: mangkokImg,
  kampas: kampasImg,
  perCvt: perCvtImg,
  perSentri: perSentriImg,
  vbelt: vbeltImg
};

export default function KomponenCvt() {
  const [selectedComp, setSelectedComp] = useState<CvtComponentDetail | null>(null);

  return (
    <section id="komponen-cvt" className="relative py-24 sm:py-32 bg-neutral-950 border-t border-neutral-900">
      {/* Background glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(220,38,38,0.015)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-red-500 font-tech tracking-[0.4em] text-[10px] uppercase mb-4 block">
            Galeri Komponen Sistem Kirian
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            KOMPONEN <span className="red-gradient-text italic font-tech">CVT MOTOR MATIC</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mt-4" />
          <p className="mt-6 text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Klik masing-masing kartu komponen di bawah ini untuk melihat ulasan detail seputar cara kerja, gejala kerusakan, tips perawatan, serta hal-hal yang wajib dihindari.
          </p>
        </div>

        {/* Components Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CVT_COMPONENTS.map((comp) => {
            const compImage = imageMap[comp.image] || pulleyImg;
            return (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group bg-neutral-900/30 border border-neutral-800 hover:border-red-600/50 rounded-2xl overflow-hidden backdrop-blur-sm flex flex-col justify-between transition-all duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.2)]"
              >
                {/* Photo Header */}
                <div className="relative aspect-square w-full bg-black/60 border-b border-neutral-800/60 overflow-hidden">
                  <img
                    src={compImage}
                    alt={comp.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-neutral-900/90 backdrop-blur-sm border border-neutral-800 text-[9px] font-tech text-red-500 font-bold px-2.5 py-1 uppercase tracking-widest rounded">
                    {comp.category}
                  </div>

                  {/* Hover Quick View Trigger */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => setSelectedComp(comp)}
                      className="bg-red-600 hover:bg-white text-white hover:text-black font-tech uppercase text-[10px] tracking-widest py-3 px-5 rounded-xl transition-all duration-300 flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0"
                    >
                      <Eye size={14} />
                      <span>Detail Edukasi</span>
                    </button>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-tech min-h-[40px] flex items-center">
                      {comp.name}
                    </h3>
                    <p className="text-[11px] text-neutral-400 font-light leading-relaxed line-clamp-3">
                      {comp.fungsi}
                    </p>
                  </div>

                  <div className="border-t border-neutral-800/60 pt-4 space-y-2">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-neutral-500 uppercase tracking-widest font-tech">Masa Pakai:</span>
                      <span className="text-neutral-300 font-bold font-mono bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                        {comp.masaPakai}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedComp(comp)}
                      className="w-full mt-2 py-2 px-4 border border-neutral-800 hover:border-red-600/50 bg-neutral-950/40 hover:bg-red-950/20 text-neutral-400 hover:text-red-500 text-[10px] font-tech uppercase tracking-widest transition-all duration-300 rounded-lg text-center flex items-center justify-center gap-1.5"
                    >
                      <BookOpen size={12} />
                      <span>Pelajari Selengkapnya</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Modal Popup (AnimatePresence) */}
        <AnimatePresence>
          {selectedComp && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedComp(null)}
                className="fixed inset-0 bg-black/90 backdrop-blur-sm"
              />

              {/* Modal Card Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="relative bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl z-10 flex flex-col md:flex-row"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedComp(null)}
                  className="absolute top-4 right-4 z-20 p-2.5 bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-white rounded-full hover:border-red-600/50 transition-colors"
                >
                  <X size={18} />
                </button>

                {/* Left Side: Photo Column */}
                <div className="w-full md:w-[40%] bg-black flex flex-col justify-center relative min-h-[300px] md:min-h-[450px]">
                  <img
                    src={imageMap[selectedComp.image] || pulleyImg}
                    alt={selectedComp.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-60 pointer-events-none" />
                  
                  {/* Category overlay */}
                  <div className="absolute bottom-6 left-6 z-10">
                    <span className="text-[9px] font-tech text-red-500 font-bold uppercase tracking-[0.2em] bg-red-950/80 border border-red-900/30 px-2.5 py-1 rounded">
                      {selectedComp.category}
                    </span>
                    <h3 className="text-lg font-black text-white uppercase tracking-tight mt-3 leading-tight font-tech">
                      {selectedComp.name}
                    </h3>
                  </div>
                </div>

                {/* Right Side: Educational Details Column */}
                <div className="w-full md:w-[60%] p-6 sm:p-8 space-y-6">
                  
                  {/* Title and Short Intro */}
                  <div className="border-b border-neutral-900 pb-4">
                    <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest block mb-1">PROFIL DATA TEKNIKAL</span>
                    <h4 className="text-md font-bold text-white uppercase tracking-wider font-tech">
                      Panduan Edukasi Perawatan
                    </h4>
                  </div>

                  {/* Info Blocks */}
                  <div className="space-y-5 text-xs">
                    
                    {/* Fungsi */}
                    <div className="space-y-1">
                      <span className="text-red-500 font-tech font-bold uppercase tracking-wider block text-[10px]">Fungsi Komponen:</span>
                      <p className="text-neutral-300 font-light leading-relaxed">
                        {selectedComp.fungsi}
                      </p>
                    </div>

                    {/* Cara Kerja */}
                    <div className="space-y-1">
                      <span className="text-red-500 font-tech font-bold uppercase tracking-wider block text-[10px]">Cara Kerja Sistem:</span>
                      <p className="text-neutral-300 font-light leading-relaxed">
                        {selectedComp.caraKerja}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-neutral-900 py-4">
                      {/* Masa Pakai */}
                      <div className="flex gap-2.5 items-start">
                        <Clock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-tech text-white uppercase block text-[9px] tracking-wider">Masa Pakai Komponen</span>
                          <span className="text-neutral-300 font-bold font-mono text-[11px]">{selectedComp.masaPakai}</span>
                        </div>
                      </div>

                      {/* Rekomendasi Penggantian */}
                      <div className="flex gap-2.5 items-start">
                        <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-tech text-white uppercase block text-[9px] tracking-wider">Waktu Penggantian Ideal</span>
                          <p className="text-neutral-400 font-light text-[10px] leading-snug mt-0.5">{selectedComp.rekomendasiPenggantian}</p>
                        </div>
                      </div>
                    </div>

                    {/* Gejala Kerusakan */}
                    <div className="flex gap-3 p-3.5 bg-neutral-900/30 border border-neutral-900 rounded-xl">
                      <AlertTriangle className="w-4.5 h-4.5 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-red-500 font-tech font-bold uppercase tracking-wider block text-[9px]">Gejala Kerusakan / Aus:</span>
                        <p className="text-neutral-300 font-light leading-relaxed mt-1">
                          {selectedComp.gejalaKerusakan}
                        </p>
                      </div>
                    </div>

                    {/* Tips Perawatan */}
                    <div className="space-y-1.5">
                      <span className="text-red-500 font-tech font-bold uppercase tracking-wider block text-[10px]">Tips Perawatan Berkala:</span>
                      <p className="text-neutral-300 font-light leading-relaxed">
                        {selectedComp.tipsPerawatan}
                      </p>
                    </div>

                    {/* Hal yang Harus Dihindari */}
                    <div className="flex gap-3 p-3.5 bg-red-950/10 border border-red-900/30 rounded-xl">
                      <ShieldAlert className="w-4.5 h-4.5 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-red-500 font-tech font-bold uppercase tracking-wider block text-[9px]">Hal Yang Harus Dihindari:</span>
                        <p className="text-neutral-300 font-light leading-relaxed mt-1">
                          {selectedComp.halDihindari}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Modal Footer (No buy button, just educational confirmation) */}
                  <div className="pt-4 border-t border-neutral-900 flex justify-end">
                    <button
                      onClick={() => setSelectedComp(null)}
                      className="bg-neutral-900 hover:bg-neutral-800 text-white font-tech uppercase text-[9px] tracking-widest py-3 px-6 rounded-xl transition-colors border border-neutral-800"
                    >
                      Paham & Tutup
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
