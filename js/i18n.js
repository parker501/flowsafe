/* ================= FLOWSAFE — SHARED LANGUAGE SWITCH =================
   Compact EN / ID pill for every page. The active language is stored in
   localStorage under "flowsafe_lang", so the choice follows the visitor
   from page to page. Home, Flood Map and Data Trends keep their own richer
   dictionaries; this file covers Report a Hazard, About Us and Safety Guide.
*/
(() => {
  const STORE_KEY = "flowsafe_lang";

  /* English → Indonesian. Keys are matched against whole text nodes after
     whitespace is normalised, so line breaks in the HTML do not matter. */
  const ID = {
    /* ---------- shared navbar ---------- */
    Home: "Beranda",
    "Flood Map": "Peta Banjir",
    "Data Trends": "Tren Data",
    "Report a Hazard": "Laporkan Bahaya",
    "Safety Guide": "Panduan Keselamatan",
    "About Us": "Tentang Kami",
    "Report Hazard": "Laporkan Bahaya",

    /* ---------- report a hazard ---------- */
    "Community Reporting · Verified by neighbors":
      "Pelaporan Warga · Diverifikasi tetangga",
    "Your report can make": "Laporanmu bisa membuat",
    "a difference.": "perbedaan.",
    "Most floods are witnessed first by the people stuck in them. Report what you see — it appears on the live map instantly and helps your whole neighborhood act earlier.":
      "Banjir paling sering disaksikan pertama kali oleh orang-orang yang terjebak di dalamnya. Laporkan apa yang kamu lihat — langsung muncul di peta dan membantu seluruh lingkungan bertindak lebih awal.",
    "Pin the location": "Tandai lokasi",
    "Describe what you see": "Jelaskan yang kamu lihat",
    "Submit for review": "Kirim untuk ditinjau",
    "Submit a Hazard Report": "Kirim Laporan Bahaya",
    "takes ~30 seconds": "sekitar 30 detik",
    "Hazard type": "Jenis bahaya",
    Severity: "Tingkat keparahan",
    "Flooded road": "Jalan tergenang",
    "Property flooding": "Rumah/properti terendam",
    "Heavy rainfall": "Hujan lebat",
    "Blocked drain": "Saluran tersumbat",
    Other: "Lainnya",
    Low: "Rendah",
    Moderate: "Sedang",
    High: "Tinggi",
    Critical: "Kritis",
    low: "rendah",
    moderate: "sedang",
    high: "tinggi",
    critical: "kritis",
    Location: "Lokasi",
    "No location selected yet": "Belum ada lokasi dipilih",
    "Use my GPS": "Gunakan GPS saya",
    "Click anywhere on the map to drop the pin →":
      "Klik di mana saja pada peta untuk menandai lokasi →",
    Description: "Deskripsi",
    "Water level, road condition, how many homes affected…":
      "Tinggi air, kondisi jalan, berapa rumah terdampak…",
    "Photo (optional)": "Foto (opsional)",
    "Attach a clear photo — JPG / PNG, up to 5 MB":
      "Lampirkan foto yang jelas — JPG / PNG, maksimal 5 MB",
    Remove: "Hapus",
    "Submit report": "Kirim laporan",
    "Reports appear as": "Laporan tampil sebagai",
    "until a moderator verifies them.":
      "sampai moderator memverifikasinya.",
    Pending: "Menunggu",
    pending: "menunggu",
    verified: "terverifikasi",
    rejected: "ditolak",
    "Map Overview": "Ringkasan Peta",
    "click the map to pin your report":
      "klik peta untuk menandai laporanmu",
    "Click the map to drop your pin": "Klik peta untuk menandai lokasi",
    Rejected: "Ditolak",
    "Neighbour reports": "Laporan tetangga",
    "What your street is saying right now":
      "Apa yang dikatakan jalanmu sekarang",
    Tap: "Ketuk",
    "to back up a report your neighbours can trust, or":
      "untuk mendukung laporan yang bisa dipercaya tetanggamu, atau",
    "if it doesn't check out. Your call keeps the map honest.":
      "jika laporan itu tidak sesuai. Keputusanmu menjaga peta tetap jujur.",
    Verify: "Verifikasi",
    Reject: "Tolak",
    "✓ Verify": "✓ Verifikasi",
    "✕ Reject": "✕ Tolak",
    "Your voice, on the map": "Suaramu, di peta",
    "Reports start with residents like you.":
      "Laporan dimulai dari warga seperti kamu.",
    "One verified report can warn a whole street before the water rises. Submit what you see — or help verify what others have already shared.":
      "Satu laporan terverifikasi bisa memperingatkan satu jalan sebelum air naik. Kirim apa yang kamu lihat — atau bantu verifikasi laporan orang lain.",
    "Submit a Report": "Kirim Laporan",
    "Explore Reports": "Jelajahi Laporan",

    /* report toasts + dynamic bits */
    "just now": "baru saja",
    "{m}m ago": "{m} menit lalu",
    "{h}h ago": "{h} jam lalu",
    "{d}d ago": "{d} hari lalu",
    "No description": "Tanpa deskripsi",
    "Unknown location": "Lokasi tidak diketahui",
    "No reports yet — your report could be the first.":
      "Belum ada laporan — laporanmu bisa jadi yang pertama.",
    "Report verified — now visible as trusted":
      "Laporan diverifikasi — kini terlihat sebagai tepercaya",
    "Report rejected": "Laporan ditolak",
    "Report submitted — pending review. Thank you!":
      "Laporan terkirim — menunggu tinjauan. Terima kasih!",
    "Geolocation not supported in this browser":
      "Geolokasi tidak didukung di peramban ini",
    "Location captured from GPS": "Lokasi diambil dari GPS",
    "Couldn't get your location — click the map instead":
      "Tidak bisa mendapatkan lokasimu — klik peta sebagai gantinya",
    "Only JPG or PNG allowed": "Hanya JPG atau PNG yang diizinkan",
    "Photo is larger than 5 MB": "Foto lebih besar dari 5 MB",
    "Photo attached": "Foto dilampirkan",
    "Pin your location on the map first (or use GPS)":
      "Tandai lokasimu di peta dulu (atau gunakan GPS)",
    "Looking up address…": "Mencari alamat…",
    "Pinned location": "Lokasi ditandai",

    /* ---------- about us ---------- */
    "About FlowSafe · The people behind the map":
      "Tentang FlowSafe · Orang-orang di balik peta",
    "Two students. One obsession:": "Dua siswa. Satu obsesi:",
    "building things that": "membangun hal-hal yang",
    "actually help.": "benar-benar membantu.",
    "We're Arvello and Maxi — two IT students who met over code and Wuthering Waves, and ended up building a flood-awareness platform for our own city. This is the story behind the map.":
      "Kami Arvello dan Maxi — dua siswa IT yang bertemu lewat kode dan Wuthering Waves, lalu membangun platform kesadaran banjir untuk kota kami sendiri. Ini kisah di balik peta.",
    "The duo behind FlowSafe.": "Duo di balik FlowSafe.",
    "Who we are": "Siapa kami",
    "Hi, we're DuoForm — Arvello & Maxi.":
      "Hai, kami DuoForm — Arvello & Maxi.",
    "We're DuoForm, a two-person team of IT students from Palembang. One of us lives in the front end — layout, typography, maps and the tiny details that make a page feel finished. The other lives in the back end, wiring data together and keeping everything running when the front end gets ambitious.":
      "Kami DuoForm, tim dua orang siswa IT dari Palembang. Salah satu dari kami hidup di front end — tata letak, tipografi, peta, dan detail kecil yang membuat sebuah halaman terasa selesai. Yang lain di back end, menyambungkan data dan menjaga semuanya tetap berjalan saat front end mulai ambisius.",
    "We met through school projects and bonded over late-night coding sessions and too many rounds of Wuthering Waves. When we found out how hard it was for people around us to tell whether a road was actually flooded, we decided to build the tool we wished existed. FlowSafe is our answer: one map, clear information, and a way for residents to look out for each other.":
      "Kami bertemu lewat proyek sekolah dan akrab karena sesi coding tengah malam dan terlalu banyak ronde Wuthering Waves. Saat menyadari betapa sulitnya orang di sekitar kami mengetahui apakah sebuah jalan benar-benar banjir, kami memutuskan membangun alat yang kami harap sudah ada. FlowSafe adalah jawaban kami: satu peta, informasi jelas, dan cara bagi warga untuk saling menjaga.",
    "Sustainable Cities": "Kota Berkelanjutan",
    "Climate Action": "Aksi Iklim",
    "Why flood safety?": "Mengapa keselamatan banjir?",
    "Because a map shouldn't need five apps to understand.":
      "Karena peta seharusnya tidak butuh lima aplikasi untuk dipahami.",
    "Flood information is scattered. Rainfall readings, river levels, sea levels, official alerts and community reports all live in different places, so people have to check multiple sources just to understand what is happening near them.":
      "Informasi banjir tersebar. Data curah hujan, tinggi muka air sungai, muka air laut, peringatan resmi, dan laporan warga semuanya ada di tempat berbeda, jadi orang harus memeriksa banyak sumber hanya untuk memahami apa yang terjadi di sekitar mereka.",
    "FlowSafe brings it all into one clear view. We combine monitored stations, verified hazards and resident reports on a single map, explain what those conditions mean for specific roads and neighbourhoods, and give people a simple way to report floods with a location, time, description and photo. We also share preparation checklists, safe response advice and official emergency contacts because awareness should lead to action, not confusion.":
      "FlowSafe menyatukan semuanya dalam satu tampilan yang jelas. Kami menggabungkan stasiun pemantauan, bahaya terverifikasi, dan laporan warga dalam satu peta, menjelaskan arti kondisi tersebut bagi jalan dan lingkungan tertentu, serta memberi cara sederhana untuk melaporkan banjir dengan lokasi, waktu, deskripsi, dan foto. Kami juga membagikan checklist persiapan, saran respons aman, dan kontak darurat resmi karena kesadaran harus berujung pada tindakan, bukan kebingungan.",

    /* marquee */
    "WE LOVE": "KAMI SUKA",
    "✦ WE LOVE": "✦ KAMI SUKA",
    GAMES: "GAME",
    WEBSITES: "WEBSITE",
    "CLEAN CSS": "CSS BERSIH",
    "BUILDING APPS": "MEMBUAT APLIKASI",

    /* personality cards */
    "The personality part": "Bagian kepribadian",
    "Things we genuinely love doing.":
      "Hal-hal yang benar-benar kami sukai.",
    "Coding, gaming, and co-op adventures — this is us when we're not staring at flood maps. Half our ideas start in a game lobby and end up in a code editor.":
      "Coding, gaming, dan petualangan co-op — inilah kami saat tidak menatap peta banjir. Separuh ide kami dimulai di lobi game dan berakhir di editor kode.",
    "Making websites": "Membuat website",
    "HTML, CSS, JavaScript — we build stuff that actually works and looks clean.":
      "HTML, CSS, JavaScript — kami membuat hal yang benar-benar berfungsi dan tampil rapi.",
    "Playing games": "Bermain game",
    "Late night matches, clutch plays, and too much screen time.":
      "Pertandingan tengah malam, clutch play, dan terlalu banyak waktu di depan layar.",
    "Love to code": "Suka coding",
    "Python, JavaScript, whatever compiles if it breaks, we fix it.":
      "Python, JavaScript, apa pun yang bisa dikompilasi — kalau rusak, kami perbaiki.",
    "Tinkering with tech": "Mengutak-atik teknologi",
    "Arduino, Raspberry Pi, Linux — if it has wires, we're into it.":
      "Arduino, Raspberry Pi, Linux — kalau ada kabelnya, kami tertarik.",
    "Late-night debugging": "Debugging tengah malam",
    "One semicolon away from genius or total chaos.":
      "Satu titik koma dari jenius atau kekacauan total.",
    "Building things": "Membangun sesuatu",
    "From websites to random scripts if we can code it, we will.":
      "Dari website sampai skrip acak — kalau bisa dikodekan, kami buat.",
    Logic: "Logika",
    Hardware: "Perangkat keras",
    "Version control": "Kontrol versi",

    /* team */
    "The team": "Tim",
    "Two people, zero cloud credits.": "Dua orang, nol kredit cloud.",
    "Everything you just saw runs without a single paid API — just two students, free tools, and far too many late-night debugging sessions. Here's who's behind the map.":
      "Semua yang barusan kamu lihat berjalan tanpa satu pun API berbayar — hanya dua siswa, alat gratis, dan terlalu banyak sesi debugging tengah malam. Inilah orang-orang di balik peta.",
    "Frontend · Maps · Design": "Frontend · Peta · Desain",
    "A creative IT student at Sekolah Palembang Harapan with hands on experience in frontend development and visual design. Skilled in HTML, CSS, JavaScript and UI design, with a proven track record of turning personal and school projects into clean, working websites. I am eager to bring my creativity and problem-solving mindset to every project I build.":
      "Siswa IT kreatif di Sekolah Palembang Harapan dengan pengalaman langsung di pengembangan frontend dan desain visual. Terampil dalam HTML, CSS, JavaScript, dan desain UI, dengan rekam jejak mengubah proyek pribadi dan sekolah menjadi website yang rapi dan berfungsi. Saya bersemangat membawa kreativitas dan pola pikir pemecahan masalah ke setiap proyek yang saya bangun.",
    "Backend · Data · Everything else":
      "Backend · Data · Segala hal lainnya",
    "A motivated IT graduate from INTI Subang Jaya college with practical workplace experience in A.I automation. Skilled in backend and database, with a proven track record of managing personal and school projects. I am eager to bring my enthusiasm and problem solving abilities to bring my creations alive":
      "Lulusan IT yang termotivasi dari INTI Subang Jaya college dengan pengalaman kerja praktis di otomasi A.I. Terampil di backend dan basis data, dengan rekam jejak mengelola proyek pribadi dan sekolah. Saya bersemangat membawa antusiasme dan kemampuan pemecahan masalah untuk menghidupkan kreasi saya.",

    /* contact + cta + footer */
    "Get in touch": "Hubungi kami",
    "Have a project idea?": "Punya ide proyek?",
    "We're two students who love building things. Drop us a message — collaborations, questions, or just say hi.":
      "Kami dua siswa yang suka membangun sesuatu. Kirim pesan — kolaborasi, pertanyaan, atau sekadar menyapa.",
    "That's us. This is FlowSafe.": "Itulah kami. Inilah FlowSafe.",
    "Now go see what two students built.":
      "Sekarang lihat apa yang dibangun dua siswa.",
    "Two students, one map, and a simple goal: make flood information something everyone can actually understand and act on.":
      "Dua siswa, satu peta, dan tujuan sederhana: membuat informasi banjir bisa dipahami dan ditindaklanjuti semua orang.",
    "Explore FlowSafe": "Jelajahi FlowSafe",
    "Aligned with UN SDG 11 & 13": "Selaras dengan SDG 11 & 13 PBB",
    "— Web Design & Development Competition · built by DuoForm":
      "— Kompetisi Desain & Pengembangan Web · dibuat oleh DuoForm",
    "— Web Design & Development Competition · built by Arvello & Maxi":
      "— Kompetisi Desain & Pengembangan Web · dibuat oleh Arvello & Maxi",

    /* ---------- safety guide ---------- */
    "Flood Safety Guide · Read once, remember forever":
      "Panduan Keselamatan Banjir · Baca sekali, ingat selamanya",
    "Be prepared.": "Bersiaplah.",
    "Stay safe.": "Tetap aman.",
    "Floods give warning signs — the rain, the river, the news. What you do in the hours before the water arrives matters more than anything you do after. Here's the whole playbook.":
      "Banjir memberi tanda peringatan — hujan, sungai, berita. Apa yang kamu lakukan dalam jam-jam sebelum air datang lebih penting daripada apa pun setelahnya. Inilah seluruh panduannya.",
    "01 · Before": "01 · Sebelum",
    "02 · During": "02 · Saat",
    "03 · After": "03 · Sesudah",
    "04 · Resources": "04 · Sumber",
    "Before a flood": "Sebelum banjir",
    "Preparation beats reaction. Most flood losses happen to people who had no time — make time now.":
      "Persiapan mengalahkan reaksi. Sebagian besar kerugian banjir menimpa orang yang tidak punya waktu — ciptakan waktu sekarang.",
    "Know your risk": "Kenali risikomu",
    "Check if your home, school or workplace sits in a low-lying or riverside area. Know the fastest route to higher ground — on foot, not just by car.":
      "Periksa apakah rumah, sekolah, atau tempat kerjamu berada di area rendah atau tepi sungai. Ketahui rute tercepat ke tempat lebih tinggi — dengan berjalan kaki, bukan hanya mobil.",
    "Stay informed": "Tetap mendapat informasi",
    "Follow weather warnings from BMKG and river levels on public flood monitoring. Enable government emergency alerts on your phone before monsoon season.":
      "Ikuti peringatan cuaca dari BMKG dan tinggi muka air sungai pada pemantauan banjir publik. Aktifkan peringatan darurat pemerintah di ponselmu sebelum musim hujan.",
    "Protect your home": "Lindungi rumahmu",
    "Move valuables and electronics off the floor. Know where your electricity main switch is. Keep drains around your house clear — a clogged drain floods the whole street.":
      "Pindahkan barang berharga dan elektronik dari lantai. Ketahui letak sakelar listrik utama. Jaga saluran air di sekitar rumah tetap bersih — saluran tersumbat bisa membanjiri seluruh jalan.",
    "Plan with your family": "Rencanakan dengan keluargamu",
    "Agree on a meeting point and an out-of-town contact. If mobile networks die — and they do during floods — everyone should still know what to do.":
      "Sepakati titik pertemuan dan kontak di luar kota. Jika jaringan seluler mati — dan itu terjadi saat banjir — semua orang tetap harus tahu apa yang harus dilakukan.",
    "Build your emergency kit": "Siapkan tas daruratmu",
    "Print checklist": "Cetak checklist",
    "During a flood": "Saat banjir",
    "Seconds matter. If water is rising around you, act on these — don't debate them.":
      "Detik sangat berharga. Jika air naik di sekitarmu, lakukan ini — jangan diperdebatkan.",
    "⚠ Never": "⚠ Jangan pernah",
    "Never walk or drive through floodwater.":
      "Jangan pernah berjalan atau berkendara melewati air banjir.",
    "It hides open manholes, torn roads and live cables — and moving water is far stronger than it looks. Turn around, find another way.":
      "Air menyembunyikan lubang got terbuka, jalan rusak, dan kabel berarus — dan arus air jauh lebih kuat dari kelihatannya. Berbaliklah, cari jalan lain.",
    "Move to higher ground immediately":
      "Segera pindah ke tempat lebih tinggi",
    "Upstairs, uphill, away from the river. Don't wait to see how bad it gets — floodwater can rise faster than you can pack.":
      "Ke lantai atas, ke tempat lebih tinggi, menjauh dari sungai. Jangan menunggu untuk melihat seberapa parah — air banjir bisa naik lebih cepat daripada waktu yang kamu punya untuk berkemas.",
    "Stay away from electricity": "Jauhi listrik",
    'Never touch electrical poles, fallen cables or switches while standing in water. Water conducts — a "safe distance" cable can still reach you.':
      'Jangan pernah menyentuh tiang listrik, kabel jatuh, atau sakelar saat berdiri di air. Air menghantarkan listrik — kabel dengan "jarak aman" pun masih bisa menjangkaumu.',
    "Follow official instructions": "Ikuti instruksi resmi",
    'If authorities order an evacuation, go immediately. Rescue teams risk their lives for people who stayed behind "just to check the house".':
      'Jika otoritas memerintahkan evakuasi, segera pergi. Tim penyelamat mempertaruhkan nyawa untuk orang yang tetap tinggal "hanya untuk memeriksa rumah".',
    "Call for help the right way": "Minta bantuan dengan cara yang benar",
    "For life-threatening emergencies call":
      "Untuk darurat yang mengancam nyawa, hubungi",
    ". Give your location first, then the situation. Report what you see on FlowSafe too — it warns your neighbors.":
      ". Sebutkan lokasimu lebih dulu, lalu situasinya. Laporkan juga apa yang kamu lihat di FlowSafe — itu memperingatkan tetanggamu.",
    "fast water can knock an adult down":
      "air deras bisa menjatuhkan orang dewasa",
    "can float and sweep away a car":
      "bisa mengapungkan dan menyeret mobil",
    "of clear water hides a missing manhole cover":
      "air jernih bisa menyembunyikan tutup got yang hilang",
    "After a flood": "Setelah banjir",
    "The danger isn't over when the rain stops. Floodwater is dirty, live wires stay live.":
      "Bahaya belum berakhir saat hujan berhenti. Air banjir kotor, dan kabel berarus tetap berarus.",
    "Wait for the all-clear": "Tunggu aba-aba aman",
    "Return home only when authorities say it's safe. Roads may be undercut, and waters can rise again in a second wave.":
      "Kembali ke rumah hanya saat otoritas menyatakan aman. Jalan bisa tergerus, dan air bisa naik lagi pada gelombang kedua.",
    "Avoid contact with floodwater": "Hindari kontak dengan air banjir",
    "It mixes with sewage and chemicals. Wash hands, cover wounds, and boil all drinking water until authorities declare it safe.":
      "Air bercampur limbah dan bahan kimia. Cuci tangan, tutup luka, dan rebus semua air minum sampai otoritas menyatakan aman.",
    "Photograph everything": "Foto semuanya",
    "Before cleaning, document damage to your home and belongings — insurers and relief claims move much faster with dated photos.":
      "Sebelum membersihkan, dokumentasikan kerusakan rumah dan barang-barangmu — klaim asuransi dan bantuan bergerak jauh lebih cepat dengan foto bertanggal.",
    "Report and help others": "Laporkan dan bantu orang lain",
    "Report damaged roads and hazards through":
      "Laporkan jalan rusak dan bahaya melalui",
    "FlowSafe's report page": "halaman laporan FlowSafe",
    "— verified reports help your neighborhood recover faster.":
      "— laporan terverifikasi membantu lingkunganmu pulih lebih cepat.",
    "Useful resources": "Sumber daya berguna",
    "Save these before you need them. In an emergency, nobody searches calmly.":
      "Simpan ini sebelum kamu membutuhkannya. Saat darurat, tidak ada yang mencari dengan tenang.",
    "Emergency number: 112": "Nomor darurat: 112",
    "Indonesia's single emergency line for police, fire and ambulance. Save it, and teach everyone at home how to state their location clearly.":
      "Saluran darurat tunggal Indonesia untuk polisi, pemadam kebakaran, dan ambulans. Simpan, dan ajari semua orang di rumah cara menyebutkan lokasi dengan jelas.",
    "BMKG — official weather warnings": "BMKG — peringatan cuaca resmi",
    "bmkg.go.id — heavy rain warnings, thunderstorm and monsoon alerts. The source your news apps quote anyway.":
      "bmkg.go.id — peringatan hujan lebat, badai petir, dan musim hujan. Sumber yang dikutip aplikasi beritamu.",
    "BNPB Kontingen — emergency response units":
      "BNPB Kontingen — unit respons darurat",
    "bnpb.go.id — national disaster response and contingency teams. Know where your nearest evacuation post is before you need it.":
      "bnpb.go.id — tim respons bencana dan kontingensi nasional. Ketahui di mana pos evakuasi terdekat sebelum kamu membutuhkannya.",
    "BNPB — national disaster management agency":
      "BNPB — badan nasional penanggulangan bencana",
    "bnpb.go.id — evacuation centre info, disaster news and relief coordination at national level.":
      "bnpb.go.id — info pusat evakuasi, berita bencana, dan koordinasi bantuan di tingkat nasional.",
    "Open site": "Buka situs",
    "One last thing:": "Satu hal terakhir:",
    "the best safety feature ever built is a neighborhood that talks to each other. Report what you see on":
      "fitur keselamatan terbaik yang pernah ada adalah lingkungan yang saling berbicara. Laporkan apa yang kamu lihat di",
    "— your 30 seconds might be someone else's early warning.":
      "— 30 detikmu bisa jadi peringatan dini bagi orang lain.",
    "In a real emergency always call 112 · safety info is general guidance, follow official instructions":
      "Dalam darurat sungguhan selalu hubungi 112 · info keselamatan bersifat panduan umum, ikuti instruksi resmi",

    /* emergency kit */
    "Drinking water (3 days)": "Air minum (3 hari)",
    "Non-perishable food": "Makanan tahan lama",
    "Flashlight + spare batteries": "Senter + baterai cadangan",
    "First-aid kit": "Kotak P3K",
    "Power bank + cables": "Power bank + kabel",
    "Portable radio": "Radio portabel",
    "Medication for the family": "Obat-obatan keluarga",
    "Documents in a waterproof bag": "Dokumen dalam kantong tahan air",
    "Whistle to signal for help": "Peluit untuk meminta bantuan",
    "Cash in small notes": "Uang tunai pecahan kecil",
    "Spare clothes & shoes": "Pakaian & sepatu cadangan",
    "Baby / elderly needs if any": "Kebutuhan bayi / lansia bila ada",
    "Kit complete — you're the person neighbors will thank later.":
      "Tas darurat lengkap — tetanggamu akan berterima kasih nanti.",
    "{n} of {total} packed — your progress saves automatically in this browser.":
      "{n} dari {total} siap — progresmu tersimpan otomatis di peramban ini.",
    "No items ticked yet — tick a few before printing.":
      "Belum ada item yang dicentang — centang beberapa sebelum mencetak.",

    /* map / footer shared bits */
    "Map data © OpenStreetMap contributors · tiles © CARTO · no API keys used":
      "Data peta © OpenStreetMap contributors · tile © CARTO · tanpa API key",
  };

  let lang = "en";
  try {
    if (localStorage.getItem(STORE_KEY) === "id") lang = "id";
  } catch {}

  const norm = (s) => String(s).replace(/\s+/g, " ").trim();
  const textOrig = new Map(); // text node → original English value
  const attrOrig = new WeakMap(); // element → { placeholder: original }

  function translateTextNode(node) {
    const raw = node.nodeValue;
    if (!raw || !raw.trim()) return;
    const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core = norm(m[2]);
    if (!core) return;

    if (lang === "en") {
      if (textOrig.has(node)) {
        node.nodeValue = textOrig.get(node);
        textOrig.delete(node);
      }
      return;
    }

    // already translated — leave it alone
    if (textOrig.has(node)) return;

    const out = ID[core];
    if (out == null) return;
    textOrig.set(node, raw);
    node.nodeValue = m[1] + out + m[3];
  }

  const SKIP = new Set([
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "TEXTAREA",
    "SVG",
    "PATH",
    "CANVAS",
  ]);

  function walkText() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p || SKIP.has(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
  }

  function applyAttrs() {
    document.querySelectorAll("[placeholder]").forEach((el) => {
      const raw = el.getAttribute("placeholder");
      const core = norm(raw);
      if (!core) return;
      let store = attrOrig.get(el);
      if (lang === "en") {
        if (store && store.placeholder != null) {
          el.setAttribute("placeholder", store.placeholder);
          delete store.placeholder;
        }
        return;
      }
      if (store && store.placeholder != null) return; // already translated
      const out = ID[core];
      if (out == null) return;
      if (!store) {
        store = {};
        attrOrig.set(el, store);
      }
      store.placeholder = raw;
      el.setAttribute("placeholder", out);
    });
  }

  function apply() {
    walkText();
    applyAttrs();
  }

  function updateButton() {
    /* segmented EN | ID switch highlights the active language */
    document.querySelectorAll(".lang-switch .lang-opt").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    /* mobile/tablet dropdown label */
    const lbl = document.querySelector(".lang-drop-btn .lang-label");
    if (lbl) lbl.textContent = lang === "en" ? "EN" : "ID";
  }

  function t(key) {
    return lang === "id" ? ID[key] || key : key;
  }

  function setLang(next) {
    lang = next === "id" ? "id" : "en";
    try {
      localStorage.setItem(STORE_KEY, lang);
    } catch {}
    document.documentElement.lang = lang;
    updateButton();
    apply();
    window.dispatchEvent(new CustomEvent("flowsafe:lang", { detail: { lang } }));
  }

  /* segmented language switch (EN | ID) */
  document.querySelectorAll(".lang-switch .lang-opt").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.lang !== lang) setLang(b.dataset.lang);
    }),
  );

  /* mobile/tablet language dropdown (EN | ID) */
  const langDrop = document.querySelector(".lang-drop");
  const langDropBtn = document.querySelector(".lang-drop-btn");
  const langDropOpts = document.querySelectorAll(".lang-drop-opt");

  function closeLangDrop() {
    if (!langDrop) return;
    langDrop.classList.remove("is-open");
    if (langDropBtn) langDropBtn.setAttribute("aria-expanded", "false");
  }

  if (langDropBtn) {
    langDropBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !langDrop.classList.contains("is-open");
      langDrop.classList.toggle("is-open", open);
      langDropBtn.setAttribute("aria-expanded", String(open));
    });
  }
  langDropOpts.forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      if (b.dataset.lang !== lang) setLang(b.dataset.lang);
      closeLangDrop();
    }),
  );

  document.addEventListener("click", (e) => {
    if (
      langDrop &&
      langDrop.classList.contains("is-open") &&
      !langDrop.contains(e.target)
    )
      closeLangDrop();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLangDrop();
  });

  /* mobile navbar — same behaviour as Home / Flood Map / Data Trends */
  const burger = document.getElementById("navBurger");
  const nav = document.querySelector(".nav");
  if (burger && nav) {
    const closeNav = () => {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    };
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    /* close after picking a page */
    nav.querySelectorAll(".nav-links a").forEach((a) =>
      a.addEventListener("click", closeNav),
    );
    /* close with Escape */
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeNav();
        closeLangDrop();
      }
    });
    /* close when tapping outside the navbar */
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !nav.contains(e.target)) closeNav();
      if (
        langDrop &&
        langDrop.classList.contains("is-open") &&
        !langDrop.contains(e.target)
      )
        closeLangDrop();
    });
  }

  window.FlowSafeI18N = { apply, setLang, t, get lang() { return lang; } };

  document.documentElement.lang = lang;
  updateButton();
  apply();
  window.dispatchEvent(new CustomEvent("flowsafe:lang", { detail: { lang } }));

  /* translate content added later (feed cards, checklist, map popups) */
  let pending = false;
  const mo = new MutationObserver(() => {
    if (pending) return;
    pending = true;
    queueMicrotask(() => {
      pending = false;
      apply();
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });
})();
