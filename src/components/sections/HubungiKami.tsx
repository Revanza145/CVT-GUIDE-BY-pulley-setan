import { motion } from 'motion/react';
import { MessageSquare, MapPin, Clock, Calendar, ShieldAlert, PhoneCall } from 'lucide-react';

export default function HubungiKami() {
  const opHours = [
    { day: 'Senin — Kamis', time: '09:00 — 17:00 WIB' },
    { day: 'Jumat', time: '13:00 — 17:00 WIB' },
    { day: 'Sabtu', time: '09:00 — 15:00 WIB' },
    { day: 'Minggu / Hari Besar', time: 'Tutup (Konsultasi Chat Slow-Response)' }
  ];

  return (
    <section id="hubungi-kami" className="relative py-24 sm:py-32 bg-neutral-950 border-t border-neutral-900 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.015)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-red-500 font-tech tracking-[0.4em] text-[10px] uppercase mb-4 block">
            Konsultasi & Kunjungan Workshop
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            HUBUNGI <span className="red-gradient-text italic font-tech">TIM KAMI</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mt-4" />
          <p className="mt-6 text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Punya keluhan motor matic gredek, slip, atau ingin berdiskusi mengenai setup roller & per CVT? Hubungi mekanik kami melalui WhatsApp atau kunjungi langsung workshop kami.
          </p>
        </div>

        {/* 2 Columns Layout: Contact info + Location Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Left Column: Contact Channels & Operational Hours */}
          <div className="lg:col-span-6 space-y-8 text-xs">
            
            {/* Primary WA Callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-red-950/10 border border-red-600/30 p-6 sm:p-8 rounded-2xl space-y-6"
            >
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-red-600/20 text-red-500 border border-red-500/30 rounded-xl shrink-0">
                  <MessageSquare size={22} className="animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] font-tech text-red-500 uppercase tracking-widest font-bold block mb-1">KONSULTASI GRATIS VIA CHAT</span>
                  <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-tight font-tech">Tim Mekanik Pulley Setan</h3>
                  <p className="text-neutral-300 font-light leading-relaxed mt-2">
                    Dapatkan rekomendasi racikan kirian yang dihitung presisi berdasarkan berat badan pengendara, rute harian, dan tipe motor matic Anda tanpa dipungut biaya apapun.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/6287777920321?text=Halo%20tim%20Mekanik%20Pulley%20Setan%2C%20saya%20ingin%20berkonsultasi%20mengenai%20keluhan%20CVT%20motor%20matic%20saya%20dan%20meminta%20rekomendasi%20setup."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-red-600 hover:bg-white text-white hover:text-black font-tech uppercase text-xs tracking-widest py-4 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(220,38,38,0.2)] hover:scale-[1.01] text-center flex items-center justify-center gap-2 font-bold cursor-pointer"
                >
                  <PhoneCall size={14} />
                  <span>KIRIM CHAT WHATSAPP SEKARANG</span>
                </a>
              </div>
            </motion.div>

            {/* Operational Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-neutral-900/20 border border-neutral-850 p-6 sm:p-8 rounded-2xl"
            >
              <div className="flex gap-3 items-center mb-5 pb-3 border-b border-neutral-900">
                <Clock className="w-5 h-5 text-red-500" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-tech">Jadwal Operasional</h4>
              </div>

              <div className="space-y-3 font-sans">
                {opHours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5 border-b border-neutral-900 last:border-b-0">
                    <span className="text-neutral-400 font-light">{h.day}</span>
                    <span className="text-white font-bold font-mono text-[11px] bg-neutral-950 px-3 py-1 rounded border border-neutral-800">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Column: Physical Workshop Address & Procedure */}
          <div className="lg:col-span-6 space-y-8 text-xs">
            
            {/* Address Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-neutral-900/20 border border-neutral-850 p-6 sm:p-8 rounded-2xl"
            >
              <div className="flex gap-3 items-center mb-5 pb-3 border-b border-neutral-900">
                <MapPin className="w-5 h-5 text-red-500 animate-bounce" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-tech">Alamat Workshop Utama</h4>
              </div>

              <p className="text-neutral-300 text-xs sm:text-sm font-light leading-relaxed mb-6">
                <strong>Workshop Pulley Setan Custom</strong><br />
                Jl. Raya Otomotif No. 104, Blok Kirian Barat, Tangerang Selatan, Banten, Indonesia (Samping ruko ban luar motor).
              </p>

              {/* Booking Warning */}
              <div className="flex gap-3 p-4 bg-neutral-950/60 border border-neutral-900 rounded-xl">
                <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-red-500 font-tech font-bold uppercase tracking-wider block text-[9px] mb-1">PROSEDUR KEDATANGAN:</span>
                  <p className="text-neutral-400 font-light leading-relaxed">
                    Demi menghindari antrean panjang pembubutan pulley di workshop, kami sangat menyarankan Anda melakukan konfirmasi slot kedatangan melalui WhatsApp terlebih dahulu sebelum berkunjung.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Custom Designed Maps/Location Card instead of standard heavy map frame */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-neutral-900/30 opacity-50 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-red-600/5 blur-xl rounded-full" />
              
              <div className="relative text-center py-6">
                <div className="w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-red-500 mx-auto mb-4">
                  <MapPin size={20} />
                </div>
                <h5 className="text-white font-bold font-tech uppercase tracking-widest text-[11px] mb-1">Google Maps Location</h5>
                <p className="text-neutral-500 text-[10px] max-w-xs mx-auto leading-relaxed mb-4">
                  Rute navigasi GPS presisi langsung mengarah ke depan pintu workshop Pulley Setan.
                </p>
                
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex py-2 px-5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-red-600/30 text-neutral-400 hover:text-red-500 transition-all font-tech uppercase text-[9px] tracking-widest rounded-lg"
                >
                  Buka Di Google Maps
                </a>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
