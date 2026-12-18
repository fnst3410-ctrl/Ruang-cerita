export interface MarginNote {
  id: string;
  label: string;
  title: string;
  body: string;
}

export interface StoryParagraph {
  id: string;
  text: string;
  isDialogue?: boolean;
  isPullQuote?: boolean;
  quotable?: boolean;
}

export interface ChapterData {
  id: string;
  number: string;
  roman: string;
  title: string;
  subtitle: string;
  timeline: string;
  location: string;
  readTime: string;
  figure?: {
    src: string;
    alt: string;
    caption: string;
    aspect: '16:9' | '4:3';
    figureNumber: string;
  };
  paragraphs: StoryParagraph[];
  marginNotes: MarginNote[];
  artifactType?: 'dialogue-subtext' | 'plans-ledger' | 'wedding-envelope';
}

export interface DialogueExchange {
  id: string;
  speaker: 'Nadia' | 'Raka';
  time: string;
  spoken: string;
  unspoken: string;
}

export interface WeddingPlanItem {
  id: string;
  detail: string;
  whenTogether: string;
  onHerWeddingDay: string;
  cameTrue: boolean;
}

export const STORY_META = {
  title: 'Pertanyaan di Ujung Sore',
  subtitle:
    'Tentang seseorang yang pernah menanyakan bentuk hari pernikahan kita di meja kopi yang hangat, sebelum akhirnya menuliskan nama orang lain di atas undangannya.',
  author: 'Catatan Raka',
  category: 'Cerita Pendek',
  totalReadTime: '10 menit baca',
  yearSpan: 'Oktober 2022 – November 2025',
  heroImage: '/src/assets/images/hero_rainy_cafe_1797611779305.jpg',
  heroCaption:
    'Fig. 01 — Meja sudut dekat jendela yang basah, tempat kata "nanti" pertama kali terdengar seperti rumah.',
};

export const DIALOGUE_SUBTEXT_EXCHANGES: DialogueExchange[] = [
  {
    id: 'ex-1',
    speaker: 'Nadia',
    time: '17.18 WIB',
    spoken:
      '“Ka, kalau nanti kita nikah, kamu pengen akadnya pagi-pagi banget atau siang aja? Aku sih pengen yang sepi, cuma keluarga sama orang-orang yang beneran kenal kita.”',
    unspoken:
      'Aku nggak lagi sekadar berandai-andai. Aku cuma pengen dengar kamu ikut membayangkan hari itu dengan suara yang sama yakinnya.',
  },
  {
    id: 'ex-2',
    speaker: 'Raka',
    time: '17.19 WIB',
    spoken:
      '“Pagi aja, Nad. Biar udaranya masih adem, terus habis itu kita bisa duduk lama ngobrol sama teman-teman tanpa buru-buru. Yang penting kamu nggak kecapekan pakai kebaya.”',
    unspoken:
      'Jantungku berdetak kencang. Aku cinta banget sama kamu, tapi saldo rekeningku sekarang bahkan belum cukup buat bikin aku merasa pantas datang ke rumah ayahmu.',
  },
  {
    id: 'ex-3',
    speaker: 'Nadia',
    time: '17.21 WIB',
    spoken:
      '“Beneran ya? Nggak usah gedung gede-gede. Cukup tempat yang ada pohonnya, banyak melati putih, terus musiknya pelan aja. Kamu kira-kira kapan siapnya, Ka?”',
    unspoken:
      'Tolong sebut satu musim, satu tahun, atau paling tidak satu langkah kecil yang bisa aku pegang setiap kali orang tuaku mulai bertanya.',
  },
  {
    id: 'ex-4',
    speaker: 'Raka',
    time: '17.22 WIB',
    spoken:
      '“Tunggu kerjaanku lebih stabil sedikit lagi ya, Nad. Dua tahunan lagi mungkin. Aku nggak mau ngajak kamu hidup susah kalau aku sendiri belum beres.”',
    unspoken:
      'Maaf aku cuma bisa kasih janji yang masih kabur. Aku kira cinta saja cukup untuk membuatmu mau menunggu sampai aku merasa sempurna.',
  },
];

