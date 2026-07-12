import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NEWS } from '../../constants';
import { Calendar, ChevronRight, BookOpen, X, Clock } from 'lucide-react';
import { NewsItem } from '../../types';

export default function Artikel() {
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  const renderContent = (text: string) => {
    return text.split('\n\n').map((paragraph, index) => {
      // Heading level 3
      if (paragraph.startsWith('### ')) {
        return (
          <h4 key={index} className="text-xl sm:text-2xl font-black text-white mt-10 mb-6 font-tech uppercase tracking-tight flex items-center gap-3">
            <span className="w-1.5 h-6 bg-red-600 rounded-sm block flex-shrink-0" />
            <span className="red-gradient-text">{paragraph.replace('### ', '')}</span>
          </h4>
        );
      }
      
      // List items
      if (paragraph.startsWith('- ') || paragraph.match(/^\d+\.\s/)) {
        const items = paragraph.split('\n');
        return (
          <div key={index} className="my-6 space-y-3.5">
            {items.map((item, i) => {
              const cleanText = item.replace(/^(-\s*|\d+\.\s*)/, '');
              let title = '';
              let desc = '';
              
              if (cleanText.includes('**')) {
                const parts = cleanText.split('**');
                title = parts[1] || '';
                desc = parts[2] ? parts[2].replace(/^:\s*/, '') : '';
              } else {
                desc = cleanText;
              }

              return (
                <div key={i} className="bg-neutral-900/30 hover:bg-neutral-900/50 border border-neutral-900/80 hover:border-neutral-800 p-4 rounded-xl transition-all duration-300 flex items-start gap-4 shadow-sm">
                  <div className="w-6 h-6 rounded-lg bg-red-950/20 border border-red-900/20 text-xs text-red-500 font-tech flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    {title && (
                      <h5 className="text-white font-bold text-sm sm:text-base mb-1 tracking-wide uppercase font-tech">
                        {title}
                      </h5>
                    )}
                    <p className="text-neutral-400 text-sm leading-relaxed font-light">
                      {desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        );
      }
      
      // Standard paragraphs
      const parts = paragraph.split('**');
      return (
        <p key={index} className="text-neutral-300 text-base sm:text-lg leading-relaxed sm:leading-loose mb-6 font-light">
          {parts.map((part, pi) => pi % 2 === 1 ? <strong key={pi} className="text-white font-extrabold">{part}</strong> : part)}
        </p>
      );
    });
  };

  return (
    <section id="artikel" className="py-24 bg-neutral-950 border-t border-neutral-900">
      <div className="container mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-16 gap-6">
          <div className="flex items-center gap-4">
             <div className="w-1.5 h-10 bg-red-600" />
             <div>
               <span className="text-red-500 font-tech tracking-[0.3em] text-[10px] uppercase block mb-1">Edukasi & Wawasan Kirian</span>
               <h2 className="text-3xl sm:text-4xl md:text-5xl font-black italic text-white tracking-tighter uppercase leading-none">
                 ARTIKEL <span className="red-gradient-text">EDUKASI</span>
               </h2>
             </div>
          </div>
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setActiveArticle(item)}
              className="group bg-neutral-900/10 border border-neutral-800 rounded-2xl overflow-hidden hover:border-red-600/40 transition-all duration-300 flex flex-col justify-between shadow-lg cursor-pointer"
            >
              {/* Card visual elements */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  {/* Article category & date */}
                  <div className="flex items-center gap-3 text-[9px] font-tech text-neutral-500 uppercase tracking-widest mb-3">
                    <span className="text-red-500 font-bold">{item.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar size={10} />
                      {item.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white uppercase tracking-tight group-hover:text-red-500 transition-colors duration-300 font-tech leading-snug mb-3">
                    {item.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-neutral-400 text-xs font-light leading-relaxed mb-4 line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>

                <div className="border-t border-neutral-900 pt-4 flex items-center justify-between mt-4">
                  <span className="text-[10px] font-tech text-neutral-500 group-hover:text-red-500 uppercase tracking-widest transition-colors flex items-center gap-1.5">
                    <BookOpen size={11} />
                    <span>Baca Selengkapnya</span>
                  </span>
                  <ChevronRight size={14} className="text-neutral-600 group-hover:translate-x-1.5 group-hover:text-red-500 transition-all duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Article Detail Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-4xl bg-neutral-950 border border-neutral-850 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.95)] z-10 max-h-[90vh] flex flex-col"
            >
              {/* Top Bar / Header */}
              <div className="relative border-b border-neutral-900 p-6 sm:p-8 flex items-center justify-between bg-gradient-to-b from-neutral-900/40 to-neutral-950">
                <div className="space-y-2.5 pr-10">
                  <div className="flex flex-wrap items-center gap-3 text-[10px] sm:text-xs font-tech text-neutral-500 uppercase tracking-wider">
                    <span className="text-red-500 font-black bg-red-950/40 px-2 py-0.5 rounded border border-red-900/30">{activeArticle.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} className="text-neutral-400" />
                      {activeArticle.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-neutral-400">
                      <Clock size={12} className="text-neutral-400" />
                      3 Menit Baca
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight font-tech leading-tight">
                    {activeArticle.title}
                  </h3>
                </div>
                
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-6 right-6 text-neutral-400 hover:text-white bg-neutral-900/80 p-2.5 rounded-xl border border-neutral-800 hover:border-neutral-700 hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto p-6 sm:p-10 space-y-8 flex-1 custom-scrollbar max-w-3xl mx-auto w-full">
                {/* Decorative Banner Intro */}
                <div className="relative bg-gradient-to-r from-red-950/15 to-neutral-900/5 border border-red-950/20 p-6 rounded-2xl shadow-inner">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-red-600 rounded-l-2xl" />
                  <p className="text-sm sm:text-base text-red-300/90 italic font-medium leading-relaxed pl-2">
                    "{activeArticle.excerpt}"
                  </p>
                </div>

                {/* Article Body */}
                <div className="prose prose-invert max-w-none text-neutral-300 font-sans">
                  {activeArticle.content ? renderContent(activeArticle.content) : (
                    <p className="text-neutral-400 italic">Konten artikel sedang disiapkan.</p>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-neutral-900 p-5 sm:p-6 flex flex-col sm:flex-row gap-4 items-center justify-between bg-neutral-900/10">
                <span className="text-[10px] text-neutral-500 font-mono text-center sm:text-left">
                  © {new Date().getFullYear()} PULLEY SETAN RACING DEVELOPMENT • ALL RIGHTS RESERVED
                </span>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold font-tech uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.2)] hover:shadow-[0_0_25px_rgba(220,38,38,0.4)] cursor-pointer"
                >
                  Selesai Membaca
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
