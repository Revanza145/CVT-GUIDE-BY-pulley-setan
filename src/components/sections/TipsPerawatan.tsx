import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Wrench, 
  Flame, 
  Layers, 
  HelpCircle, 
  Clock, 
  AlertTriangle,
  ChevronRight,
  BookOpen
} from 'lucide-react';

interface TipArticle {
  id: string;
  title: string;
  category: string;
  icon: any;
  summary: string;
  details: string[];
  proTip: string;
}

export default function TipsPerawatan() {
  const [activeTab, setActiveTab] = useState<string>('cara-merawat');

  const articles: TipArticle[] = [
    {
      id: 'cara-merawat',
      title: 'Cara Merawat CVT Motor Matic',
      category: 'RITUAL WAJIB',
      icon: Wrench,
      summary: 'Perawatan dasar CVT sangat menentukan efisiensi transfer daya mesin. Ikuti langkah sederhana ini untuk menjaga performa kirian motor matic tetap awet dan optimal.',
      details: [
        'Lakukan pembersihan ruang CVT secara rutin setiap 5.000 KM dari debu halus kampas kopling dan kotoran jalanan.',
        'Lakukan pelumasan ulang (regreasing) secara presisi pada bushing katrol depan dan pin guide sliding secondary belakang menggunakan gemuk grease CVT high-temperature.',
        'Pastikan seal oli kruk as dan seal girboks belakang tidak mengalami kebocoran yang dapat mencemari sabuk V-belt.',
        'Hindari penyemprotan karburator cleaner atau cairan kimia pelarut keras secara berlebih pada karet V-belt.'
      ],
      proTip: 'Gunakan gemuk grease khusus CVT berkode Lithium/Hi-Temp. Menggunakan grease serbaguna murah biasa akan membuatnya meleleh di dalam bak CVT dan memicu slip total.'
    },
    {
      id: 'tanda-roller',
      title: 'Tanda Roller Harus Diganti',
      category: 'INDIKATOR AUS',
      icon: Flame,
      summary: 'Roller berperan sebagai pengatur rasio katrol depan. Ketahui tanda-tanda kerusakan fisik maupun mekanis pada roller sebelum memicu kerusakan yang merembet ke rumah roller.',
      details: [
        'Fisik roller peang atau gepeng: Sudut roller sudah terkikis rata akibat gesekan kasar berlebih.',
        'Suara gemeretak bising dari bagian depan blok transmisi saat motor dalam keadaan stasioner (langsam).',
        'Tarikan awal motor terasa sangat berat (ngeden) atau kecepatan maksimal menurun drastis karena roller gagal terlempar naik.',
        'Bushing rumah roller (slider piece) terasa sangat longgar atau goyang.'
      ],
      proTip: 'Biasakan mengganti roller satu set (6 butir) sekaligus meskipun hanya satu yang terindikasi peang. Ini demi menjaga keseimbangan rotasi gaya sentrifugal kruk as.'
    },
    {
      id: 'tanda-vbelt',
      title: 'Tanda V-Belt Aus & Kritis',
      category: 'RISIKO PUTUS',
      icon: Layers,
      summary: 'V-belt menyalurkan putaran mesin utama. Jika belt putus di tengah perjalanan, motor matic dipastikan mogok dan berisiko merusak kipas serta rumah roller.',
      details: [
        'Terlihat guratan retak-retak halus di sela-sela gigi dalam sabuk saat ditekuk ke arah luar.',
        'Lebar sabuk V-belt menyusut lebih dari 2mm dari batas ketebalan standar motor matic Anda.',
        'Timbul suara decitan karet (ciit-ciit) dari dalam bak transmisi sesaat setelah melibas genangan air atau saat akselerasi spontan.',
        'Putaran mesin menjerit tinggi namun kecepatan motor tidak bertambah (slip belt).'
      ],
      proTip: 'Batas aman maksimal pemakaian V-belt adalah 20.000 KM. Lakukan penggantian preventif walaupun fisik luar terlihat masih utuh guna menghindari risiko putus di jalan raya.'
    },
    {
      id: 'penyebab-getar',
      title: 'Penyebab CVT Bergetar (Gredek)',
      category: 'TROUBLESHOOTING',
      icon: AlertTriangle,
      summary: 'Getaran kasar (gredek) pada setang motor saat melaju awal sangat mengganggu kenyamanan. Cari tahu biang kerok utama getaran CVT dan cara mengatasinya.',
      details: [
        'Penumpukan debu halus kampas ganda di dalam mangkok kopling, membuat kampas kehilangan traksi cengkeraman awal.',
        'Kondisi kampas ganda yang mengkilap licin (glazing) akibat panas berlebih dari gaya berkendara gantung gas.',
        'Tingkat kekenyalan karet dumper penahan sepatu kampas ganda sudah mengeras atau pecah.',
        'Poros as belakang oblak akibat bearing/laker bak CVT aus.'
      ],
      proTip: 'Gunakan mangkok ganda custom custom-milling (kartel) dari Pulley Setan yang dibekali lubang pembuangan debu otomatis agar sisa debu kopling langsung terlempar keluar bak.'
    },
    {
      id: 'kesalahan-pengguna',
      title: 'Kesalahan Umum Pengguna Matic',
      category: 'KEBIASAAN BURUK',
      icon: HelpCircle,
      summary: 'Beberapa kebiasaan buruk pengendara matic tanpa disadari memicu keausan ekstrem komponen CVT dalam waktu singkat. Hentikan kebiasaan ini sekarang juga!',
      details: [
        'Menahan setengah gas (gantung gas) saat motor berhenti di jalanan menanjak daripada menggunakan rem belakang.',
        'Memutar tuas gas secara kasar (hentak penuh) secara berulang-ulang sejak motor dalam keadaan berhenti total.',
        'Terlambat mengganti oli mesin atau oli girboks gardan belakang, memicu kebocoran sil oli mencemari sabuk.',
        'Modifikasi berat roller dengan gram terlampau enteng secara ekstrem untuk harian tanpa menyesuaikan per CVT.'
      ],
      proTip: 'Saat berhenti di tanjakan curam, selalu tarik tuas rem roda belakang penuh dan biarkan mesin stasioner dingin. Jangan gunakan putaran gas sebagai penahan posisi motor.'
    },
    {
      id: 'jadwal-servis',
      title: 'Jadwal Servis Berkala CVT',
      category: 'PANDUAN WAKTU',
      icon: Clock,
      summary: 'Gunakan jadwal panduan servis berkala terstruktur ini sebagai acuan merawat kirian motor matic kesayangan agar selalu responsif dan berumur panjang.',
      details: [
        'Setiap 5.000 KM: Buka blok CVT, lakukan pembersihan total debu katrol, cek roller, dan lakukan regreasing gemuk.',
        'Setiap 10.000 KM: Periksa kelenturan karet V-belt, kebulatan roller, kelonggaran slider plastik, dan ketebalan kampas ganda.',
        'Setiap 15.000 KM: Lakukan pengamplasan halus tapak kampas ganda, periksa kekenyalan pegas per CVT dan per sentrifugal.',
        'Setiap 20.000 KM: Wajib mengganti sabuk V-belt set baru, ganti roller set baru, serta cek kondisi fisik kelurusan as pulley.'
      ],
      proTip: 'Catat jarak tempuh odometer motor Anda setelah melakukan servis CVT demi mempermudah tracking jadwal perawatan berkala selanjutnya.'
    }
  ];

  const activeArticle = articles.find(a => a.id === activeTab) || articles[0];

  return (
    <section id="tips-perawatan" className="relative py-24 sm:py-32 bg-neutral-950 border-t border-neutral-900 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-red-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-red-500 font-tech tracking-[0.4em] text-[10px] uppercase mb-4 block">
            Edukasi Perawatan Mandiri
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            TIPS <span className="red-gradient-text italic font-tech">PERAWATAN CVT</span>
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mt-4" />
          <p className="mt-6 text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Panduan lengkap seputar tanda kerusakan komponen, solusi getaran gredek, kebiasaan berkendara yang salah, serta jadwal pemeliharaan rutin transmisi matic Anda.
          </p>
        </div>

        {/* Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Article Tabs list */}
          <div className="lg:col-span-4 space-y-2">
            <span className="text-[9px] text-neutral-500 font-tech uppercase tracking-[0.2em] block mb-3 pl-2">Topik Edukasi Perawatan</span>
            
            <div className="space-y-2">
              {articles.map((item) => {
                const isSelected = activeTab === item.id;
                const IconComp = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/10'
                        : 'bg-neutral-900/40 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-750'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/20 text-white' : 'bg-neutral-950 text-red-500'}`}>
                        <IconComp size={16} />
                      </div>
                      <div>
                        <span className={`text-[8px] font-tech font-bold uppercase tracking-widest block mb-0.5 ${isSelected ? 'text-white/80' : 'text-neutral-500'}`}>
                          {item.category}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-tight leading-none block">
                          {item.title}
                        </span>
                      </div>
                    </div>
                    <ChevronRight size={14} className={isSelected ? 'text-white' : 'text-neutral-600'} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Article Reader Card */}
          <div className="lg:col-span-8 bg-neutral-900/20 border border-neutral-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md min-h-[480px] flex flex-col justify-between shadow-2xl relative">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <BookOpen size={120} className="text-white" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeArticle.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Header reader */}
                <div className="border-b border-neutral-900 pb-5">
                  <span className="text-red-500 font-tech font-bold tracking-widest text-[9px] uppercase px-2 py-0.5 bg-red-950/50 border border-red-900/30 rounded w-fit mb-2.5 block">
                    {activeArticle.category}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-black uppercase text-white font-tech tracking-tight leading-snug">
                    {activeArticle.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-light mt-3 leading-relaxed">
                    {activeArticle.summary}
                  </p>
                </div>

                {/* Details Points */}
                <div className="space-y-3.5">
                  <span className="text-[9px] text-neutral-500 font-tech uppercase tracking-widest block">Panduan Langkah & Penjelasan:</span>
                  
                  <div className="grid grid-cols-1 gap-2.5">
                    {activeArticle.details.map((detail, idx) => (
                      <div key={idx} className="flex gap-3 items-start p-3 bg-neutral-950/60 border border-neutral-900 rounded-xl">
                        <div className="w-5 h-5 rounded-full bg-red-950/60 border border-red-600/30 text-[10px] font-mono font-bold text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <p className="text-xs text-neutral-300 font-light leading-relaxed">
                          {detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pro Tip Box */}
                <div className="bg-red-950/10 border border-red-900/30 p-4.5 rounded-xl flex gap-3 items-start">
                  <ShieldCheck className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9px] font-tech text-white uppercase tracking-wider font-bold block mb-1">PRO-TIP MEKANIK:</span>
                    <p className="text-[11px] text-neutral-300 font-light leading-relaxed">
                      {activeArticle.proTip}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            <div className="pt-6 border-t border-neutral-900 mt-8 flex justify-between items-center text-[10px]">
              <span className="text-neutral-500 uppercase font-tech tracking-wider">Sumber Edukasi: CVT Guide by Pulley Setan</span>
              <a
                href="#rekomendasi-setup"
                className="text-red-500 hover:text-white transition-colors font-bold font-tech uppercase tracking-wider flex items-center gap-1.5"
              >
                <span>Konsultasikan Setup Anda</span>
                <ChevronRight size={12} />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