export const SHARED_PLANS_LEDGER: WeddingPlanItem[] = [
  {
    id: 'plan-1',
    detail: 'Waktu akad nikah',
    whenTogether: 'Pukul delapan pagi, saat cahaya masih miring dan udara belum panas.',
    onHerWeddingDay: 'Akad digelar pukul 08.00 WIB, persis seperti yang pernah ia ucapkan.',
    cameTrue: true,
  },
  {
    id: 'plan-2',
    detail: 'Bunga dekorasi utama',
    whenTogether: 'Melati putih segar tanpa banyak mawar merah, supaya wanginya tenang.',
    onHerWeddingDay: 'Rangkaian melati menjuntai di setiap tiang pendopo kayu.',
    cameTrue: true,
  },
  {
    id: 'plan-3',
    detail: 'Jumlah tamu undangan',
    whenTogether: 'Maksimal seratus lima puluh orang, cukup yang benar-benar dekat.',
    onHerWeddingDay: 'Ruangan hangat dan akrab—aku bahkan tahu separuh wajah yang hadir.',
    cameTrue: true,
  },
  {
    id: 'plan-4',
    detail: 'Lelaki di samping kirinya',
    whenTogether: 'Aku, dengan jas abu-abu tua yang belum sempat kujahitkan ukurannya.',
    onHerWeddingDay: 'Bima, mengenakan beskap putih gading, menggenggam tangannya tanpa ragu.',
    cameTrue: false,
  },
];

export const WEDDING_INVITATION = {
  couple: 'Nadia Kirana & Bima Pratama',
  parentsBride: 'Putri dari Bpk. Hendra Wijaya & Ibu Ratna Dewi',
  parentsGroom: 'Putra dari Bpk. Surya Pratama & Ibu Lestari',
  date: 'Sabtu, 15 November 2025',
  akadTime: 'Akad Nikah · 08.00 – 09.30 WIB',
  receptionTime: 'Ramah Tamah · 10.30 – 13.00 WIB',
  venue: 'Pendopo Teduh, Jalan Ciumbuleuit No. 42, Bandung',
  guestName: 'Raka Mahendra',
  accompanyingMessage: {
    sentAt: 'Kamis, 23 Oktober 2025 · 21.14 WIB',
    lines: [
      'Halo Ka, apa kabar? Semoga kerjaan kamu dan keluarga sehat terus ya.',
      'Maaf kalau pesannya terasa mendadak. Aku mau kirim undangan pernikahanku bulan depan. Aku nggak memaksa kamu datang, sungguh. Kalau berat, kamu cukup doakan dari jauh aja.',
      'Tapi aku merasa kamu berhak tahu langsung dari aku, bukan dari cerita teman-teman kita. Terima kasih pernah jadi bagian panjang dari hidupku, Ka. Terima kasih juga pernah ngajarin aku cara membayangkan rumah.',
    ],
  },
};

