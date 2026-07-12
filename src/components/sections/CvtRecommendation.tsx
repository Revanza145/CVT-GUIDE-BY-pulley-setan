import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, 
  Gauge, 
  User, 
  Bike, 
  Settings2, 
  Flame, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck,
  Clock,
  HelpCircle,
  MessageSquare
} from 'lucide-react';

// Import local product images for previewing components in recommended list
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

type BrandType = 'Honda' | 'Yamaha' | 'Suzuki' | 'Piaggio' | 'Vespa';

const brands: BrandType[] = ['Honda', 'Yamaha', 'Suzuki', 'Piaggio', 'Vespa'];

const motorModels: Record<BrandType, string[]> = {
  Honda: [
    'Beat FI / Deluxe / Street (110cc)',
    'Scoopy / Genio (110cc)',
    'Vario 110',
    'Vario 125',
    'Vario 150',
    'Vario 160',
    'PCX 150',
    'PCX 160',
    'ADV 150',
    'ADV 160',
    'Stylo 160'
  ],
  Yamaha: [
    'Mio Sporty / Soul (115cc)',
    'Mio M3 / Gear 125 / Freego',
    'NMAX 155 (All Series)',
    'Aerox 155 (All Series)',
    'Lexi 125 / LX 155',
    'XMAX 250'
  ],
  Suzuki: [
    'Nex II / Address (110cc)',
    'Burgman Street 125 EX'
  ],
  Piaggio: [
    'Liberty 125',
    'Medley 150'
  ],
  Vespa: [
    'Vespa Sprint 150 i-Get',
    'Vespa Primavera 150 i-Get',
    'Vespa LX 125 / S 125 i-Get',
    'Vespa GTS 150 Super',
    'Vespa GTS 300 Super Tech'
  ]
};

type KarakterType = 'daily series' | 'stop n go' | 'Top Speed' | 'Touring Series' | 'torque series';

const karakterList: { value: KarakterType; label: string; desc: string; icon: string }[] = [
  { value: 'daily series', label: 'daily series', desc: 'Nyaman, irit, bertenaga', icon: '🍃' },
  { value: 'stop n go', label: 'stop n go', desc: 'Cocok untuk akselerasi, macet-macetan, irit', icon: '🔥' },
  { value: 'Top Speed', label: 'Top Speed', desc: 'Nafas atas sangat panjang di trek lurus panjang', icon: '🚀' },
  { value: 'Touring Series', label: 'Touring Series', desc: 'Kuat menanjak tanjakan curam, suhu CVT stabil rute jauh', icon: '🏔️' },
  { value: 'torque series', label: 'torque series', desc: 'Cocok untuk berboncengan, akselerasi ringan', icon: '👥' }
];

