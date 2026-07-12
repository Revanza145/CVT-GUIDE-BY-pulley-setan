import { NavItem, NewsItem, Feature } from './types';

// Navigation links adjusted for an educational and promotional portal
export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Tentang CVT', href: '#tentang-cvt' },
  { label: 'Komponen CVT', href: '#komponen-cvt' },
  { label: 'Rekomendasi Setup', href: '#rekomendasi-setup' },
  { label: 'Tips Perawatan', href: '#tips-perawatan' },
  { label: 'Artikel', href: '#artikel' },
  { label: 'About', href: '#about' },
  { label: 'Hubungi Kami', href: '#hubungi-kami' },
];

export interface CvtComponentDetail {
  id: string;
  name: string;
  category: string;
  image: string;
  fungsi: string;
  caraKerja: string;
  masaPakai: string;
  rekomendasiPenggantian: string;
  gejalaKerusakan: string;
  tipsPerawatan: string;
  halDihindari: string;
}

export const CVT_COMPONENTS: CvtComponentDetail[] = [
  {
    id: 'pulley',
    name: 'pulley set',
    category: 'Pulley Set',
    image: 'pulley', // Will match to the imported variable in React
    fungsi: 'Mengatur diameter sabuk (V-Belt) di bagian depan untuk merubah rasio transmisi otomatis sesuai putaran mesin.',
    caraKerja: 'Memanfaatkan gaya sentrifugal dari putaran poros kruk as. Saat RPM mesin naik, roller bergerak terlempar ke luar dan menekan primary sliding sheave untuk menyempit, memaksa V-belt merayap ke lingkar luar pulley depan.',
    masaPakai: '20.000 - 25.000 KM',
    rekomendasiPenggantian: 'Ganti saat jalur gulir roller (ramp guide) terkikis berlubang/berparit dalam, atau derajat kemiringan permukaan kipas sudah aus tidak rata.',
    gejalaKerusakan: 'Akselerasi motor matic loyo/tertahan (slip), timbul getaran kasar saat melaju, atau suara dengung bising dari bak CVT depan.',
    tipsPerawatan: 'Lakukan pembersihan berkala dari sisa debu gesekan roller setiap 5.000 KM. Pastikan sirikulasi udara CVT bersih dan oleskan gemuk pelumas tipis di area bushing primary.',
    halDihindari: 'Menambahkan grease secara berlebih atau sembarangan di luar seal boss pulley karena dapat meluber mengotori sabuk transmisi.'
  },
  {
    id: 'roller',
    name: 'roller',
    category: 'Roller Weights',
    image: 'roller',
    fungsi: 'Memberikan tekanan mekanis pada sliding primary sheave secara sentrifugal guna memicu pergeseran rasio katrol depan.',
    caraKerja: 'Bergulir naik menyusuri jalur parit rumah roller saat mesin berputar tinggi. Semakin berat roller, semakin cepat pulley menyempit pada RPM rendah; semakin enteng roller, semakin lambat pulley menyempit sehingga putaran bawah lebih responsif.',
    masaPakai: '10.000 - 15.000 KM',
    rekomendasiPenggantian: 'Ganti setiap 10.000 KM untuk performa optimal, atau segera jika fisik roller sudah tidak bulat sempurna (peang/gepeng).',
    gejalaKerusakan: 'Tarikan awal motor terasa berat (ngeden), nafas motor tertahan di tengah, atau kecepatan maksimal menurun drastis disertai suara gemeretak halus saat langsam.',
    tipsPerawatan: 'Gunakan roller dengan berat (gram) yang dihitung presisi sesuai berat pengendara & jalur berkendara. Berikan sedikit grease CVT tahan panas (hi-temp) pada jalurnya.',
    halDihindari: 'Menggunakan campuran berat roller (mix roller) dengan selisih gram terlampau ekstrim (lebih dari 2 gram), karena memicu keausan tidak merata dan merusak rumah roller.'
  },
  {
    id: 'vbelt',
    name: 'v-belt',
    category: 'Drive Belt',
    image: 'vbelt',
    fungsi: 'Menghubungkan pulley depan (primary) dan pulley belakang (secondary) guna mentransfer tenaga putaran mesin ke roda.',
    caraKerja: 'Mentransmisikan rotasi dari katrol penggerak depan ke katrol belakang melalui gesekan presisi dinding samping sabuk karet dengan permukaan miring katrol.',
    masaPakai: '20.000 - 25.000 KM',
    rekomendasiPenggantian: 'Lakukan penggantian wajib setiap 20.000 KM demi keamanan berkendara, atau ganti jika karet sabuk mulai retak-retak di sela giginya.',
    gejalaKerusakan: 'Terdengar bunyi decitan karet (ciit-ciit) dari bak CVT saat membuka gas, tarikan motor slip parah saat melibas tanjakan, dan risiko sabuk putus tiba-tiba di jalan.',
    tipsPerawatan: 'Selalu bersihkan belt dari debu halus gesekan kopling menggunakan sikat kering. Pastikan ruang CVT terbebas dari rembesan oli mesin maupun oli gardan.',
    halDihindari: 'Mengaplikasikan cairan "belt dressing" murahan yang mengandung pelarut keras, karena dapat mengikis lapisan pelindung karet dan membuatnya cepat getas.'
  },
  {
    id: 'kampas-ganda',
    name: 'kampas ganda',
    category: 'Clutch Shoe',
    image: 'kampas',
    fungsi: 'Menyalurkan putaran pulley belakang (secondary) ke poros roda belakang melalui mekanisme kopling sentrifugal.',
    caraKerja: 'Kampas kopling mengembang ke arah luar akibat gaya sentrifugal seiring naiknya putaran mesin (RPM), menempel erat menekan dinding dalam mangkok ganda agar roda belakang ikut berputar.',
    masaPakai: '20.000 - 30.000 KM',
    rekomendasiPenggantian: 'Ganti jika ketebalan tapak kampas gesek sudah menipis (di bawah 1.5mm), atau jika permukaan kampas sudah mengeras licin (glazing) akibat panas berlebih.',
    gejalaKerusakan: 'Akselerasi motor tersendat-sendat disertai getaran parah (gredek/gemetar) di setang kemudi pada kecepatan rendah saat mulai melaju.',
    tipsPerawatan: 'Lakukan pengamplasan halus secara merata pada tapak kampas kopling jika permukaannya mengkilap untuk mengembalikan traksi gigitan.',
    halDihindari: 'Sering menahan setengah gas (gantung gas) di tanjakan curam atau kemacetan parah, yang memicu panas ekstrem dan membuat kampas ganda hangus/terbakar.'
  },
  {
    id: 'mangkok-ganda',
    name: 'mangkok ganda',
    category: 'Clutch Bell',
    image: 'mangkok',
    fungsi: 'Menerima daya gesek kampas kopling ganda sentrifugal untuk meneruskan tenaga ke poros roda belakang.',
    caraKerja: 'Dinding bagian dalam mangkok digigit dan dijepit oleh sepatu kampas ganda yang mengembang, menyatukan rotasi mesin ke as roda belakang secara mekanis.',
    masaPakai: '30.000 - 40.000 KM',
    rekomendasiPenggantian: 'Ganti jika dinding bagian dalam mangkok sudah aus berparit terlalu dalam, atau jika mangkok berubah warna menjadi keunguan akibat terbakar suhu ekstrem.',
    gejalaKerusakan: 'Motor bergetar kasar (gredek) saat lepas kopling awal, tenaga slip di putaran menengah, atau timbul decitan bising logam bergesekan.',
    tipsPerawatan: 'Gunakan mangkok custom yang telah dibekali lubang evakuasi debu otomatis untuk melempar keluar debu kampas kopling agar tidak menumpuk memicu gredek.',
    halDihindari: 'Membiarkan getaran gredek dalam jangka waktu lama, karena lubang as dudukan mangkok ganda bisa menjadi oblak dan merusak as girboks belakang.'
  },
  {
    id: 'per-cvt',
    name: 'per cvt',
    category: 'Compression Spring',
    image: 'perCvt',
    fungsi: 'Menjaga kerapatan sliding secondary sheave dan memberikan tekanan balik (jepitan) pada V-Belt agar tidak slip.',
    caraKerja: 'Memberikan dorongan pegas konstan pada sliding pulley belakang. Pegas menahan agar puli belakang tidak terlalu cepat membuka, menjaga kestabilan ketegangan sabuk V-Belt.',
    masaPakai: '15.000 - 20.000 KM',
    rekomendasiPenggantian: 'Ganti jika tinggi pegas sudah menyusut di bawah standar baru (lemah/loyo) atau elastisitas dorongnya berkurang drastis.',
    gejalaKerusakan: 'Tenaga motor ngempos saat menanjak, nafas mesin di putaran menengah-atas tertahan loyo, dan tarikan motor melorot ketika mesin sudah panas.',
    tipsPerawatan: 'Pastikan sil dan O-ring penahan gemuk sliding sheave dalam keadaan prima agar gemuk tidak bocor membasahi gulungan per CVT.',
    halDihindari: 'Menggunakan per CVT dengan spesifikasi RPM yang terlampau keras (misalnya 2000 RPM) untuk mesin standar harian, karena dapat menguras tenaga mesin bawah dan membuat belt bergesek ekstrem.'
  },
  {
    id: 'per-sentri',
    name: 'per sentri',
    category: 'Tension Spring',
    image: 'perSentri',
    fungsi: 'Mengatur bukaan kampas kopling ganda pada tingkat putaran mesin (RPM) tertentu.',
    caraKerja: 'Menahan sepasang sepatu kampas ganda agar tidak mekar menyentuh mangkok ganda sebelum putaran RPM mesin mencapai batas kekuatan pegas sentrifugal.',
    masaPakai: '15.000 - 20.000 KM',
    rekomendasiPenggantian: 'Ganti jika salah satu pegas mulai longgar/melar, berkarat parah, atau jika kawat pengait pegas aus terkikis.',
    gejalaKerusakan: 'Motor terasa bergetar hebat saat stasioner (langsam), atau motor langsung nyelonong meluncur jalan meskipun tuas gas belum diputar (kopling lengket).',
    tipsPerawatan: 'Periksa ketegangan ketiga buah per sentrifugal saat membongkar blok kopling belakang. Pastikan dudukannya presisi tidak oblak.',
    halDihindari: 'Membiarkan per sentrifugal patah atau longgar karena dapat mengakibatkan kampas kopling terus-menerus bergesekan dengan mangkok ganda saat berhenti.'
  }
];