export const CHAPTERS: ChapterData[] = [
  {
    id: 'bab-1',
    number: '01',
    roman: 'I',
    title: 'Kopi Kedua di Pinggir Hujan',
    subtitle: 'Saat pertanyaan tentang masa depan masih terdengar ringan seperti rencana akhir pekan.',
    timeline: 'Oktober 2022',
    location: 'Kedai Kopi Jalan Braga',
    readTime: '2 menit baca',
    artifactType: 'dialogue-subtext',
    paragraphs: [
      {
        id: 'b1-p1',
        text: 'Hujan baru saja turun tipis-tipis ketika Nadia menaruh gelas es kopi susunya dan menatap jalanan di balik kaca jendela. Kami sudah berpacaran dua tahun setengah waktu itu—cukup lama untuk hapal ukuran sepatu satu sama lain, tapi belum pernah benar-benar membicarakan pernikahan dengan suara keras.',
      },
      {
        id: 'b1-p2',
        text: 'Lalu tanpa aba-aba, ia menoleh ke arahku. Matanya tidak sedang menguji, tidak juga mendesak. Ada binar hangat yang justru membuatku gugup sekaligus malu karena belum pernah menanyakannya lebih dulu.',
      },
      {
        id: 'b1-p3',
        text: '“Ka, kalau nanti kita nikah, kamu pengen akadnya pagi-pagi banget atau yang santai aja? Aku nggak pengen gedung besar. Cukup tempat yang ada kayunya, banyak melati putih, biar wanginya nggak bikin pusing.”',
        isDialogue: true,
        quotable: true,
      },
      {
        id: 'b1-p4',
        text: 'Aku tertawa pelan untuk menyembunyikan degup di dadaku, lalu meraih jemarinya di atas meja. Aku ikut menimpali: tentang tamu yang tak perlu banyak, tentang sesi foto yang singkat saja supaya kami bisa makan soto hangat bersama teman-teman dekat, tentang bagaimana aku ingin ia tetap terlihat nyaman tanpa harus tersenyum kaku berjam-jam.',
      },
      {
        id: 'b1-p5',
        text: 'Sore itu kami pulang membawa payung yang sama dan kepala yang penuh bayangan indah. Di usiaku yang baru dua puluh enam, aku percaya bahwa mencintai seseorang dengan sungguh-sungguh sudah otomatis menjadi jaminan bahwa dialah yang akan menungguku di ujung jalan. Aku belum tahu bahwa kata "nanti" memiliki batas kedaluwarsa yang tidak pernah diumumkan.',
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'mn-1-1',
        label: 'Catatan Tepi 01',
        title: 'Tahun kedua bersama',
        body: 'Pada masa ini, kalimat “kalau nanti kita nikah” terasa seperti mantra yang menyenangkan—sesuatu yang kami ucapkan sambil memilih cangkir di toko perabotan.',
      },
      {
        id: 'mn-1-2',
        label: 'Detail yang tertinggal',
        title: 'Aroma melati putih',
        body: 'Nadia tidak menyukai parfum bunga yang menyengat. Melati segar selalu mengingatkannya pada teras rumah neneknya di Solo.',
      },
    ],
  },
  {
    id: 'bab-2',
    number: '02',
    roman: 'II',
    title: 'Peta Kecil yang Kita Gambar Sendiri',
    subtitle: 'Bulan-bulan ketika masa depan menjadi bahasa rahasia di antara dua orang.',
    timeline: 'Januari – September 2023',
    location: 'Catatan Ponsel & Akhir Pekan',
    readTime: '2 menit baca',
    figure: {
      src: '/src/assets/images/chapter_notebook_plans_1797611779291.jpg',
      alt: 'Buku catatan kertas krem dan pena kuningan di atas meja kayu bersama bunga melati putih dan secangkir teh',
      caption: 'Rencana-rencana kecil yang kami kumpulkan di sela jam istirahat makan siang—detailnya utuh, hanya waktunya yang terus ditunda.',
      aspect: '4:3',
      figureNumber: 'Fig. 02',
    },
    artifactType: 'plans-ledger',
    paragraphs: [
      {
        id: 'b2-p1',
        text: 'Sejak sore di Braga itu, pernikahan berhenti menjadi kata yang canggung. Kami bahkan punya satu catatan bersama di ponsel berjudul "Hal-Hal Kecil Sebelum Sah". Isinya bukan anggaran fantastis, melainkan hal-hal sederhana: warna cat ruang tamu, cara membagi malam Lebaran antara Bandung dan Bekasi, serta kebiasaan pagi siapa yang lebih dulu menyeduh teh.',
      },
      {
        id: 'b2-p2',
        text: 'Setiap kali teman sebaya kami mengunggah foto lamaran, Nadia selalu menunjukkan layarnya padaku sambil tersenyum. Ia tidak pernah membandingkan cincin atau mewahnya acara. Ia hanya sering berbisik lirih, “Lucu ya, Ka. Mereka kelihatan lega banget.”',
      },
      {
        id: 'b2-p3',
        text: 'Aku selalu membalasnya dengan janji yang terdengar dewasa di telingaku sendiri: “Sebentar lagi giliran kita. Aku beresin dulu target tahun ini, biar pas datang ke ayahmu, aku nggak cuma bawa niat baik.”',
        isDialogue: true,
      },
      {
        id: 'b2-p4',
        text: 'Yang tidak kusadari saat itu adalah betapa seringnya garis finis yang kubuat sendiri terus bergeser. Ketika gajiku naik, aku merasa tabungan darurat masih kurang. Ketika tabungan mulai terisi, aku khawatir soal cicilan rumah. Aku sibuk menyiapkan panggung yang sempurna, sampai lupa bertanya apakah orang yang sedang menunggu di kursi penonton masih sanggup duduk sendirian dalam gelap.',
        isPullQuote: true,
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'mn-2-1',
        label: 'Catatan Tepi 02',
        title: 'Jebakan "tunggu siap"',
        body: 'Bagi banyak lelaki, kesiapan sering diukur dengan angka di layar rekening. Bagi perempuan yang menunggu, kepastian sering kali cukup dimulai dari keberanian menyebut tanggal.',
      },
    ],
  },
  {
    id: 'bab-3',
    number: '03',
    roman: 'III',
    title: 'Jeda yang Tak Pernah Kita Sebut Berpisah',
    subtitle: 'Pertengkaran tidak pernah datang dengan suara keras; ia datang lewat pertanyaan yang mulai berhenti diajukan.',
    timeline: 'Desember 2023 – Agustus 2024',
    location: 'Parkiran Stasiun & Jalan Pulang',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'b3-p1',
        text: 'Tanda pertama bahwa sesuatu sedang retak bukanlah kemarahan Nadia, melainkan ketenangannya. Ia berhenti mengirim tautan inspirasi kebaya. Ia berhenti bertanya kapan keluargaku bisa berkunjung ke rumahnya. Percakapan kami kembali rapi seperti dua orang yang baru saling mengenal—sopan, singkat, dan berhati-hati agar tidak menyentuh topik yang terasa perih.',
      },
      {
        id: 'b3-p2',
        text: 'Suatu malam di penghujung Agustus, di dalam mobil yang mesinnya sudah dimatikan di depan pagar rumahnya, ia akhirnya mengajukan pertanyaan itu untuk terakhir kalinya. Tidak ada lagi binar sore bulan Oktober di matanya. Hanya kelelahan yang ia simpan terlalu rapi.',
      },
      {
        id: 'b3-p3',
        text: '“Aku nggak minta kamu punya segalanya besok, Ka. Aku cuma pengen tahu… di rencana masa depanmu, aku ini tujuan atau cuma teman jalan sambil kamu nunggu merasa siap?”',
        isDialogue: true,
        quotable: true,
      },
      {
        id: 'b3-p4',
        text: 'Kalimat itu menampar jauh lebih keras daripada amarah mana pun. Di kursi kemudi, mulutku terasa kering. Aku ingin menjawab bahwa dialah tujuannya, bahwa aku akan melamarnya bulan depan—tapi ketakutanku sendiri menahan lidahku. Aku malah meminta waktu lagi. Aku meminta kami "saling memberi ruang dulu supaya aku bisa menata hidup".',
      },
      {
        id: 'b3-p5',
        text: 'Nadia tidak menangis keras. Ia hanya mengangguk pelan, melepas sabuk pengamannya, lalu menepuk punggung tanganku seolah justru dia yang sedang menghiburku. Malam itu ia masuk ke pagar rumahnya tanpa menoleh dua kali. Dan aku pulang dengan keyakinan bodoh bahwa kami hanya sedang istirahat sebentar.',
      },
    ],
    marginNotes: [
      {
        id: 'mn-3-1',
        label: 'Catatan Tepi 03',
        title: 'Saat pertanyaan berhenti',
        body: 'Selama seseorang masih bertanya tentang masa depan bersamamu, ia masih menaruh harap. Yang paling sunyi adalah hari ketika ia berhenti bertanya sama sekali.',
      },
    ],
  },
  {
    id: 'bab-4',
    number: '04',
    roman: 'IV',
    title: 'Amplop Krem di Atas Meja Kerja',
    subtitle: 'Sebelas bulan kemudian, kabar itu datang dengan tata krama yang justru membuat dada semakin sesak.',
    timeline: 'Oktober 2025',
    location: 'Apartemen Studio, Jakarta Selatan',
    readTime: '2 menit baca',
    figure: {
      src: '/src/assets/images/chapter_wedding_envelope_1797611781189.jpg',
      alt: 'Amplop undangan katun berwarna krem dengan segel lilin perunggu tergeletak di atas meja kayu gelap di samping kacamata',
      caption: 'Kertas katun tebal yang terasa jauh lebih berat daripada ukurannya saat akhirnya mendarat di atas meja.',
      aspect: '4:3',
      figureNumber: 'Fig. 03',
    },
    artifactType: 'wedding-envelope',
    paragraphs: [
      {
        id: 'b4-p1',
        text: 'Sebelas bulan berlalu tanpa satu pun dari kami berani membuka percakapan lebih dulu. Hidupku akhirnya mulai mendekati versi "mapan" yang dulu kukejar mati-matian: jabatan baru, tabungan yang mulai tenang, bahkan beberapa kali aku sempat membuka ulang catatan lama kami di ponsel, berpikir mungkin akhir tahun ini aku cukup berani menghubunginya lagi.',
      },
      {
        id: 'b4-p2',
        text: 'Lalu pada suatu Kamis malam, sebuah pesan masuk dari nomor yang masih kuhapal di luar kepala. Tiga hari kemudian, kurir menitipkan sebuah amplop katun berwarna krem dengan segel lilin perunggu di resepsionis. Di bagian depannya, namaku ditulis rapi dengan tinta gelap—bukan sebagai pendamping, melainkan sebagai tamu.',
      },
      {
        id: 'b4-p3',
        text: 'Di dalamnya tertera nama Nadia berdampingan dengan nama lelaki lain: Bima Pratama. Belakangan aku tahu dari teman kuliah kami bahwa Bima bukan orang dari masa lalunya yang tersembunyi, bukan pula pelarian yang tergesa-gesa. Ia hanya seseorang yang datang ketika Nadia sudah selesai berduka atas penantiannya—lalu dengan tenang menemui ayah Nadia tanpa menunggu langit menjadi sempurna.',
        quotable: true,
      },
      {
        id: 'b4-p4',
        text: 'Lucunya, aku tidak marah pada Nadia. Aku juga tidak bisa membenci Bima. Yang membuatku duduk terpaku berjam-jam menatap amplop itu adalah satu kenyataan sederhana: semua hal yang dulu ia ceritakan padaku—akad pagi, pendopo kayu, Bandung di bulan November—akhirnya terwujud juga. Hanya saja, bukan aku yang berdiri di sana.',
      },
    ],
    marginNotes: [
      {
        id: 'mn-4-1',
        label: 'Arsip Interaktif',
        title: 'Buka amplop di bawah',
        body: 'Sentuh segel lilin pada kartu undangan di kolom cerita untuk membaca isi undangan serta pesan terakhir yang Nadia kirimkan malam itu.',
      },
    ],
  },
  {
    id: 'bab-5',
    number: '05',
    roman: 'V',
    title: 'Kursi Baris Belakang & Doa yang Selesai',
    subtitle: 'Belajar merelakan bahwa kita kadang hanya menjadi tempat seseorang mengenali bentuk kebahagiaannya.',
    timeline: '15 November 2025',
    location: 'Pendopo Teduh, Ciumbuleuit',
    readTime: '2 menit baca',
    figure: {
      src: '/src/assets/images/chapter_jasmine_aisle_1797611781556.jpg',
      alt: 'Pemandangan dari barisan kursi belakang sebuah pendopo kayu bernuansa taman dengan hiasan melati putih dan cahaya sore keemasan',
      caption: 'Pagi yang teduh, pendopo kayu, dan wangi melati yang persis seperti ia gambarkan tiga tahun silam.',
      aspect: '16:9',
      figureNumber: 'Fig. 04',
    },
    paragraphs: [
      {
        id: 'b5-p1',
        text: 'Banyak teman yang melarangku datang. “Buat apa menyakiti diri sendiri, Ka?” kata mereka. Tapi aku tahu, jika aku tidak hadir pagi itu, akan selalu ada satu pintu di kepalaku yang kubiarkan setengah terbuka. Aku butuh melihat sendiri bahwa ceritaku dan dia memang sudah sampai di halaman penutup.',
      },
      {
        id: 'b5-p2',
        text: 'Begitu melangkah masuk ke halaman Pendopo Teduh, wangi melati putih langsung menyapa. Cahaya pagi menembus kain linen krem yang terpasang di antara tiang-tiang kayu. Aku memilih kursi di barisan paling belakang. Dari sana, semuanya terasa seperti ingatan lama yang hidup kembali—hanya saja kali ini aku menontonnya sebagai orang luar.',
      },
      {
        id: 'b5-p3',
        text: 'Ketika kalimat sah diucapkan, aku melihat bahu Nadia turun sedikit, seperti beban panjang yang akhirnya boleh ia letakkan. Bima menoleh padanya dengan senyum yang tenang dan penuh kepastian, lalu mengusap lembut punggung tangan Nadia. Untuk pertama kalinya setelah sekian lama, aku mengerti apa yang dulu tidak mampu kuberikan: rasa aman bahwa seseorang tidak akan ragu memilihmu.',
        isPullQuote: true,
        quotable: true,
      },
      {
        id: 'b5-p4',
        text: 'Saat antrean bersalaman tiba giliranku, tidak ada drama atau air mata yang tumpah. Nadia sempat tertegun sepersekian detik saat melihatku, lalu matanya melunak. Aku menjabat tangan Bima dengan sungguh-sungguh, lalu menangkupkan tangan di depan Nadia.',
      },
      {
        id: 'b5-p5',
        text: '“Selamat ya, Nad. Tempatnya persis seperti yang dulu kamu bayangkan. Semoga selalu hangat dan bahagia.”',
        isDialogue: true,
      },
      {
        id: 'b5-p6',
        text: 'Ia tersenyum—senyum yang akhirnya benar-benar lega. “Terima kasih sudah datang, Ka. Semoga kamu juga ketemu rumahmu sendiri.”',
        isDialogue: true,
      },
      {
        id: 'b5-p7',
        text: 'Di jalan pulang menyusuri Bandung yang mulai ramai, dadaku memang masih terasa perih, tapi anehnya terasa jauh lebih ringan. Tidak semua orang yang pernah menanyakan hari pernikahan kita ditakdirkan untuk menikah dengan kita. Kadang, kita hanya menjadi tempat persinggahan tempat mereka belajar merumuskan mimpi—sebelum Tuhan mempertemukan mereka dengan seseorang yang lebih cepat berani mewujudkannya.',
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'mn-5-1',
        label: 'Catatan Penutup',
        title: 'Tentang merelakan',
        body: 'Hadir di hari bahagianya bukan tanda bahwa kita kalah, melainkan tanda bahwa kita akhirnya cukup dewasa untuk mendoakan tanpa harus memiliki.',
      },
    ],
  },
];