export default function CvtRecommendation() {
  const [selectedBrand, setSelectedBrand] = useState<BrandType>('Honda');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [selectedKarakter, setSelectedKarakter] = useState<KarakterType>('stop n go');
  const [riderWeight, setRiderWeight] = useState<number>(70);
  const [ridingMode, setRidingMode] = useState<'sendiri' | 'berboncengan'>('sendiri');
  const [rollerWeight, setRollerWeight] = useState<number>(11);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [recommendation, setRecommendation] = useState<any>(null);

  // Auto select model when brand changes
  useEffect(() => {
    if (motorModels[selectedBrand]) {
      const defaultModel = motorModels[selectedBrand][0];
      setSelectedModel(defaultModel);
    }
  }, [selectedBrand]);

  // Update baseline roller weight when model changes
  useEffect(() => {
    if (selectedModel) {
      const isMaxi = selectedModel.includes('XMAX') || selectedModel.includes('GTS 300');
      const isMedium = selectedModel.includes('150') || selectedModel.includes('155') || selectedModel.includes('160') || selectedModel.includes('Sprint') || defaultModelIncludesSomeVespa(selectedModel);
      setRollerWeight(isMaxi ? 18 : isMedium ? 13 : 11);
    }
  }, [selectedModel]);

  function defaultModelIncludesSomeVespa(modelName: string) {
    return modelName.includes('Primavera');
  }

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);
    
    setTimeout(() => {
      // Determine engineering results depending on selections
      let baseDegree = '13.6°';
      let cvtSpring = '1200 RPM';
      let sentriSpring = '1000 RPM';
      let vbeltType = 'Kevlar Double-Cogged';
      let mangkokType = 'Custom Cartel Relief';
      let kampasType = 'Carbon Kevlar Tapak Panjang';
      
      let setupKarakterPoints: string[] = [];
      let tipsPenggunaan = '';
      let catatanPerawatan = '';

      // Determine weight adjustment for roller and springs
      let weightAdjustment = 0;
      let weightNote = '';
      if (riderWeight < 55) {
        weightAdjustment = -1;
        weightNote = 'Rider ringan (<55kg): Bobot ringan membantu akselerasi alami, roller diringankan -1g untuk tarikan responsif.';
      } else if (riderWeight >= 55 && riderWeight <= 75) {
        weightAdjustment = -1;
        weightNote = 'Rider standar (55-75kg): Beban ideal murni, roller diringankan -1g untuk akselerasi optimal.';
      } else if (riderWeight > 75 && riderWeight <= 90) {
        weightAdjustment = -2;
        weightNote = 'Rider berat (75-90kg): Roller diringankan -2g agar akselerasi bawah tetap responsif memikul beban.';
      } else {
        weightAdjustment = -3;
        weightNote = 'Rider sangat berat (>90kg): Roller diringankan -3g & disarankan tekanan pegas kopling lebih keras untuk mencegah slip.';
      }

      // If riding mode is berboncengan, we need additional weight reduction
      if (ridingMode === 'berboncengan') {
        weightAdjustment -= 1.0;
        weightNote += ' (Penyesuaian berboncengan: roller diringankan tambahan -1g)';
      }

      // Determine character adjustments and specs
      let karakterAdjustment = 0;
      switch (selectedKarakter) {
        case 'daily series':
          baseDegree = '13.8°';
          cvtSpring = (riderWeight > 85 || ridingMode === 'berboncengan') ? '1500 RPM' : '1000 RPM';
          sentriSpring = (riderWeight > 85 || ridingMode === 'berboncengan') ? '1200 RPM' : '1000 RPM';
          karakterAdjustment = -1.0;
          setupKarakterPoints = [
            'Penyaluran tenaga sangat mulus tanpa hentakan mengejutkan',
            'Putaran mesin stasioner rendah untuk menghemat bensin hingga 15%',
            'Meredam getaran getar saat merayap di kemacetan padat',
            'Nafas motor stabil dari bawah hingga menengah'
          ];
          tipsPenggunaan = `Gunakan oli mesin SAE 10W-30 berkualitas tinggi secara berkala. ${weightNote}`;
          catatanPerawatan = 'Lakukan pembersihan debu CVT ringan setiap 5.000 KM dan ganti gemuk grease katrol primary secara teratur untuk menjaga kelancaran gulir roller.';
          break;

        case 'stop n go':
          baseDegree = '13.5°';
          cvtSpring = '1500 RPM';
          sentriSpring = '1200 RPM';
          karakterAdjustment = -2.0;
          setupKarakterPoints = [
            'Akselerasi awal melesat spontan sejak bukaan gas terkecil (jambak)',
            'Memangkas jeda (delay CVT) katrol depan secara total',
            'Sangat agresif dan responsif untuk bermanuver selap-selip di jalan perkotaan',
            'Gaya dorong menanjak responsif di lintasan pendek'
          ];
          tipsPenggunaan = `Cocok untuk karakter berkendara dinamis. Manfaatkan bukaan gas linear untuk memaksimalkan gaya gigit kampas ganda. ${weightNote}`;
          catatanPerawatan = 'Periksa ketebalan kampas ganda dan kebersihan dinding mangkok kartel setiap 5.000 KM karena gaya gigit kampas yang tinggi memproduksi debu gesek lebih aktif.';
          break;

        case 'Top Speed':
          baseDegree = '13.8°';
          cvtSpring = (riderWeight > 85 || ridingMode === 'berboncengan') ? '1500 RPM' : '1200 RPM';
          sentriSpring = '1000 RPM';
          karakterAdjustment = 0.0;
          setupKarakterPoints = [
            'Mendorong rasio V-belt menyentuh diameter terluar katrol depan',
            'Nafas mesin putaran menengah hingga puncak terasa sangat panjang',
            'Meraih kecepatan puncak (Top Speed) lebih tinggi dibanding bawaan pabrik',
            'Mesin tidak mudah menjerit berlebih di kecepatan tinggi'
          ];
          tipsPenggunaan = `Ideal untuk jalur komuter antar-kota atau trek lurus panjang. Biarkan motor melaju mengumpulkan momentum kecepatan secara bertahap. ${weightNote}`;
          catatanPerawatan = 'Pastikan sabuk V-belt dalam kondisi lentur tanpa retak karena sabuk akan sering diregangkan hingga batas maksimal diameter pulley depan.';
          break;

        case 'Touring Series':
          baseDegree = '13.6°';
          cvtSpring = '1500 RPM';
          sentriSpring = '1200 RPM';
          karakterAdjustment = -1.5;
          setupKarakterPoints = [
            'Sirkulasi pelepasan suhu bak CVT terjaga prima walau disiksa non-stop',
            'Torsi menanjak yang kokoh di kemiringan medan rute pegunungan',
            'Bahan material roller & V-belt diperkuat untuk perjalanan lintas kota',
            'Daya tahan optimal tanpa penurunan performa akibat panas ekstrem'
          ];
          tipsPenggunaan = `Gunakan grease CVT berkode high-temperature (minimal tahan hingga 400°C) di dalam sliding sheave belakang agar katrol tidak mengunci. ${weightNote}`;
          catatanPerawatan = 'Sebelum memulai perjalanan jarak jauh (touring), pastikan roller tidak peang dan oleskan grease baru pada pin guide pulley secondary belakang.';
          break;

        case 'torque series':
        default:
          baseDegree = '13.6°';
          cvtSpring = '1500 RPM';
          sentriSpring = '1500 RPM';
          karakterAdjustment = -2.5;
          setupKarakterPoints = [
            'Menghilangkan gejala motor loyo saat membonceng beban berat',
            'Traksi gigit kampas ganda instan untuk mencegah selip kopling',
            'Dorongan torsi bawah padat merayap tanpa getaran gredek',
            'Regangan katrol belakang sangat responsif meredam beban hambatan'
          ];
          tipsPenggunaan = `Hindari kebiasaan menahan gas setengah katup di tanjakan terjal saat membawa beban berat. Lebih baik rem penuh lalu putar gas spontan guna menghindari kopling terbakar. ${weightNote}`;
          catatanPerawatan = 'Periksa kondisi karet peredam damper kampas ganda (dumper karet) agar sepatu kopling mengembang presisi seimbang.';
          break;
      }

      // Calculate finalized roller weight based on baseline motor weight + weight adjustments + character adjustments
      let calculatedRoller = rollerWeight + weightAdjustment + karakterAdjustment;
      calculatedRoller = Math.max(7, Math.min(22, Math.round(calculatedRoller)));

      setRecommendation({
        brand: selectedBrand,
        model: selectedModel,
        karakter: selectedKarakter,
        riderWeight,
        ridingMode,
        rollerWeight: calculatedRoller,
        degree: baseDegree,
        cvtSpring,
        sentriSpring,
        vbeltType,
        mangkokType,
        kampasType,
        points: setupKarakterPoints,
        tips: tipsPenggunaan,
        catatan: catatanPerawatan
      });

      setIsCalculating(false);
      setShowResult(true);
      
      // Smooth scroll to result
      setTimeout(() => {
        const resElement = document.getElementById('calc-result-box');
        if (resElement) {
          resElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    }, 1200);
  };

  const getWaMessage = () => {
    if (!recommendation) return '';
    const text = `Halo tim Pulley Setan, saya ingin berkonsultasi mengenai setup CVT edukasi dari website:
    
*DATA MOTOR & RIDER*
- Motor: ${recommendation.brand} - ${recommendation.model}
- Fokus Setup: ${recommendation.karakter}
- Berat Badan Rider: ${recommendation.riderWeight} kg
- Mode Penggunaan: ${recommendation.ridingMode === 'sendiri' ? 'Sendiri 👤' : 'Berboncengan 👥'}
 
*SPESIFIKASI SETUP TUNE-UP*
- Sudut Derajat Pulley: ${recommendation.degree}
- Ukuran Roller: roller ${recommendation.rollerWeight} gr
- Kekerasan Per CVT: per cvt ${recommendation.cvtSpring.toLowerCase()}
- Kekerasan Per Sentri: per sentri ${recommendation.sentriSpring.toLowerCase()}
- Mangkok Kopling: ${recommendation.mangkokType}
- Kampas Kopling: ${recommendation.kampasType}

Saya tertarik dengan konsep setup ini. Mohon informasikan detail racikan ini untuk motor saya. Terima kasih!`;
    return `https://wa.me/6287777920321?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="rekomendasi-setup" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden border-t border-neutral-900">
      {/* Background glow lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.04)_0%,transparent_75%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-950/40 border border-red-500/20 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span className="text-[10px] tracking-[0.2em] font-tech text-red-500 uppercase font-bold">Interactive Configurator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-sans">
            REKOMENDASI <span className="red-gradient-text italic font-tech font-bold">SETUP CVT</span>
          </h2>
          <p className="mt-4 text-gray-400 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Dapatkan racikan derajat pulley custom, berat roller ideal, dan tingkat kekerasan pegas CVT secara presisi yang dihitung khusus sesuai tipe motor & gaya berkendara Anda.
          </p>
        </div>

        {/* Form and Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Input Panel */}
          <div className="lg:col-span-5 bg-neutral-950/40 border border-neutral-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-900">
              <div className="p-2 bg-red-950/60 border border-red-600/30 rounded-lg text-red-500">
                <Settings2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-tech tracking-wide uppercase">KONFIGURASI SETUP</h3>
                <p className="text-[10px] text-gray-500">Sesuaikan parameter fisik motor Anda</p>
              </div>
            </div>

            <form onSubmit={handleCalculate} className="space-y-6">
              
              {/* Brand Selector */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 font-tech uppercase tracking-wide">
                  <Bike className="w-3.5 h-3.5 text-red-500" />
                  1. Merk Motor
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {brands.map((brand) => (
                    <button
                      type="button"
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`py-2 rounded-lg text-[10px] font-sans font-bold uppercase border text-center transition-all cursor-pointer tracking-wider ${
                        selectedBrand === brand
                          ? 'bg-red-600 border-red-600 text-white shadow-lg'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Model Dropdown */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 font-tech uppercase tracking-wide">
                  <Wrench className="w-3.5 h-3.5 text-red-500" />
                  2. Tipe Motor Matic
                </label>
                <div className="relative">
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 text-white rounded-xl px-4 py-3.5 text-xs appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-red-600 transition-colors"
                  >
                    {motorModels[selectedBrand]?.map((model) => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-500 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Karakter Penggunaan */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 font-tech uppercase tracking-wide">
                  <Flame className="w-3.5 h-3.5 text-red-500" />
                  3. Karakter Penggunaan
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {karakterList.map((k) => {
                    const isSelected = selectedKarakter === k.value;
                    return (
                      <button
                        type="button"
                        key={k.value}
                        onClick={() => setSelectedKarakter(k.value)}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-red-950/20 border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.15)]'
                            : 'bg-neutral-900/40 border-neutral-800/80 hover:bg-neutral-900 hover:border-neutral-700'
                        }`}
                      >
                        <span className="text-md select-none mt-0.5">{k.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className={`text-[10px] font-bold tracking-wide uppercase font-tech ${isSelected ? 'text-red-500' : 'text-gray-200'}`}>
                              {k.label}
                            </span>
                          </div>
                          <p className="text-[9px] text-gray-400 mt-0.5 leading-relaxed font-light">
                            {k.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Rider Weight Input Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 font-tech uppercase tracking-wide">
                    <User className="w-3.5 h-3.5 text-red-500" />
                    4. Berat Badan Rider
                  </label>
                  <span className="text-xs font-black font-tech text-red-500 bg-red-950/60 px-3 py-1 rounded border border-red-900/40 font-mono">
                    {riderWeight} <span className="text-[9px] font-normal text-gray-400">kg</span>
                  </span>
                </div>
                <div className="relative pt-1">
                  <input
                    type="range"
                    min="40"
                    max="140"
                    value={riderWeight}
                    onChange={(e) => setRiderWeight(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-red-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
                    <span>40 kg (Light)</span>
                    <span>70 kg (Average)</span>
                    <span>140 kg (Heavy)</span>
                  </div>
                </div>
              </div>

              {/* Riding Mode Toggle (Sendiri / Berboncengan) */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 font-tech uppercase tracking-wide">
                  <Gauge className="w-3.5 h-3.5 text-red-500" />
                  5. Mode Penggunaan (Sendiri / Berboncengan)
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setRidingMode('sendiri')}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-xs font-bold font-tech uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      ridingMode === 'sendiri'
                        ? 'bg-red-600/15 border-red-600 text-red-500 shadow-[0_0_15px_rgba(220,38,38,0.15)]'
                        : 'bg-neutral-900/40 border-neutral-800 text-gray-400 hover:border-neutral-700'
                    }`}
                  >
                    <span className="text-lg">👤</span>
                    <span>Sendiri</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRidingMode('berboncengan')}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-xs font-bold font-tech uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      ridingMode === 'berboncengan'
                        ? 'bg-red-600/15 border-red-600 text-red-500 shadow-[0_0_15px_rgba(220,38,38,0.15)]'
                        : 'bg-neutral-900/40 border-neutral-800 text-gray-400 hover:border-neutral-700'
                    }`}
                  >
                    <span className="text-lg">👥</span>
                    <span>Berboncengan</span>
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isCalculating}
                className="w-full relative overflow-hidden group bg-red-600 hover:bg-white text-white hover:text-neutral-950 py-4 rounded-xl font-tech uppercase text-xs tracking-widest transition-all duration-300 shadow-[0_4px_20px_rgba(220,38,38,0.3)] flex items-center justify-center gap-2 cursor-pointer"
              >
                {isCalculating ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Menganalisis...</span>
                  </>
                ) : (
                  <>
                    <span>HITUNG SETUP TERBAIK</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Right: Recommendation Result Output */}
          <div className="lg:col-span-7 h-full flex flex-col justify-stretch">
            <AnimatePresence mode="wait">
              {!showResult && !isCalculating && (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-neutral-950/20 border border-neutral-900 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center h-[580px] group hover:border-red-600/20 transition-colors"
                >
                  <div className="w-16 h-16 rounded-full bg-neutral-900 flex items-center justify-center border border-neutral-800 text-neutral-500 group-hover:text-red-500 group-hover:border-red-600/30 transition-all duration-500 mb-6 relative">
                    <div className="absolute inset-0 rounded-full border border-red-600/10 animate-ping" />
                    <Gauge className="w-8 h-8" />
                  </div>
                  <h4 className="text-sm font-tech font-bold text-neutral-400 uppercase tracking-widest">Dashboard Rekomendasi Setup</h4>
                  <p className="text-xs text-neutral-500 max-w-sm mt-3 font-light leading-relaxed">
                    Tentukan tipe motor matic Anda, berat roller, serta rute penggunaan di panel kiri, lalu klik tombol hitung untuk menghasilkan kalkulasi racikan setup paling ideal.
                  </p>
                </motion.div>
              )}

              {isCalculating && (
                <motion.div
                  key="calculating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-neutral-950/40 border border-red-600/20 rounded-2xl p-10 flex flex-col items-center justify-center text-center h-[580px]"
                >
                  <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-red-600/20 animate-spin" style={{ animationDuration: '4s' }} />
                    <div className="absolute inset-3 rounded-full border border-dashed border-red-600/40 animate-spin" style={{ animationDuration: '2s' }} />
                    <div className="absolute inset-6 bg-red-950/30 rounded-full flex items-center justify-center border border-red-600/30">
                      <Sparkles className="w-6 h-6 text-red-500 animate-pulse" />
                    </div>
                  </div>
                  
                  <h4 className="text-sm font-tech font-bold text-red-500 uppercase tracking-widest animate-pulse">Menghitung Rasio Katrol...</h4>
                  <p className="text-[11px] text-neutral-400 max-w-sm mt-4 font-mono leading-relaxed">
                    Memproses sudut kemiringan primary sheave, tegangan elastis per sentrifugal, dan inersia luncur {rollerWeight} gram roller...
                  </p>
                </motion.div>
              )}

              {showResult && !isCalculating && recommendation && (
                <motion.div
                  key="result"
                  id="calc-result-box"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-neutral-950/60 border border-red-600/20 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
                >
                  {/* Results Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 border-b border-neutral-900 mb-6">
                    <div>
                      <span className="text-[9px] font-tech text-red-500 uppercase tracking-wider bg-red-950/50 border border-red-900/30 px-2 py-0.5 rounded">
                        Hasil Perhitungan Setup
                      </span>
                      <h4 className="text-lg sm:text-xl font-black font-tech text-white uppercase tracking-tight mt-1.5">
                        {recommendation.brand} {recommendation.model}
                      </h4>
                    </div>
                    <div className="bg-red-600/10 border border-red-600/30 px-3.5 py-1.5 rounded-lg text-left sm:text-right">
                      <span className="text-[9px] text-gray-500 font-tech uppercase block">Setup Model</span>
                      <span className="text-xs font-extrabold text-white font-tech uppercase tracking-wider">
                        {recommendation.karakter}
                      </span>
                    </div>
                  </div>

                  {/* Character Points */}
                  <div className="bg-neutral-900/20 border border-neutral-850 p-4.5 rounded-xl mb-6">
                    <span className="text-[10px] text-red-500 font-tech uppercase tracking-widest font-bold block mb-2">Karakter Hasil Setup:</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-300 font-light">
                      {recommendation.points.map((point: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Component Specifications Outputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {/* Primary Pulley */}
                    <div className="bg-neutral-900/40 border border-neutral-850 p-3.5 rounded-xl flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] text-neutral-500 font-tech uppercase block tracking-wider mb-1">Sudut Pulley</span>
                        <span className="text-xs font-bold text-white block">{recommendation.degree}</span>
                      </div>
                      <p className="text-[9px] text-neutral-400 font-light leading-snug mt-2">
                        Presisi bubut sudut katrol penyesuai rasio belt.
                      </p>
                    </div>

                    {/* Roller weight */}
                    <div className="bg-neutral-900/40 border border-neutral-850 p-3.5 rounded-xl flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] text-neutral-500 font-tech uppercase block tracking-wider mb-1">Berat Roller</span>
                        <span className="text-xs font-bold text-white block">roller {recommendation.rollerWeight} gr</span>
                      </div>
                      <p className="text-[9px] text-neutral-400 font-light leading-snug mt-2">
                        Gaya sentrifugal luncur roller {recommendation.rollerWeight} gr.
                      </p>
                    </div>

                    {/* CVT Spring */}
                    <div className="bg-neutral-900/40 border border-neutral-850 p-3.5 rounded-xl flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] text-neutral-500 font-tech uppercase block tracking-wider mb-1">Per CVT (Belakang)</span>
                        <span className="text-xs font-bold text-white block">per cvt {recommendation.cvtSpring.toLowerCase()}</span>
                      </div>
                      <p className="text-[9px] text-neutral-400 font-light leading-snug mt-2">
                        Tekanan balik jepitan pegas secondary sliding sheave.
                      </p>
                    </div>

                    {/* Per Sentri */}
                    <div className="bg-neutral-900/40 border border-neutral-850 p-3.5 rounded-xl flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] text-neutral-500 font-tech uppercase block tracking-wider mb-1">Per Sentri</span>
                        <span className="text-xs font-bold text-white block">per sentri {recommendation.sentriSpring.toLowerCase()}</span>
                      </div>
                      <p className="text-[9px] text-neutral-400 font-light leading-snug mt-2">
                        Mengatur RPM gigit kampas ganda ke mangkok.
                      </p>
                    </div>

                    {/* Mangkok */}
                    <div className="bg-neutral-900/40 border border-neutral-850 p-3.5 rounded-xl flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] text-neutral-500 font-tech uppercase block tracking-wider mb-1">Mangkok Ganda</span>
                        <span className="text-xs font-bold text-white block">{recommendation.mangkokType}</span>
                      </div>
                      <p className="text-[9px] text-neutral-400 font-light leading-snug mt-2">
                        Alur gurat kartel pembuang debu otomatis anti-gredek.
                      </p>
                    </div>

                    {/* Kampas */}
                    <div className="bg-neutral-900/40 border border-neutral-850 p-3.5 rounded-xl flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] text-neutral-500 font-tech uppercase block tracking-wider mb-1">Kampas Kopling</span>
                        <span className="text-xs font-bold text-white block">{recommendation.kampasType}</span>
                      </div>
                      <p className="text-[9px] text-neutral-400 font-light leading-snug mt-2">
                        Material tapak karbon berdaya gigit tinggi.
                      </p>
                    </div>
                  </div>

                  {/* Tips and Maintenance Warnings */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-neutral-900 pt-5 text-[11px] leading-relaxed">
                    <div className="space-y-1">
                      <span className="text-red-500 font-tech font-bold uppercase tracking-wider block text-[9px]">Tips Penggunaan Setup:</span>
                      <p className="text-neutral-400 font-light">{recommendation.tips}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-red-500 font-tech font-bold uppercase tracking-wider block text-[9px]">Catatan Perawatan Berkala:</span>
                      <p className="text-neutral-400 font-light">{recommendation.catatan}</p>
                    </div>
                  </div>

                  {/* CTA Consultation via WA */}
                  <div className="mt-8 pt-5 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-red-500 shrink-0" />
                      <div className="text-left text-[11px]">
                        <span className="text-white font-bold block">Uji Telemetri Selesai</span>
                        <span className="text-neutral-500">Hasil di atas dapat dikonsultasikan langsung ke tim mekanik Pulley Setan.</span>
                      </div>
                    </div>
                    
                    <a
                      href={getWaMessage()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-white text-white hover:text-black font-tech uppercase text-xs tracking-widest py-3.5 px-6 rounded-xl transition-all duration-300 w-full sm:w-auto shadow-[0_4px_15px_rgba(220,38,38,0.2)] hover:scale-[1.02]"
                    >
                      <MessageSquare size={14} />
                      <span>Konsultasi via WhatsApp</span>
                    </a>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