export const NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'Teknology Bubut Derajat CVT: Mengapa 13.6° Menjadi Angka Emas?',
    date: '2026.06.15',
    category: 'TEKNOLOGI',
    image: '/assets/image/touring_lintas_jawa.jpg', // safe fallback or general image
    excerpt: 'Mengupas tuntas rahasia di balik sudut kemiringan katrol depan 13.6 derajat. Bagaimana perubahan mikro ini menggeser kurva torsi mesin matic untuk akselerasi instan tanpa membebani mesin.',    content: `Sudut kemiringan pulley bawaan pabrik biasanya berkisar antara 14° hingga 14.2°. Angka ini dipilih pabrikan karena berorientasi pada daya tahan jangka panjang dan kenyamanan berkendara yang tenang. Namun bagi para pecinta performa, sudut bawaan ini menyisakan jeda (delay) akselerasi bawah yang kurang responsif.

### Mengapa Harus Dibubut Derajat Pulley?
Saat derajat kemiringan rumah roller (pulley depan) diubah menjadi lebih tegak (misal 13.5° atau 13.6°), posisi V-belt di bagian bawah akan bergeser lebih dekat ke poros mesin saat stasioner. Efeknya mirip seperti memindahkan gigi sepeda ke gir paling ringan untuk tarikan awal:
1. **Rasio Gigi Bawah Lebih Rendah**: Menghasilkan torsi awal yang jauh lebih besar dan bertenaga.
2. **Respon Akselerasi Instan**: Menghilangkan jeda slip katrol depan saat tuas gas dibuka pertama kali.
3. **Penyaluran Tenaga Padat**: Membuat perpindahan kecepatan menengah terasa lebih linear dan responsif.

### Mengapa 13.6° Disebut Angka Emas?
Banyak bengkel memaksakan bubut ekstrem hingga sudut 13.0° atau 13.2°. Padahal, sudut yang terlampau tegak merugikan performa harian:
- **Nafas Atas Tetap Jalan**: Sudut 13.6° memastikan belt tetap bisa merayap naik optimal untuk kecepatan puncak.
- **V-Belt Lebih Awet**: Mencegah gesekan berlebih yang membuat belt cepat panas, retak, atau aus dini.

Oleh karena itu, **13.6° adalah angka keseimbangan sempurna (Golden Ratio)**. Sudut ini memberikan peningkatan akselerasi putaran bawah yang sangat instan, tanpa mengorbankan nafas putaran atas (Top Speed). Racikan ini paling aman untuk penggunaan harian, komuter perkotaan, maupun berkendara jarak jauh.`
  },
  {
    id: 'n2',
    title: 'Panduan Memilih Berat Roller: Hindari Kesalahan Campur Berat (Mix Roller)',
    date: '2026.05.28',
    category: 'EDUKASI',
    image: '/assets/image/dyno_test_proof.jpg',
    excerpt: 'Mencampur roller dengan perbedaan berat yang ekstrim dapat merusak kebulatan roller dan mengikis dinding rumah roller secara tidak merata. Pelajari cara menghitung kombinasi berat yang aman.',
    content: `Teknik mencampur roller (mixing roller) dengan bobot yang berbeda sering kali dijadikan jalan pintas untuk mendapatkan perpaduan akselerasi bawah sekaligus napas atas yang panjang. Namun, jika tidak dilakukan dengan perhitungan presisi, cara ini justru merusak komponen CVT.

### Dampak Buruk Salah Mencampur Roller:
1. **Jalur Rumah Roller Cepat Bopeng**: Gaya dorong sentrifugal yang tidak seimbang mengikis dinding jalur luncuran secara tidak merata.
2. **Roller Cepat Peang**: Roller yang lebih ringan menerima beban hentakan dorong lebih besar sehingga cepat berubah bentuk.
3. **Getaran Kruk As Ekstrem**: Putaran tidak seimbang (unbalanced) memicu getaran mikro yang lambat laun merusak laher bearing kruk as.

### Aturan Emas Jika Terpaksa Harus Mencampur Roller:
- **Selisih Maksimal 2 Gram**: Batas toleransi aman selisih berat antar roller (contoh: 3 buah 11g dicampur dengan 3 buah 13g).
- **Pemasangan Silang Simetris**: Susun berselang-seling 120 derajat (Ringan - Berat - Ringan) agar gaya sentrifugal terbagi rata.
- **Gunakan Berat Rata**: Rekomendasi paling aman untuk menjaga keawetan jangka panjang komponen rumah roller Anda.

Rekomendasi terbaik kami adalah selalu menggunakan roller dengan berat rata yang disesuaikan presisi menggunakan kalkulator setup kami.`
  },
  {
    id: 'n3',
    title: 'Mengenal Gejala Gredek: Penyebab Utama dan Cara Menghilangkannya',
    date: '2026.04.10',
    category: 'TIPS PERAWATAN',
    image: '/assets/image/paket_cvt_custom.jpg',
    excerpt: 'Gredek atau getaran hebat pada putaran bawah adalah musuh utama pengendara matic. Ketahui bagaimana mangkok custom kartel dan kampas karbon kevlar dari Pulley Setan menyelesaikan masalah ini.',
    content: `Getaran gemetar berlebih (gredek) di bagian CVT belakang saat motor mulai melaju pada kecepatan 0-20 KM/jam adalah masalah klasik skuter matic. Masalah ini sangat mengganggu kenyamanan berkendara, terutama di area lalu lintas perkotaan yang padat.

### Mengapa Gredek Bisa Terjadi?
Sumber utama gredek berasal dari ketidakmampuan kampas ganda mencengkeram dinding bagian dalam mangkok kopling secara instan (selip):
1. **Penumpukan Debu Kampas**: Residu sisa gesekan terjebak di dalam mangkok standar bawaan pabrik yang minim lubang pembuangan.
2. **Kebocoran Gemuk CVT (Grease)**: Kerusakan seal pulley sekunder membuat pelumas bocor keluar dan mengotori area kopling.
3. **Permukaan Kampas Mengeras**: Suhu tinggi akibat selip terus-menerus membuat permukaan kampas licin (glazing) kehilangan traksi.

### Solusi Permanen Mengatasi Gredek:
- **Mangkok Custom Kartel Lubang**: Melontarkan debu otomatis melalui lubang dan memberikan tekstur guratan kartel agar kampas menggigit instan.
- **Kampas Ganda Karbon Kevlar**: Menggunakan material serat karbon kevlar yang sangat tahan panas tinggi dengan koefisien gesek optimal.
- **Servis CVT Berkala (5.000 KM)**: Bersihkan penumpukan debu halus secara rutin dan pastikan kondisi seal pulley tetap prima.`
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'MEDIA PROMOSI & EDUKASI',
    description: 'Menyediakan panduan lengkap seputar komponen, cara kerja, dan masa pakai transmisi otomatis motor matic kesayangan Anda.',
    icon: 'BookOpen',
  },
  {
    title: 'KONFIGURATOR SETUP PRESISI',
    description: 'Dapatkan rekomendasi setup komponen CVT custom (sudut pulley, berat roller, per CVT) yang dihitung khusus sesuai tipe motor & rute Anda.',
    icon: 'Cpu',
  },
  {
    title: 'KONSULTASI CHAT WHATSAPP',
    description: 'Terhubung langsung dengan tim mekanik profesional Pulley Setan untuk berkonsultasi seputar kendala CVT tanpa biaya transaksi.',
    icon: 'MessageSquare',
  },
];