export const NADIA_EPILOGUE = {
  kicker: 'Epilog Tersembunyi · Perspektif Lain',
  title: 'Surat yang Tidak Pernah Nadia Kirimkan',
  date: 'Malam sebelum akad, 14 November 2025',
  paragraphs: [
    'Ka, kalau suatu hari kamu membaca kembali percakapan lama kita dan bertanya-tanya apakah dulu aku sungguh-sungguh saat menanyakan hari pernikahan itu—jawabannya iya. Di sore hujan bulan Oktober itu, di mataku tidak ada nama lain selain namamu.',
    'Aku tidak pergi karena berhenti mencintaimu, atau karena menuntutmu menjadi orang yang serba punya. Aku pergi karena aku mulai takut melihat diriku sendiri yang perlahan mengecil setiap kali mencoba memaklumi keraguanmu. Aku sadar, mencintaimu saja tidak cukup jika kita berdua berjalan menuju masa depan dengan kecepatan yang terlalu berbeda.',
    'Besok pagi, akhirnya aku menikah di pendopo kayu dengan wangi melati yang dulu pernah kita bicarakan. Bukan karena aku ingin mengulang kenangan kita bersama orang lain, melainkan karena itulah diriku yang sesungguhnya—dan akhirnya aku bertemu seseorang yang tidak takut melangkah bersamaku hari ini, bukan nanti. Terima kasih pernah menjadi bagian terhangat dari masa mudaku, Ka.',
  ],
};
