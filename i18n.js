/* SoftSpace bilingual interface: English / Bahasa Indonesia. No API, framework or reload required. */
(() => {
  'use strict';

  const STORAGE_KEY = 'softspace-language';
  const DICT = {
    // Navigation, shared UI and metadata
    'SoftSpace — Muhamad Fadil': 'SoftSpace — Muhamad Fadil',
    'Lab — SoftSpace': 'Lab — SoftSpace',
    'INDEPENDENT DIGITAL STUDIO': 'STUDIO DIGITAL INDEPENDEN',
    'FOUNDED BY': 'DIDIRIKAN OLEH',
    'FIELD NOTE / 001': 'CATATAN LAPANGAN / 001',
    'FIELD NOTES / 001': 'CATATAN LAPANGAN / 001',
    'SIGNAL FIELD': 'MEDAN SINYAL',
    'WEB / INTERFACE / CREATIVE CODE': 'WEB / ANTARMUKA / KODE KREATIF',
    'Built for the web.': 'Dibangun untuk web.',
    'Driven by curiosity.': 'Digerakkan oleh rasa ingin tahu.',
    'A space for ideas to become experiences.': 'Ruang untuk ide menjadi pengalaman digital.',
    'A DIGITAL PRACTICE IN MOTION': 'PRAKTIK DIGITAL YANG TERUS BERGERAK',
    'FOUNDED BY MUHAMAD FADIL': 'DIDIRIKAN OLEH MUHAMAD FADIL',
    'BUILD': 'BANGUN', 'EXPLORE': 'JELAJAHI', 'REPEAT': 'ULANGI',
    'SOFTSPACE / DIGITAL STUDIO': 'SOFTSPACE / STUDIO DIGITAL',
    'ENTERING THE LAB': 'MEMASUKI LAB',
    'BACK TO THE STUDIO': 'KEMBALI KE STUDIO',
    'A SPACE FOR EXPERIMENTS, MOTION & CODE': 'RUANG UNTUK EKSPERIMEN, GERAK, & KODE',
    'IDEAS, INTERFACES & DIGITAL EXPERIENCES': 'IDE, ANTARMUKA, & PENGALAMAN DIGITAL',
    'Skip to content': 'Lewati ke konten',
    'Menu': 'Menu', 'Home': 'Beranda', 'Studio': 'Studio', 'Capabilities': 'Kapabilitas',
    'Services': 'Layanan', 'Work': 'Karya', 'Lab': 'Lab', 'Contact': 'Kontak',
    'Primary': 'Navigasi utama',
    'SoftSpace, back to top': 'SoftSpace, kembali ke atas',
    'SoftSpace, back to the portfolio': 'SoftSpace, kembali ke portofolio',
    'SoftSpace logo': 'Logo SoftSpace',
    'Fullscreen': 'Layar penuh', 'Exit': 'Keluar',
    'Toggle fullscreen for the workbench': 'Aktifkan atau keluar dari layar penuh workbench',
    'Live preview': 'Pratinjau langsung', 'Project': 'Proyek', 'Open in new tab': 'Buka di tab baru',
    'Loading live preview…': 'Memuat pratinjau langsung…',
    'Still loading. If nothing appears, open the site in a new tab.': 'Masih memuat. Jika tidak muncul, buka situs di tab baru.',
    'Close preview': 'Tutup pratinjau',

    // Home hero and studio
    'Independent digital practice': 'Praktik digital independen',
    'Bekasi — Jakarta · ID': 'Bekasi — Jakarta · ID',
    'An independent digital practice by': 'Praktik digital independen oleh',
    'Muhamad Fadil.': 'Muhamad Fadil.',
    'I build websites, design interfaces, and experiment with browser-based visuals and interactions.': 'Saya membangun situs web, merancang antarmuka, dan bereksperimen dengan visual serta interaksi berbasis browser.',
    'See selected work': 'Lihat karya pilihan',
    'Explore the Lab': 'Jelajahi Lab',
    'Web development': 'Pengembangan web',
    'Interface design': 'Desain antarmuka',
    'Creative code': 'Kode kreatif',
    'LIVE FIELD': 'MEDAN LANGSUNG',
    'MOVE TO DISTURB · CLICK TO RIPPLE': 'GERAKKAN POINTER · KLIK UNTUK MEMBUAT RIAK',
    'Scroll to explore': 'Gulir untuk menjelajah',
    'SOFTSPACE / BUILT IN THE BROWSER': 'SOFTSPACE / DIBANGUN DI DALAM BROWSER',
    'The Studio': 'Studio',
    'Digital work, built around curiosity.': 'Karya digital yang dibangun dari rasa ingin tahu.',
    'SoftSpace is an independent digital studio founded by Muhamad Fadil, exploring the space between web development, interface design and creative code.': 'SoftSpace adalah studio digital independen yang didirikan oleh Muhamad Fadil, mengeksplorasi irisan antara pengembangan web, desain antarmuka, dan kode kreatif.',
    'It brings practical website work and open-ended experiments into one practice. Each project is an opportunity to make something useful, understand a problem more clearly and discover a better way to shape the experience.': 'SoftSpace menyatukan pengerjaan situs web yang fungsional dengan eksperimen terbuka. Setiap proyek menjadi kesempatan untuk membuat sesuatu yang berguna, memahami masalah dengan lebih jelas, dan menemukan cara yang lebih baik dalam membentuk pengalaman.',
    'SoftSpace studio principles': 'Prinsip studio SoftSpace',
    '01 / STRUCTURE': '01 / STRUKTUR',
    'Clarity before decoration.': 'Kejelasan sebelum dekorasi.',
    'Start with the purpose, content and structure. Let the visual language support what the experience needs to do.': 'Mulai dari tujuan, konten, dan struktur. Biarkan bahasa visual mendukung fungsi yang perlu dicapai oleh pengalaman tersebut.',
    '02 / INTERACTION': '02 / INTERAKSI',
    'Motion with meaning.': 'Gerak yang punya makna.',
    'Animation should guide, respond or reveal something. It should never get in the way of using the website.': 'Animasi seharusnya memberi arahan, merespons, atau mengungkap sesuatu. Animasi tidak boleh mengganggu penggunaan situs.',
    '03 / CURIOSITY': '03 / RASA INGIN TAHU',
    'Keep exploring.': 'Terus bereksplorasi.',
    'Client-facing work and experimental builds belong side by side. Both are ways to learn by making.': 'Pengerjaan untuk klien dan eksperimen dapat berjalan berdampingan. Keduanya adalah cara untuk belajar dengan terus berkarya.',
    'MEET THE FOUNDER': 'KENALI PENDIRINYA',
    'SOFTSPACE / FOUNDER 001': 'SOFTSPACE / PENDIRI 001',
    'Founder · Developer': 'Pendiri · Developer',
    'FOUNDER': 'PENDIRI', 'DEVELOPER': 'DEVELOPER', 'CREATIVE CODER': 'CREATIVE CODER',
    'Hello, I\'m Muhamad Fadil.': 'Halo, saya Muhamad Fadil.',
    'CURRENT FOCUS': 'FOKUS SAAT INI',
    'GitHub profile': 'Profil GitHub', 'Explore my journey': 'Jelajahi perjalanan saya',
    'Founder Journey': 'Perjalanan Founder',
    'A documented learning curve.': 'Perjalanan belajar yang terdokumentasi.',
    'A record of what I actually shipped, in order. Dates come from public repository activity, not from estimates.': 'Catatan karya yang benar-benar saya publikasikan, disusun berdasarkan urutan. Tanggal mengacu pada aktivitas repositori publik, bukan perkiraan.',
    'Learning journey from 2023 to 2026': 'Perjalanan belajar dari 2023 hingga 2026',
    'Compiled from the public repositories I built while learning. The 2023 start is confirmed by me; no public repository from that year survives. Where GitHub shows only a single commit, the entry describes the work without inflating it.': 'Disusun dari repositori publik yang saya buat selama belajar. Awal perjalanan pada 2023 telah saya konfirmasi, tetapi tidak ada repositori publik dari tahun tersebut yang masih tersedia. Jika GitHub hanya menunjukkan satu commit, catatan ini menjelaskan pekerjaan tersebut tanpa melebih-lebihkannya.',
    'A growing technology practice.': 'Praktik teknologi yang terus berkembang.',
    'Select a technology for context': 'Pilih teknologi untuk melihat keterangannya',
    'Capabilities are a living practice, not a claim of mastery. The labels below distinguish tools used in projects from technologies currently being explored.': 'Kapabilitas terus berkembang, bukan klaim bahwa semuanya sudah dikuasai. Label berikut membedakan teknologi yang pernah digunakan dalam proyek dengan teknologi yang masih dieksplorasi.',
    'In practice': 'Sudah diterapkan', 'Practicing': 'Sedang dipelajari', 'Exploring': 'Sedang dieksplorasi',
    'Select a technology for context': 'Pilih teknologi untuk melihat konteksnya',

    // Skills dynamic content
    'Frontend Development': 'Pengembangan Frontend',
    'Backend Development': 'Pengembangan Backend',
    'Programming Languages': 'Bahasa Pemrograman',
    'Database & Data': 'Basis Data & Data',
    'Creative Coding': 'Creative Coding',
    'UI & Interface Design': 'Desain UI & Antarmuka',
    'Tools & Workflow': 'Tools & Alur Kerja',
    'Semantic structure, accessible markup and page architecture.': 'Struktur semantik, markup yang aksesibel, dan arsitektur halaman.',
    'Custom properties, layout systems, responsive styling and motion.': 'Custom properties, sistem layout, styling responsif, dan animasi.',
    'Vanilla JavaScript for interface behaviour, data rendering and browser APIs.': 'JavaScript murni untuk perilaku antarmuka, penayangan data, dan Browser API.',
    'A typed layer for making larger JavaScript projects easier to maintain.': 'Lapisan tipe agar proyek JavaScript berskala besar lebih mudah dirawat.',
    'Component-based UI development for interactive web interfaces.': 'Pengembangan UI berbasis komponen untuk antarmuka web interaktif.',
    'Utility-first styling as an alternative workflow to hand-written CSS.': 'Styling berbasis utility sebagai alternatif dari penulisan CSS secara manual.',
    'A component and grid toolkit for building consistent layouts.': 'Toolkit komponen dan grid untuk membangun layout yang konsisten.',
    'Timeline-based motion and scroll-triggered animation with ScrollTrigger.': 'Animasi berbasis timeline dan pemicu scroll menggunakan ScrollTrigger.',
    'Server-side scripting for dynamic web pages and form-driven projects.': 'Scripting sisi server untuk halaman web dinamis dan proyek berbasis formulir.',
    'A PHP framework for structured routing, application logic and server-rendered experiences.': 'Framework PHP untuk routing terstruktur, logika aplikasi, dan pengalaman yang dirender di server.',
    'JavaScript runtime for tooling and server-side development.': 'Runtime JavaScript untuk tooling dan pengembangan sisi server.',
    'A common interface pattern for exchanging data between services.': 'Pola antarmuka umum untuk pertukaran data antar layanan.',
    'Small tools, programming exercises and experiments outside the browser.': 'Tools sederhana, latihan pemrograman, dan eksperimen di luar browser.',
    'Programming fundamentals and Arduino-based hardware experiments.': 'Dasar-dasar pemrograman dan eksperimen perangkat keras berbasis Arduino.',
    'Query language used to read, organize and update relational data.': 'Bahasa kueri untuk membaca, mengatur, dan memperbarui data relasional.',
    'Relational database commonly paired with PHP and Laravel.': 'Basis data relasional yang umum digunakan bersama PHP dan Laravel.',
    'Relational database for structured application data.': 'Basis data relasional untuk data aplikasi yang terstruktur.',
    'Lightweight relational database suited to local and embedded projects.': 'Basis data relasional ringan untuk proyek lokal dan embedded.',
    'Document-oriented data storage for flexible records.': 'Penyimpanan data berorientasi dokumen untuk struktur data yang fleksibel.',
    'Pointer-driven simulation, particles and generative drawing without a framework.': 'Simulasi berbasis pointer, partikel, dan gambar generatif tanpa framework.',
    'Browser-generated sound using oscillators, scheduling and audio nodes.': 'Suara yang dihasilkan browser menggunakan osilator, penjadwalan, dan node audio.',
    'Scalable vector shapes for icons, diagrams and interface details.': 'Bentuk vektor yang dapat diskalakan untuk ikon, diagram, dan detail antarmuka.',
    'A JavaScript library for real-time 3D graphics in the browser.': 'Library JavaScript untuk grafis 3D real-time di browser.',
    'Low-level browser graphics API for accelerated visual experiments.': 'Browser Graphics API tingkat rendah untuk eksperimen visual yang dipercepat.',
    'Layout, hierarchy and spacing decided before implementation.': 'Layout, hierarki, dan jarak yang ditentukan sebelum implementasi.',
    'A deliberate type scale pairing expressive display type with readable body copy.': 'Skala tipografi yang memadukan teks display ekspresif dengan teks isi yang mudah dibaca.',
    'Interface exploration, wireframes and visual direction.': 'Eksplorasi antarmuka, wireframe, dan arahan visual.',
    'Keyboard navigation, semantic structure, contrast and reduced-motion support.': 'Navigasi keyboard, struktur semantik, kontras, dan dukungan reduced motion.',
    'Layouts that adapt to different viewport sizes and input methods.': 'Layout yang menyesuaikan berbagai ukuran viewport dan metode input.',
    'Version control for tracking project changes.': 'Version control untuk melacak perubahan proyek.',
    'Code hosting, collaboration and static-site deployment.': 'Hosting kode, kolaborasi, dan deployment situs statis.',
    'Daily editor for writing, testing and debugging code.': 'Editor harian untuk menulis, menguji, dan melakukan debugging kode.',
    'A fast development server and frontend build tool.': 'Development server dan build tool frontend yang cepat.',
    'Browser inspection, responsive testing and performance debugging.': 'Inspeksi browser, pengujian responsif, dan debugging performa.',
    'AI as an assistant for speed; every result is reviewed, tested and corrected by hand.': 'AI sebagai asisten untuk mempercepat pekerjaan; setiap hasil tetap ditinjau, diuji, dan diperbaiki secara manual.',
    'Experience': 'Pengalaman', 'Example: ': 'Contoh: ',
    'SoftSpace and Masjid Al-Qalam': 'SoftSpace dan Masjid Al-Qalam',
    'SoftSpace design system': 'Sistem desain SoftSpace',
    'SoftSpace and Arunika Perfume': 'SoftSpace dan Arunika Perfume',
    'Swarm Simulation in the Lab': 'Simulasi Kawanan di Lab',
    'Sound Grid in the Lab': 'Grid Suara di Lab',
    'SoftSpace profile': 'Profil SoftSpace',

    // Services, process and projects
    'From a clear brief to a considered build.': 'Dari brief yang jelas menjadi karya yang matang.',
    '01 / BUILD': '01 / MEMBANGUN', 'Website Development': 'Pengembangan Website',
    'Landing pages': 'Landing page', 'Company profile websites': 'Website profil perusahaan',
    'Personal portfolios': 'Portofolio personal', 'Product and service showcases': 'Etalase produk dan layanan',
    '02 / SHAPE': '02 / MERANCANG', 'Interface & UI Design': 'Desain UI & Antarmuka',
    'Website layout direction': 'Arahan layout website', 'Visual hierarchy and typography': 'Hierarki visual dan tipografi',
    '03 / EXPLORE': '03 / BEREKSPLORASI', 'Creative Web Experience': 'Pengalaman Web Kreatif',
    'Canvas-based visuals': 'Visual berbasis Canvas', 'Purposeful motion and transitions': 'Animasi dan transisi yang terarah',
    'PROCESS': 'PROSES', 'Our approach': 'Pendekatan Kami',
    'Discover': 'Temukan', 'Understand the goal, audience and real problem to solve.': 'Pahami tujuan, audiens, dan masalah nyata yang perlu diselesaikan.',
    'Shape': 'Bentuk', 'Set the structure, content direction and visual language.': 'Tentukan struktur, arah konten, dan bahasa visual.',
    'Build': 'Bangun', 'Develop the interface, interactions and responsive behaviour.': 'Kembangkan antarmuka, interaksi, dan perilaku responsif.',
    'Refine': 'Sempurnakan', 'Test, review and prepare the experience for launch.': 'Uji, tinjau, dan siapkan pengalaman untuk diluncurkan.',
    'Selected Work': 'Karya Pilihan',
    'Built with intent. Documented honestly.': 'Dibangun dengan tujuan. Didokumentasikan dengan jujur.',
    '05 selected projects': '05 proyek pilihan',
    'All': 'Semua', 'Portfolio': 'Portofolio', 'E-commerce': 'E-commerce', 'Website': 'Website',
    'In progress': 'Sedang dikerjakan', 'Demo build': 'Versi demo',
    '2024 · first public build': '2024 · karya publik pertama', '2025 · coursework': '2025 · tugas pembelajaran',
    'A static HTML and CSS site built for BQ City in February 2024.': 'Situs statis HTML dan CSS yang dibuat untuk BQ City pada Februari 2024.',
    'A car catalog website built as a coursework brief in September 2025.': 'Website katalog mobil yang dibuat sebagai tugas pembelajaran pada September 2025.',
    'A prayer-schedule page built with HTML, CSS and JavaScript in November 2025.': 'Halaman jadwal salat yang dibuat dengan HTML, CSS, dan JavaScript pada November 2025.',
    'Challenge': 'Tantangan', 'Approach': 'Pendekatan', 'Outcome': 'Hasil',
    'Preview': 'Pratinjau', 'Live site': 'Situs aktif', 'Source': 'Kode sumber',
    'Details': 'Detail', 'Hide details': 'Sembunyikan detail',
    ' (opens in a new tab)': ' (terbuka di tab baru)',

    // Journey generated content
    'Owner-confirmed': 'Dikonfirmasi pemilik',
    'Learning the foundations': 'Mempelajari dasar-dasar',
    'Started with HTML and CSS, then JavaScript. No public repository from this year exists, so this entry records the start without attaching a project to it.': 'Memulai dengan HTML dan CSS, lalu JavaScript. Tidak ada repositori publik dari tahun ini, jadi catatan ini hanya menandai awal perjalanan tanpa mengaitkannya dengan proyek tertentu.',
    '7 commits · HTML, CSS': '7 commit · HTML, CSS',
    'Feb — Aug 2025 · Practice': 'Feb — Agu 2025 · Latihan',
    'Deliberate exercises': 'Latihan terarah',
    'Small builds to isolate fundamentals: HTML basics, a personal profile card and responsive card layouts. Alongside them, Arduino experiments in C++ with LEDs, an LCD and an ultrasonic sensor.': 'Proyek kecil untuk memperkuat dasar: HTML, kartu profil personal, dan layout kartu responsif. Di saat yang sama, bereksperimen dengan Arduino menggunakan C++, LED, LCD, dan sensor ultrasonik.',
    'Catalogs and a prayer schedule': 'Katalog dan jadwal salat',
    'A portfolio and a coding camp': 'Portofolio dan coding camp',
    'Built a personal portfolio over 23 commits, made kicau-cing, and completed a RevoU Coding Camp mini project in JavaScript, CSS and HTML.': 'Membangun portofolio personal melalui 23 commit, membuat kicau-cing, dan menyelesaikan mini project RevoU Coding Camp menggunakan JavaScript, CSS, dan HTML.',
    'Nov 2026 · Current': 'Nov 2026 · Saat ini',
    'SoftSpace V2': 'SoftSpace V2',

    // Contact and FAQ
    'Have a project in mind?': 'Punya proyek dalam pikiran?',
    'Topic (optional)': 'Topik (opsional)', 'Project type': 'Jenis proyek',
    'Not sure yet': 'Belum yakin', 'Website development': 'Pengembangan website',
    'Creative web experience': 'Pengalaman web kreatif', 'Collaboration': 'Kolaborasi',
    'Budget range (optional)': 'Kisaran anggaran (opsional)', 'Not decided': 'Belum ditentukan',
    'Under Rp1.000.000': 'Di bawah Rp1.000.000', 'Above Rp5.000.000': 'Di atas Rp5.000.000',
    'Preferred timeline (optional)': 'Target waktu (opsional)',
    'Name': 'Nama', 'Email': 'Email', 'Message': 'Pesan', 'Leave empty': 'Biarkan kosong',
    'Send message': 'Kirim pesan', 'Sending...': 'Mengirim...',
    'Enter your name.': 'Masukkan nama kamu.',
    'Enter a valid email address, like name@example.com.': 'Masukkan alamat email yang valid, misalnya nama@example.com.',
    'Write at least 10 characters so I know how to help.': 'Tulis minimal 10 karakter agar saya tahu bagaimana membantu.',
    'Fix the marked fields and send again.': 'Perbaiki kolom yang ditandai, lalu kirim kembali.',
    'Sending your message...': 'Pesan sedang dikirim...',
    'FAQ': 'FAQ', 'Before we begin': 'Sebelum memulai',
    'What kind of websites can SoftSpace build?': 'Jenis website apa yang dapat dibuat SoftSpace?',
    'Can the design follow an existing brand?': 'Apakah desain dapat mengikuti brand yang sudah ada?',
    'Yes. Existing logos, colors and brand direction can be used as the starting point. The interface is then shaped around the content and goals.': 'Bisa. Logo, warna, dan arahan brand yang sudah ada dapat menjadi titik awal. Antarmuka kemudian disusun berdasarkan konten dan tujuan.',
    'How does a project usually start?': 'Bagaimana sebuah proyek biasanya dimulai?',
    'Send a short brief using the inquiry form. We can clarify the audience, pages, features, references and priorities before defining the scope.': 'Kirim brief singkat melalui formulir pertanyaan proyek. Kita dapat memperjelas audiens, halaman, fitur, referensi, dan prioritas sebelum menentukan ruang lingkup.',
    'Can I request revisions?': 'Apakah saya bisa meminta revisi?',
    'Revision rounds and what they cover are agreed in the project scope before development begins.': 'Jumlah putaran revisi dan cakupannya disepakati dalam ruang lingkup proyek sebelum pengembangan dimulai.',
    'Do you provide maintenance after launch?': 'Apakah tersedia maintenance setelah website diluncurkan?',
    'Suggest an experiment': 'Usulkan eksperimen',

    // Lab page and workbench
    'Back to portfolio': 'Kembali ke portofolio',
    'SoftSpace Lab': 'SoftSpace Lab',
    'Creative Lab': 'Lab Kreatif',
    'A playground for': 'Ruang untuk',
    'motion, sound & code.': 'gerak, suara, & kode.',
    'Enter the Lab': 'Masuk ke Lab',
    'Canvas 2D · Physics': 'Canvas 2D · Fisika',
    'Lab /': 'Lab /',
    'Experiments in motion, sound & code.': 'Eksperimen dalam gerak, suara, dan kode.',
    '10 experiments': '10 eksperimen', 'Canvas 2D': 'Canvas 2D', 'Creative coding': 'Creative coding',
    'Web Audio API': 'Web Audio API', 'Sandboxed iframe': 'Iframe terisolasi', 'Pointer interactive': 'Interaktif dengan pointer',
    'Select experiment': 'Pilih eksperimen', 'Everything runs locally.': 'Semua berjalan secara lokal.',
    'Select experiment': 'Pilih eksperimen', 'Lab experiments': 'Eksperimen Lab',
    'Swarm Simulation': 'Simulasi Kawanan', 'Sound Grid': 'Grid Suara', 'Code Playground': 'Arena Kode',
    'Gravity Playground': 'Arena Gravitasi', 'Generative Art': 'Seni Generatif',
    'Wave Interference': 'Interferensi Gelombang', 'Digital Terrain': 'Bentang Digital',
    'Type in Motion': 'Tipografi Bergerak', 'Color Laboratory': 'Laboratorium Warna', 'Sound Visualizer': 'Visualisator Suara',
    'Canvas 2D · Boids': 'Canvas 2D · Boids', 'Web Audio · Sequencer': 'Web Audio · Sequencer',
    'HTML · CSS sandbox': 'Sandbox HTML · CSS', 'Canvas · Physics': 'Canvas · Fisika',
    'Procedural drawing': 'Gambar prosedural', 'Canvas · Oscillation': 'Canvas · Osilasi',
    'Procedural landscape': 'Lanskap prosedural', 'Canvas · Typography': 'Canvas · Tipografi',
    'Color systems': 'Sistem warna', 'Web Audio · Canvas': 'Web Audio · Canvas',
    'Lab / ': 'Lab / ', 'Running': 'Berjalan', 'Paused': 'Dijeda', 'Pause': 'Jeda', 'Play': 'Putar',
    'Move / drag to attract': 'Gerakkan / seret untuk menarik', 'Click to ripple': 'Klik untuk membuat riak',
    '90 boids': '90 partikel', 'C5': 'C5', 'A4': 'A4', 'G4': 'G4', 'E4': 'E4',
    'Markup': 'Markup', 'Styles': 'Gaya', 'Ready': 'Siap',
    'Move to pull · click to place a gravity well · right-click to remove': 'Gerakkan untuk menarik · klik untuk menempatkan pusat gravitasi · klik kanan untuk menghapus',
    'Physics / 2D': 'Fisika / 2D', '80 bodies': '80 objek',
    'Move to bend the field · click to reseed the composition': 'Gerakkan untuk membelokkan medan · klik untuk membuat komposisi baru',
    'Generative / 01': 'Generatif / 01', 'Flow field': 'Medan aliran',
    'Click anywhere to add a wave source · clear to start over': 'Klik di mana saja untuk menambah sumber gelombang · hapus untuk memulai ulang',
    'Wave system': 'Sistem gelombang', 'Live interference': 'Interferensi langsung',
    'Move to shift the depth · click to regenerate the landscape': 'Gerakkan untuk menggeser kedalaman · klik untuk membuat ulang lanskap',
    'Terrain / 2D': 'Bentang / 2D', '4 layers': '4 lapisan',
    'Type / Motion': 'Tipografi / Gerak', 'Variable position': 'Posisi variabel',
    'Move to tune the palette · click a swatch to copy its HEX': 'Gerakkan untuk mengatur palet · klik swatch untuk menyalin kode HEX',
    'Color / HSL': 'Warna / HSL', 'Hue 210°': 'Corak 210°',
    'Audio off': 'Audio mati', 'Presets': 'Preset', 'Calm': 'Tenang', 'Dense': 'Padat', 'Dynamic': 'Dinamis',
    'Count': 'Jumlah', 'Speed': 'Kecepatan', 'Reset': 'Atur ulang', 'Start': 'Mulai', 'Clear': 'Hapus',
    'Step': 'Langkah', 'Tempo': 'Tempo', 'Volume': 'Volume', 'Rhythm': 'Ritme',
    'Pulse': 'Denyut', 'Arp': 'Arpeggio', 'Sparse': 'Jarang',
    'Audio is off. Press Start or toggle a cell to enable sound.': 'Audio mati. Tekan Mulai atau aktifkan salah satu sel untuk menyalakan suara.',
    'Reset code': 'Atur ulang kode', 'Fullscreen preview': 'Pratinjau layar penuh',
    'Sandbox': 'Sandbox', 'scripts off': 'skrip nonaktif', 'Debounce': 'Debounce',
    'The preview is a sandboxed iframe. Scripts are disabled; only HTML and CSS are rendered.': 'Pratinjau menggunakan iframe terisolasi. Skrip dinonaktifkan; hanya HTML dan CSS yang ditampilkan.',
    'Reset field': 'Atur ulang medan', 'Trails: On': 'Jejak: Aktif', 'Trails: Off': 'Jejak: Nonaktif',
    'Gravity': 'Gravitasi', 'A live particle field with movable attractors. Click to place up to five gravity wells; right-click to remove the most recent. Adjust gravity and toggle trails to change the motion.': 'Medan partikel langsung dengan titik penarik yang dapat dipindahkan. Klik untuk menempatkan hingga lima pusat gravitasi; klik kanan untuk menghapus yang terakhir. Atur gravitasi dan jejak untuk mengubah gerakan.',
    'New seed': 'Seed baru', 'Mode': 'Mode', 'Flow': 'Aliran', 'Orbit': 'Orbit', 'Bloom': 'Mekar',
    'Restore sources': 'Pulihkan sumber', 'Clear sources': 'Hapus sumber',
    'Regenerate terrain': 'Buat ulang bentang',
    'Reset type': 'Atur ulang tipografi', 'Next phrase': 'Frasa berikutnya',
    'Reset palette': 'Atur ulang palet', 'Surprise me': 'Beri kejutan', 'Copy selected HEX': 'Salin HEX terpilih',
    'Mode: Radial': 'Mode: Radial', 'Mode: Waveform': 'Mode: Waveform', 'Start audio': 'Mulai audio', 'Stop audio': 'Hentikan audio',
    'Engine': 'Mesin', 'State': 'Status', 'SoftSpace Lab · 2026': 'SoftSpace Lab · 2026',
    'Suggest an experiment': 'Usulkan eksperimen',
    'Step sequencer, four notes by eight steps': 'Sequencer langkah, empat nada dengan delapan langkah',
    'Live preview of the HTML and CSS you write. Scripts are disabled.': 'Pratinjau langsung HTML dan CSS yang kamu tulis. Skrip dinonaktifkan.',
    'Particles falling and responding to pointer forces': 'Partikel jatuh dan merespons gaya pointer',
    'Procedurally generated flowing line artwork': 'Karya garis mengalir yang dibuat secara prosedural',
    'Animated wave interference patterns': 'Pola interferensi gelombang bergerak',
    'Layered procedural digital terrain landscape': 'Lanskap bentang digital prosedural berlapis',
    'Large responsive typography moving around the pointer': 'Tipografi responsif besar yang bergerak mengikuti pointer',
    'Interactive color palette laboratory responding to pointer position': 'Laboratorium palet warna interaktif yang merespons posisi pointer',
    'Animated sound waveform visualizer, with optional generated tone': 'Visualisator gelombang suara bergerak dengan nada sintetis opsional',

    // Lab runtime statuses and controls
    'Audio is on. Press Start to play the loop.': 'Audio aktif. Tekan Mulai untuk memutar pola.',
    'Web Audio is not supported in this browser.': 'Web Audio tidak didukung di browser ini.',
    'Playing at': 'Berjalan pada',
    'Stopped.': 'Dihentikan.', 'Pattern cleared.': 'Pola dihapus.',
    'Pattern cleared while playing.': 'Pola dihapus saat sedang diputar.',
    'Press Start to play.': 'Tekan Mulai untuk memutar.',
    'Audio is off. Press Start or toggle a cell to enable sound.': 'Audio mati. Tekan Mulai atau aktifkan salah satu sel untuk menyalakan suara.',
    'Scripts off': 'Skrip nonaktif', 'Starter code restored. The preview updated immediately.': 'Kode awal dipulihkan. Pratinjau langsung diperbarui.',
    'Fullscreen preview could not start in this browser.': 'Pratinjau layar penuh tidak dapat dijalankan di browser ini.',
    'Fullscreen is not supported in this browser.': 'Layar penuh tidak didukung di browser ini.',
    'Fullscreen could not start in this browser.': 'Mode layar penuh tidak dapat dimulai di browser ini.',
    'Exit preview': 'Keluar dari pratinjau',
    'Audio could not start. Check browser audio permissions.': 'Audio tidak dapat dimulai. Periksa izin audio browser.',
    'Audio could not start.': 'Audio tidak dapat dimulai.',
    'Select a swatch to read its value': 'Pilih swatch untuk melihat nilainya',
    'Color copied': 'Warna disalin', 'New phrase': 'Frasa baru', 'New palette': 'Palet baru',
    'Reset': 'Atur ulang', 'Reset field': 'Atur ulang medan',
    'Audio live': 'Audio aktif', 'Synthetic signal': 'Sinyal sintetis', 'Live preview': 'Pratinjau langsung',
    'COMPOSITION /': 'KOMPOSISI /', 'FIELD / GRAVITY · CLICK TO ADD A WELL': 'MEDAN / GRAVITASI · KLIK UNTUK MENAMBAH PUSAT',
    'SIGNAL LIVE': 'SINYAL AKTIF', 'SIGNAL / IDLE': 'SINYAL / SIAGA',
    'RADIAL MODE': 'MODE RADIAL', 'WEB AUDIO / FREQUENCY DATA': 'WEB AUDIO / DATA FREKUENSI',
    'No active wave sources': 'Tidak ada sumber gelombang aktif',
    'CLICK ANYWHERE TO ADD A SOURCE': 'KLIK DI MANA SAJA UNTUK MENAMBAH SUMBER',
    'No sources · click to add': 'Belum ada sumber · klik untuk menambahkan',
    '4 depth layers · live': '4 lapisan kedalaman · aktif',
    'phrase': 'frasa', 'paths': 'jalur', 'bodies': 'objek', 'wells': 'pusat gravitasi',
    'wave sources': 'sumber gelombang', 'active source': 'sumber aktif', 'active sources': 'sumber aktif',
    'copied': 'disalin', 'composition': 'komposisi',
    "Hi Fadil, I'd like to build a website. Here's what I need:\n\n": "Halo Fadil, saya ingin membuat website. Berikut kebutuhan saya:\n\n",
    "Hi Fadil, I'd like to discuss a web app. Here's what it should do:\n\n": "Halo Fadil, saya ingin mendiskusikan web app. Berikut fungsi yang saya butuhkan:\n\n",
    "Hi Fadil, I need help with UI design. Here's the project:\n\n": "Halo Fadil, saya membutuhkan bantuan desain UI. Berikut proyeknya:\n\n",
    "Hi Fadil, just saying hi! ": "Halo Fadil, sekadar menyapa! ",
    'Resume': 'Lanjutkan',
    'Still loading. If nothing appears, open the site in a new tab.': 'Masih memuat. Jika tidak muncul, buka situs di tab baru.',
    'Not sure yet': 'Belum yakin',
    'E-commerce': 'E-commerce',
    'Move to explore': 'Gerakkan pointer untuk menjelajah',
    'No active wave sources': 'Tidak ada sumber gelombang aktif',
    'No sources · click to add': 'Belum ada sumber · klik untuk menambahkan',
    '4 depth layers · live': '4 lapisan kedalaman · aktif',
    'Audio could not start. Check browser audio permissions.': 'Audio tidak dapat dimulai. Periksa izin audio browser.',

    // Home 2.0
    '(milestone)': '(tonggak)',
    '(opens in a new tab)': '(terbuka di tab baru)',
    '. If that address is wrong, send the brief again.': '. Kalau alamat itu salah, kirim ulang brief-nya.',
    'Black and white photo of Muhamad Fadil leaning back on an inflatable float in the water': 'Foto hitam putih Muhamad Fadil bersandar di pelampung di atas air',
    'An interactive field of moving nodes and connections. Move the pointer to shift the field and click to send a ripple through it.': 'Medan interaktif berisi titik dan garis yang bergerak. Gerakkan pointer untuk menggeser medan dan klik untuk mengirim riak.',
    'Interactive SoftSpace field. Move the pointer to shift the network and click to send a ripple.': 'Medan interaktif SoftSpace. Gerakkan pointer untuk menggeser jaringan dan klik untuk mengirim riak.',
    'Case study sections': 'Bagian studi kasus',
    'More from SoftSpace': 'Lainnya dari SoftSpace',
    'Next note': 'Catatan berikutnya',
    'Filter selected work': 'Saring karya pilihan',
    'Skill experience legend': 'Keterangan tingkat pengalaman',
    'Live project preview': 'Pratinjau proyek langsung',
    'e.g. next month, or flexible': 'mis. bulan depan, atau fleksibel',
    'A CSS exercise that grew into a page with articles and a working calculator.': 'Latihan CSS yang tumbuh menjadi halaman dengan artikel dan kalkulator yang berfungsi.',
    'A five-page travel site for Indonesia that ends in a trip you can print.': 'Situs wisata Indonesia lima halaman yang berujung pada rencana perjalanan siap cetak.',
    'A four-role prototype for school certification programmes. All data is sample data.': 'Prototipe empat peran untuk program sertifikasi sekolah. Semua datanya data contoh.',
    'A perfume shop for people who know the mood but not the name.': 'Toko parfum untuk orang yang tahu suasananya, tapi tidak tahu namanya.',
    'A property landing page that gets to the listings in one scroll.': 'Landing page properti yang sampai ke daftar rumah dalam satu guliran.',
    'A record of what I actually shipped, in order. Dates come from public repository activity, not from estimates. Filled markers are milestones.': 'Catatan tentang apa yang benar-benar saya rilis, berurutan. Tanggalnya diambil dari aktivitas repositori publik, bukan perkiraan. Penanda berisi adalah tonggak.',
    'A short written summary of each change': 'Ringkasan tertulis singkat untuk setiap perubahan',
    'A site built from scratch for your content, fast to load and simple to host.': 'Situs yang dibangun dari nol untuk kontenmu, cepat dimuat dan mudah di-hosting.',
    'A trip planner with no server behind it': 'Perencana perjalanan tanpa server di belakangnya',
    'A website is a promise about how you treat people. If the form does not send, the page should say so. If a number is invented, it should not be there. Beauty comes easier once those are settled.': 'Situs web adalah janji tentang caramu memperlakukan orang. Kalau formulir gagal terkirim, halamannya harus bilang begitu. Kalau sebuah angka dikarang, angka itu tidak seharusnya ada. Keindahan lebih mudah datang setelah itu beres.',
    'A working browser prototype': 'Prototipe browser yang berfungsi',
    'AI-assisted workflow': 'Alur kerja berbantuan AI',
    'Accessibility': 'Aksesibilitas',
    'Agree the pages, content and goal': 'Menyepakati halaman, konten, dan tujuan',
    'Agree what is covered and how often': 'Menyepakati cakupan dan frekuensinya',
    'All field notes': 'Semua catatan',
    'April to June 2026': 'April sampai Juni 2026',
    'Are the projects on this site client work?': 'Apakah proyek di situs ini pekerjaan klien?',
    'August to November 2025': 'Agustus sampai November 2025',
    'Before you write.': 'Sebelum menulis.',
    'Behind the Build': 'Di Balik Pembuatan',
    'Best for a quick question': 'Cocok untuk pertanyaan singkat',
    'Best for files and detail': 'Cocok untuk berkas dan detail',
    'Broken link, form and layout fixes': 'Perbaikan tautan rusak, formulir, dan tata letak',
    'Build and review in the browser': 'Membangun dan meninjau di browser',
    'Canvas simulations and browser sound': 'Simulasi Canvas dan suara di browser',
    'Care for a site that is already live, whether or not SoftSpace built it.': 'Perawatan untuk situs yang sudah tayang, entah dibuat SoftSpace atau bukan.',
    'Code': 'Kode',
    'Code you can embed in an existing site': 'Kode yang bisa disematkan di situs yang sudah ada',
    'Color': 'Warna',
    'Common questions, answered plainly. Anything missing can go in the brief.': 'Pertanyaan umum, dijawab apa adanya. Yang belum terjawab bisa ditulis di brief.',
    'Contact or inquiry form, tested end to end': 'Formulir kontak atau permintaan, diuji dari awal sampai akhir',
    'Content and image updates': 'Pembaruan konten dan gambar',
    'Copy brief': 'Salin brief',
    'Creative Web Experiences': 'Pengalaman Web Kreatif',
    'Cursor': 'Kursor',
    'Cursor Studies': 'Studi Kursor',
    'December 2026': 'Desember 2026',
    'Design Exploration': 'Eksplorasi Desain',
    'Design the key screens': 'Merancang layar utama',
    'E-commerce demo, 2026': 'Demo e-commerce, 2026',
    'Earlier and smaller': 'Lebih awal dan lebih kecil',
    'February 2024': 'Februari 2024',
    'February to August 2025': 'Februari sampai Agustus 2025',
    'Field Notes': 'Catatan Lapangan',
    'Figma, to design before building': 'Figma, untuk merancang sebelum membangun',
    'First website published': 'Situs web pertama terbit',
    'Fit it to the page and check performance': 'Menyesuaikannya dengan halaman dan memeriksa performa',
    'Five projects, each with its brief, decisions and limits written down. Demos are called demos.': 'Lima proyek, masing-masing lengkap dengan brief, keputusan, dan batasannya. Demo disebut demo.',
    'For campaigns, launches and portfolios. Try the Lab for a sense of range.': 'Untuk kampanye, peluncuran, dan portofolio. Coba Lab untuk melihat ragamnya.',
    'For landing pages, company profiles, portfolios and product showcases.': 'Untuk landing page, profil perusahaan, portofolio, dan etalase produk.',
    'For new pages, or an existing site that has become hard to use.': 'Untuk halaman baru, atau situs lama yang sudah sulit dipakai.',
    'Founder': 'Pendiri',
    'Four ways to work together. You talk directly to the person doing the work, from the first message to launch.': 'Empat cara bekerja sama. Kamu berbicara langsung dengan orang yang mengerjakannya, dari pesan pertama sampai peluncuran.',
    'From pages to decisions': 'Dari halaman ke keputusan',
    'Generative': 'Generatif',
    'Health app landing page, 2026': 'Landing page aplikasi kesehatan, 2026',
    'How JelajahNusa takes a visitor from curiosity to a printable plan, and stays honest about what it cannot do.': 'Cara JelajahNusa membawa pengunjung dari rasa ingin tahu ke rencana siap cetak, dan tetap jujur tentang keterbatasannya.',
    'How it runs': 'Cara kerjanya',
    'How much does a website cost?': 'Berapa biaya membuat situs web?',
    'I am still early in this, and I would rather show you the work than round it up. Most of what follows links to something you can open.': 'Saya masih di tahap awal, dan saya lebih suka menunjukkan karyanya daripada membesar-besarkannya. Sebagian besar isi di bawah ini tertaut ke sesuatu yang bisa kamu buka.',
    'I read your brief and reply by email.': 'Saya membaca brief-mu dan membalas lewat email.',
    'I started with HTML and CSS in 2023 and published my first website, for a mosque in BQ City, in February 2024.': 'Saya mulai dengan HTML dan CSS pada 2023 dan menerbitkan situs web pertama saya, untuk sebuah masjid di BQ City, pada Februari 2024.',
    'I\'m Muhamad Fadil. I learn by finishing things.': 'Saya Muhamad Fadil. Saya belajar dengan menyelesaikan sesuatu.',
    'Independent digital studio by Muhamad Fadil': 'Studio digital independen oleh Muhamad Fadil',
    'Instagram message': 'Pesan Instagram',
    'Interactive pieces that give a page its own character and still respect the visitor.': 'Bagian interaktif yang memberi halaman karakternya sendiri dan tetap menghargai pengunjung.',
    'Interfaces that explain their own decisions': 'Antarmuka yang menjelaskan keputusannya sendiri',
    'Interference at one sixteenth of the pixels': 'Interferensi dengan seperenam belas piksel',
    'It depends on the number of pages, the design work and any special features. Choose a budget range in the form, or leave it undecided, and you will get a scope and price to agree on before work begins.': 'Tergantung jumlah halaman, pekerjaan desain, dan fitur khusus. Pilih kisaran anggaran di formulir, atau biarkan belum ditentukan, dan kamu akan menerima cakupan serta harga untuk disepakati sebelum pekerjaan dimulai.',
    'Key screens for phone and desktop': 'Layar utama untuk ponsel dan desktop',
    'Keyboard and reduced-motion support': 'Dukungan keyboard dan gerak yang dikurangi',
    'Landing pages, company profiles, personal portfolios and product or service showcases are the main focus. Projects that need accounts, payments or a database can be discussed, but the case studies here are all frontend work.': 'Fokus utamanya landing page, profil perusahaan, portofolio pribadi, dan etalase produk atau layanan. Proyek yang butuh akun, pembayaran, atau basis data bisa didiskusikan, tetapi semua studi kasus di sini adalah pekerjaan frontend.',
    'Layouts that read like a printed page': 'Tata letak yang terbaca seperti halaman cetak',
    'Longer briefs, more pages': 'Brief lebih panjang, halaman lebih banyak',
    'Map who arrives and what they need': 'Memetakan siapa yang datang dan apa kebutuhannya',
    'Masjid Al-Qalam, an HTML and CSS site for BQ City, committed end to end in one day. It is the earliest verified public build.': 'Masjid Al-Qalam, situs HTML dan CSS untuk BQ City, selesai di-commit dalam satu hari. Ini karya publik paling awal yang bisa diverifikasi.',
    'Matching families with caregivers, and showing the reasons behind every score.': 'Mencocokkan keluarga dengan pengasuh, dan menunjukkan alasan di balik setiap skor.',
    'Most are concepts, coursework or competition pieces, and each case study says which. Where a demo shows customer numbers or reviews, those are sample text.': 'Sebagian besar konsep, tugas belajar, atau karya lomba, dan setiap studi kasus menyebutkannya. Kalau sebuah demo menampilkan jumlah pelanggan atau ulasan, itu teks contoh.',
    'Motion that responds to a hand, not a timer': 'Gerak yang merespons tangan, bukan pengatur waktu',
    'Motion, canvas or sound with a clear purpose': 'Gerak, canvas, atau suara dengan tujuan yang jelas',
    'Moved from exercises to small applications: a product catalog with JavaScript, a car catalog, and a prayer-time page.': 'Beranjak dari latihan ke aplikasi kecil: katalog produk dengan JavaScript, katalog mobil, dan halaman jadwal salat.',
    'Muhamad Fadil, off the clock': 'Muhamad Fadil, di luar jam kerja',
    'Notes': 'Catatan',
    'Notes for whoever builds it': 'Catatan untuk siapa pun yang membangunnya',
    'Notes from CareConnect on ranking people carefully, and why a high number should not always win.': 'Catatan dari CareConnect tentang mengurutkan orang dengan hati-hati, dan mengapa angka tinggi tidak harus selalu menang.',
    'NusaProperti was rebuilt around its listings, and CareConnect centered on logic: scoring a match and explaining the result.': 'NusaProperti dibangun ulang dengan daftar rumah sebagai pusatnya, dan CareConnect berfokus pada logika: menilai kecocokan lalu menjelaskan hasilnya.',
    'October to November 2026': 'Oktober sampai November 2026',
    'Open Instagram messages': 'Buka pesan Instagram',
    'Open Jadwal Sholat': 'Buka Jadwal Sholat',
    'Open Katalog Mobil': 'Buka Katalog Mobil',
    'Open Masjid Al-Qalam': 'Buka Masjid Al-Qalam',
    'Open the Lab': 'Buka Lab',
    'PHP, Laravel and SQL, to go beyond the frontend': 'PHP, Laravel, dan SQL, untuk melangkah lebih jauh dari frontend',
    'Page flow and wireframes': 'Alur halaman dan wireframe',
    'Page structure and interface decisions made before anyone writes code.': 'Struktur halaman dan keputusan antarmuka yang dibuat sebelum ada yang menulis kode.',
    'Performance and accessibility checks': 'Pemeriksaan performa dan aksesibilitas',
    'Physics': 'Fisika',
    'Pick one idea worth playing with': 'Memilih satu ide yang layak dimainkan',
    'Preview live': 'Lihat pratinjau',
    'Project repositories': 'Repositori proyek',
    'Property website, 2026': 'Situs properti, 2026',
    'Prototype it quickly': 'Membuat prototipe dengan cepat',
    'Put the reasons next to the score': 'Letakkan alasan di samping skornya',
    'Read case study': 'Baca studi kasus',
    'Refine from your feedback': 'Menyempurnakan dari masukanmu',
    'Report what changed and what is next': 'Melaporkan perubahan dan langkah berikutnya',
    'Responsive UI': 'UI responsif',
    'Responsive pages in HTML, CSS and JavaScript': 'Halaman responsif dengan HTML, CSS, dan JavaScript',
    'Review a layout direction': 'Meninjau arah tata letak',
    'Review the site and its hosting': 'Meninjau situs dan hosting-nya',
    'Scope and length are agreed for each site.': 'Cakupan dan durasinya disepakati untuk tiap situs.',
    'Search and social sharing basics': 'Dasar pencarian dan berbagi di media sosial',
    'Send another brief': 'Kirim brief lain',
    'Send brief': 'Kirim brief',
    'Send with WhatsApp': 'Kirim lewat WhatsApp',
    'Send with email': 'Kirim lewat email',
    'Short write-ups based on real code from this studio.': 'Tulisan pendek berdasarkan kode nyata dari studio ini.',
    'Since then I have wired up Arduino sensors, built product catalogues, designed a travel site and prototyped a way to match families with caregivers. SoftSpace is the name I put on that work in 2026, and the place where I take on projects for other people.': 'Sejak itu saya merangkai sensor Arduino, membangun katalog produk, merancang situs wisata, dan membuat prototipe untuk mencocokkan keluarga dengan pengasuh. SoftSpace adalah nama yang saya berikan pada karya itu di tahun 2026, sekaligus tempat saya menerima proyek untuk orang lain.',
    'Sketch the structure without styling': 'Membuat sketsa struktur tanpa gaya',
    'SoftSpace goes online': 'SoftSpace mulai tayang',
    'Something else': 'Hal lain',
    'Sound': 'Suara',
    'Source files and a published site': 'Berkas sumber dan situs yang sudah terbit',
    'Start a creative brief': 'Mulai brief kreatif',
    'Start a design brief': 'Mulai brief desain',
    'Start a maintenance brief': 'Mulai brief perawatan',
    'Start a project brief': 'Mulai brief proyek',
    'Start a website brief': 'Mulai brief situs web',
    'Start date confirmed by Muhamad Fadil': 'Tanggal mulai dikonfirmasi oleh Muhamad Fadil',
    'Tell me about it': 'Ceritakan',
    'Tell me what you are trying to make, what is not working yet, or where you need a second perspective. A few honest sentences are enough to start.': 'Ceritakan apa yang ingin kamu buat, apa yang belum berjalan, atau di mana kamu butuh sudut pandang kedua. Beberapa kalimat jujur sudah cukup untuk memulai.',
    'Test on phone, tablet and desktop, then launch': 'Menguji di ponsel, tablet, dan desktop, lalu meluncurkan',
    'The reply will go to': 'Balasan akan dikirim ke',
    'The studio site was deployed with a Canvas signal field and a Lab for browser experiments. In the same week, JelajahNusa was published as a five-page travel site.': 'Situs studio dirilis dengan medan sinyal Canvas dan Lab untuk eksperimen browser. Di minggu yang sama, JelajahNusa terbit sebagai situs wisata lima halaman.',
    'The wave experiment in the Lab looks smooth because it calculates very little. Try a small version inside the note.': 'Eksperimen gelombang di Lab terlihat mulus karena menghitung sangat sedikit. Coba versi kecilnya di dalam catatan.',
    'Three.js and WebGL, for depth in the Lab': 'Three.js dan WebGL, untuk kedalaman di Lab',
    'Travel website, 2026': 'Situs wisata, 2026',
    'Tune the feel together': 'Menyetel rasanya bersama',
    'Twelve experiments you can push, play and pull apart. They run in your browser and most of them work from the keyboard too.': 'Dua belas eksperimen yang bisa kamu dorong, mainkan, dan bongkar. Semuanya berjalan di browser, dan sebagian besar juga bisa dipakai lewat keyboard.',
    'Type Drop': 'Hujan Huruf',
    'Type, color and spacing system': 'Sistem tipografi, warna, dan jarak',
    'TypeScript and React, for larger interfaces': 'TypeScript dan React, untuk antarmuka yang lebih besar',
    'Typography': 'Tipografi',
    'Typography and physics': 'Tipografi dan fisika',
    'UI/UX Design': 'Desain UI/UX',
    'UI/UX design': 'Desain UI dan UX',
    'Useful to include: who it is for, what they should be able to do, and any link you like.': 'Bagus kalau disertakan: untuk siapa, apa yang harus bisa mereka lakukan, dan tautan apa pun yang kamu suka.',
    'Visit the Lab while you wait': 'Kunjungi Lab sambil menunggu',
    'We clarify the goal, content and timing.': 'Kita memperjelas tujuan, konten, dan waktunya.',
    'Web app': 'Aplikasi web',
    'Web app prototype, 2026': 'Prototipe aplikasi web, 2026',
    'Website': 'Situs web',
    'Website Maintenance': 'Perawatan Situs Web',
    'Website maintenance': 'Perawatan situs web',
    'Wellora grew from a CSS exercise into a small site. Sertikom became a prototype with four roles and twelve pages, and Arunika Perfume a working shop front.': 'Wellora tumbuh dari latihan CSS menjadi situs kecil. Sertikom menjadi prototipe dengan empat peran dan dua belas halaman, dan Arunika Perfume menjadi etalase toko yang berfungsi.',
    'What I am learning now': 'Yang sedang saya pelajari',
    'What I believe about making things': 'Yang saya yakini tentang membuat sesuatu',
    'What do you need?': 'Apa yang kamu butuhkan?',
    'What happens next': 'Langkah berikutnya',
    'What keeps me interested': 'Yang membuat saya terus tertarik',
    'What the projects taught.': 'Pelajaran dari proyek.',
    'What you receive': 'Yang kamu terima',
    'Who writes the text and provides the images?': 'Siapa yang menulis teks dan menyediakan gambar?',
    'Work through changes in order': 'Mengerjakan perubahan secara berurutan',
    'Work with me': 'Bekerja dengan saya',
    'Yes, as a separate service. What it covers and how long it runs depends on the site, its hosting and how often it changes.': 'Ya, sebagai layanan terpisah. Cakupan dan durasinya tergantung situsnya, hosting-nya, dan seberapa sering isinya berubah.',
    'You know your business best, so the content usually starts with you. SoftSpace can help with structure, shorten long copy and prepare images for the web.': 'Kamu yang paling memahami bisnismu, jadi kontennya biasanya berawal darimu. SoftSpace bisa membantu menyusun struktur, meringkas teks panjang, dan menyiapkan gambar untuk web.',
    'You receive a written scope and price to agree on.': 'Kamu menerima cakupan dan harga tertulis untuk disepakati.',
    'Your brief has been sent.': 'Brief-mu sudah terkirim.',
    'Your details are sent through Formspree and used only to reply to you.': 'Datamu dikirim lewat Formspree dan hanya dipakai untuk membalasmu.',
    'Close': 'Tutup',

    // Inquiry form messages
    'Project type': 'Jenis proyek',
    'Budget range': 'Kisaran anggaran',
    'Timeline': 'Waktu pengerjaan',
    'Brief copied. You can paste it into any chat or email.': 'Brief disalin. Kamu bisa menempelkannya di chat atau email mana pun.',
    'Your browser blocked copying. The message is selected so you can copy it yourself.': 'Browser memblokir penyalinan. Pesannya sudah dipilih supaya bisa kamu salin sendiri.',
    'Sending...': 'Mengirim...',
    'The brief was not sent. Your text is still here. Try again, or copy it and send it through Instagram.': 'Brief belum terkirim. Teksmu masih ada di sini. Coba lagi, atau salin dan kirim lewat Instagram.',
    'Website development': 'Pengembangan situs web',
    'Hi Fadil, I\'d like to build a website. Here\'s what I need:\n\n': 'Halo Fadil, saya ingin membuat situs web. Ini yang saya butuhkan:\n\n',
    'Hi Fadil, I need help with UI design. Here\'s the project:\n\n': 'Halo Fadil, saya butuh bantuan desain UI. Ini proyeknya:\n\n',
    'Hi Fadil, I\'d like to make something interactive. Here\'s the idea:\n\n': 'Halo Fadil, saya ingin membuat sesuatu yang interaktif. Ini idenya:\n\n',
    'Hi Fadil, I have a website that needs looking after. Here\'s the current situation:\n\n': 'Halo Fadil, saya punya situs web yang perlu dirawat. Ini kondisinya sekarang:\n\n',

    // Lab 2.0
    'Choose an audio file': 'Pilih berkas audio',
    'Cursor study': 'Studi kursor',
    'Generative art mode': 'Mode seni generatif',
    'Interactive experiment workbench': 'Meja kerja eksperimen interaktif',
    'Lab notes': 'Catatan Lab',
    'Letters falling and stacking as solid objects. Drag a letter to throw it.': 'Huruf berjatuhan dan bertumpuk seperti benda padat. Seret sebuah huruf untuk melemparnya.',
    'Rhythm presets': 'Preset ritme',
    'Sound source': 'Sumber suara',
    'Swarm presets': 'Preset kawanan',
    'Swarm simulation. Boids flock together; move or drag over the canvas to attract them, and click to send a ripple.': 'Simulasi kawanan. Partikel bergerak berkelompok; gerakkan atau seret pointer di atas canvas untuk menarik mereka, dan klik untuk mengirim riak.',
    'Three cursor studies: a ribbon, a field of needles and an ink brush that follow the pointer': 'Tiga studi kursor: pita, medan jarum, dan kuas tinta yang mengikuti pointer',
    'Type a word': 'Ketik sebuah kata',
    'Up to 18 characters': 'Maksimal 18 karakter',
    'Save the current picture as a PNG': 'Simpan gambar saat ini sebagai PNG',
    'A flowing line drawing that bends towards the pointer': 'Gambar garis mengalir yang melengkung ke arah pointer',
    'Move to bend the drawing. Click it to grow a new one.': 'Gerakkan pointer untuk melengkungkan gambarnya. Klik untuk menumbuhkan yang baru.',
    'See all twelve experiments': 'Lihat kedua belas eksperimen',
    'Open this one': 'Buka yang ini',
    'Draw again': 'Gambar ulang',
    'Pick one and play.': 'Pilih satu, lalu mainkan.',
    'Back to the gallery': 'Kembali ke galeri',
    'Twelve small instruments for testing ideas: physics, generative drawing, type, color, cursors and sound. They work with a mouse, touch or keyboard, and most can be saved as an image.': 'Dua belas instrumen kecil untuk menguji ide: fisika, gambar generatif, tipografi, warna, kursor, dan suara. Semuanya bisa dipakai dengan mouse, sentuhan, atau keyboard, dan sebagian besar bisa disimpan sebagai gambar.',
    'Everything runs in your browser. The experiments send nothing over the network.': 'Semuanya berjalan di browsermu. Eksperimen ini tidak mengirim apa pun lewat jaringan.',
    'Try this:': 'Coba ini:',
    'Technology': 'Teknologi',
    'Save image': 'Simpan gambar',
    'Image saved': 'Gambar disimpan',
    'Keyboard: focus the stage and type to drop letters. Enter shakes them.': 'Keyboard: fokus ke panggung lalu ketik untuk menjatuhkan huruf. Enter mengguncangnya.',
    'Keyboard: focus the stage, move with the arrow keys and press Enter to click.': 'Keyboard: fokus ke panggung, gerakkan dengan tombol panah, dan tekan Enter untuk klik.',
    'Written in plain JavaScript with Canvas 2D and the Web Audio API.': 'Ditulis dengan JavaScript murni, Canvas 2D, dan Web Audio API.',
    'Read how the wave field stays fast': 'Baca cara medan gelombang tetap cepat',
    'Each particle knows only its neighbours: keep a distance, match their direction, stay together. The flock appears from those three rules.': 'Setiap partikel hanya mengenal tetangganya: jaga jarak, samakan arah, tetap bersama. Kawanan muncul dari tiga aturan itu.',
    'Click in the middle of a tight group and watch how long it takes to regroup.': 'Klik di tengah kelompok yang rapat dan lihat berapa lama mereka berkumpul lagi.',
    'A sequencer with four notes and eight steps. The notes belong to one pentatonic scale, so any pattern sounds agreeable.': 'Sequencer dengan empat nada dan delapan langkah. Nadanya berasal dari satu tangga nada pentatonik, jadi pola apa pun enak didengar.',
    'Load Arp, then switch off every second step.': 'Muat Arp, lalu matikan setiap langkah kedua.',
    'Write HTML and CSS and see the result as you type. Scripts are switched off inside the preview.': 'Tulis HTML dan CSS dan lihat hasilnya saat mengetik. Skrip dimatikan di dalam pratinjau.',
    'Change the card radius to 0 and the background to a color you like.': 'Ubah radius kartu menjadi 0 dan latarnya ke warna yang kamu suka.',
    'Falling particles pulled by up to five gravity wells. The pull weakens with distance, so close passes bend sharply.': 'Partikel jatuh yang ditarik hingga lima pusat gravitasi. Tarikannya melemah seiring jarak, jadi lintasan yang dekat berbelok tajam.',
    'Set gravity to 0 and place two wells to make particles orbit.': 'Atur gravitasi ke 0 dan pasang dua pusat supaya partikel mengorbit.',
    'More than a hundred short paths follow the same rule from different starting points. One number, the seed, decides the whole picture.': 'Lebih dari seratus jalur pendek mengikuti aturan yang sama dari titik awal berbeda. Satu angka, yaitu seed, menentukan seluruh gambar.',
    'Pick Bloom, find a seed you like, then save it as an image.': 'Pilih Mekar, cari seed yang kamu suka, lalu simpan sebagai gambar.',
    'Circular waves meet and either reinforce or cancel each other. The bright bands are places where they agree.': 'Gelombang melingkar bertemu lalu saling menguatkan atau meniadakan. Pita terang adalah tempat mereka selaras.',
    'Clear the field, then add two sources close together.': 'Kosongkan medan, lalu tambahkan dua sumber yang berdekatan.',
    'Four ridgelines, each a sum of three waves. Nearer layers move more than distant ones, which is enough to suggest depth.': 'Empat garis pegunungan, masing-masing jumlah dari tiga gelombang. Lapisan dekat bergerak lebih banyak daripada yang jauh, dan itu cukup untuk memberi kesan kedalaman.',
    'Move slowly from left to right and compare the front and back ridges.': 'Gerakkan perlahan dari kiri ke kanan dan bandingkan punggung gunung depan dan belakang.',
    'A variable font changes weight letter by letter. Characters close to the pointer grow heavier and push the word apart.': 'Font variabel mengubah ketebalan huruf demi huruf. Karakter di dekat pointer menebal dan mendorong kata melebar.',
    'Type your own name, then sweep across it.': 'Ketik namamu, lalu sapukan pointer melewatinya.',
    'Six related colors from one hue: three neighbours and three from the opposite side of the wheel.': 'Enam warna terkait dari satu corak: tiga tetangga dan tiga dari sisi seberang roda warna.',
    'Find a palette that feels warm, then click a swatch to copy it.': 'Cari palet yang terasa hangat, lalu klik sebuah warna untuk menyalinnya.',
    'Draws the frequencies or the waveform of a sound: a small built-in synth, your microphone or an audio file of your own.': 'Menggambar frekuensi atau bentuk gelombang suara: synth kecil bawaan, mikrofonmu, atau berkas audiomu sendiri.',
    'Choose Microphone and whistle. A clean tone lights up one narrow part of the ring.': 'Pilih Mikrofon lalu bersiul. Nada yang bersih menyalakan satu bagian sempit dari cincin.',
    'Three answers to one question: how should a cursor feel? As a ribbon, as a field that notices you, or as a brush.': 'Tiga jawaban untuk satu pertanyaan: bagaimana seharusnya kursor terasa? Seperti pita, seperti medan yang menyadari kehadiranmu, atau seperti kuas.',
    'Choose Ink and write a word. Slow strokes are heavy, fast strokes are thin.': 'Pilih Tinta dan tulis sebuah kata. Goresan pelan jadi tebal, goresan cepat jadi tipis.',
    'Every letter is a solid box with its own weight. They fall, stack and tip over, and you can throw them.': 'Setiap huruf adalah kotak padat dengan beratnya sendiri. Mereka jatuh, bertumpuk, dan terguling, dan kamu bisa melemparnya.',
    'Drop your name, grab a letter and throw it at the others.': 'Jatuhkan namamu, ambil satu huruf, dan lemparkan ke yang lain.',
    'Sandboxed iframe, HTML and CSS': 'Iframe sandbox, HTML dan CSS',
    'Canvas 2D, particle physics': 'Canvas 2D, fisika partikel',
    'Canvas 2D, procedural drawing': 'Canvas 2D, gambar prosedural',
    'Canvas 2D, per-pixel field': 'Canvas 2D, medan per piksel',
    'Canvas 2D, procedural landscape': 'Canvas 2D, lanskap prosedural',
    'Canvas 2D, variable font': 'Canvas 2D, font variabel',
    'Canvas 2D, HSL harmony': 'Canvas 2D, harmoni HSL',
    'Canvas 2D, eased pointer input': 'Canvas 2D, input pointer yang diperhalus',
    'Canvas 2D, rigid body physics': 'Canvas 2D, fisika benda tegar',
    'Type · Rigid bodies': 'Huruf · Benda tegar',
    'Move to lead · click for a reaction': 'Gerakkan untuk memimpin · klik untuk reaksi',
    'Drag a letter to throw it · type to add more': 'Seret huruf untuk melempar · ketik untuk menambah',
    'Move to push the letters · click to change the phrase': 'Gerakkan untuk mendorong huruf · klik untuk mengganti frasa',
    'Click to switch the drawing · start a source to see real sound': 'Klik untuk mengganti gambar · mulai sumber untuk melihat suara asli',
    'Your words': 'Kata kamu',
    'Source': 'Sumber',
    'Built-in synth': 'Synth bawaan',
    'Microphone': 'Mikrofon',
    'Audio file': 'Berkas audio',
    'Study': 'Studi',
    'Ribbon': 'Pita',
    'Compass': 'Kompas',
    'Ink': 'Tinta',
    'Softness': 'Kelembutan',
    'Letters': 'Huruf',
    'Drop': 'Jatuhkan',
    'Shake': 'Guncang',
    'Updated': 'Diperbarui',
    'Audio is off. The drawing uses a synthetic signal until you start a source.': 'Audio mati. Gambar memakai sinyal sintetis sampai kamu memulai sebuah sumber.',
    'A small generative synth is playing. Move across the stage for tone, up and down for pace.': 'Synth generatif kecil sedang berbunyi. Gerakkan mendatar untuk warna nada, naik turun untuk tempo.',
    'Listening to your microphone. The sound is only drawn here. It is not recorded, played back or sent anywhere.': 'Mendengarkan mikrofonmu. Suaranya hanya digambar di sini. Tidak direkam, diputar ulang, atau dikirim ke mana pun.',
    'Your file is playing from this device. It is not uploaded.': 'Berkasmu diputar dari perangkat ini. Tidak diunggah.',
    'Web Audio is not supported in this browser. The drawing still runs.': 'Web Audio tidak didukung di browser ini. Gambarnya tetap berjalan.',
    'The microphone is blocked or missing. Allow it in your browser settings, or choose another source.': 'Mikrofon diblokir atau tidak ada. Izinkan di pengaturan browser, atau pilih sumber lain.',
    'This browser cannot play that file. Try an MP3, WAV or OGG.': 'Browser ini tidak bisa memutar berkas itu. Coba MP3, WAV, atau OGG.',
    'Start audio': 'Mulai audio',
    'Stop audio': 'Hentikan audio'
  };

  const reverse = new Map();
  Object.entries(DICT).forEach(([english, indonesian]) => {
    if (!reverse.has(indonesian)) reverse.set(indonesian, english);
  });

  // Patterned labels need their own way back when the visitor returns to English.
  const REVERSE_PATTERNS = [
    [/^Menampilkan (\d+) proyek$/, (m) => `Showing ${m[1]} projects`],
    [/^Baca studi kasus (.+)$/, (m) => `Read the ${m[1]} case study`],
    [/^Kode sumber (.+) \(terbuka di tab baru\)$/, (m) => `${m[1]} source code (opens in a new tab)`],
    [/^(.+), langkah (\d+)$/, (m) => `${m[1]}, step ${m[2]}`],
    [/^(\d+) partikel$/, (m) => `${m[1]} boids`]
  ];
  const normalizeBase = (value) => {
    if (reverse.has(value)) return reverse.get(value);
    for (const [pattern, english] of REVERSE_PATTERNS) {
      const match = value.match(pattern);
      if (match) return english(match);
    }
    return value;
  };
  const translateText = (value) => {
    const base = normalizeBase(String(value));
    return currentLanguage === 'id' ? (DICT[base] || translatePattern(base)) : base;
  };

  function translatePattern(value) {
    let match;
    if ((match = value.match(/^(\d+) boids$/i))) return `${match[1]} partikel`;
    if ((match = value.match(/^Showing (\d+) projects$/))) return `Menampilkan ${match[1]} proyek`;
    if ((match = value.match(/^Read the (.+) case study$/))) return `Baca studi kasus ${match[1]}`;
    if ((match = value.match(/^(.+) source code \(opens in a new tab\)$/))) return `Kode sumber ${match[1]} (terbuka di tab baru)`;
    if ((match = value.match(/^(\d+) bodies$/i))) return `${match[1]} objek`;
    if ((match = value.match(/^(\d+) paths$/i))) return `${match[1]} jalur`;
    if ((match = value.match(/^(\d+) active sources?$/i))) return `${match[1]} sumber aktif`;
    if ((match = value.match(/^Step (.+) \/ 08$/i))) return `Langkah ${match[1]} / 08`;
    if ((match = value.match(/^(.+), step (\d+)$/i))) return `${match[1]}, langkah ${match[2]}`;
    if ((match = value.match(/^Hue (\d+)°$/i))) return `Corak ${match[1]}°`;
    if ((match = value.match(/^Playing at (.+) BPM, in eighth notes\.$/i))) return `Berjalan pada ${match[1]} BPM, dalam not seperdelapan.`;
    if ((match = value.match(/^(.+) rhythm loaded\. Press Start to play\.$/i))) return `Pola ritme ${translateText(match[1])} dimuat. Tekan Mulai untuk memutar.`;
    if ((match = value.match(/^(.+) rhythm loaded\.$/i))) return `Pola ritme ${translateText(match[1])} dimuat.`;
    if ((match = value.match(/^(.+) composition$/i))) return `Komposisi ${translateText(match[1])}`;
    if ((match = value.match(/^(.+) · copied$/i))) return `${match[1]} · disalin`;
    return value;
  }

  let currentLanguage = 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') currentLanguage = saved;
  } catch (_) { /* Local files or private browsing may block storage. */ }

  const ignoredTextParents = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE', 'NOSCRIPT']);
  const attrNames = ['aria-label', 'aria-description', 'title', 'placeholder', 'alt'];

  function applyTextNode(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE || !node.nodeValue || !node.nodeValue.trim()) return;
    const parent = node.parentElement;
    if (!parent || ignoredTextParents.has(parent.tagName) || parent.closest('script,style,textarea,code,pre,noscript,[data-no-translate],[data-lang]')) return;

    const raw = node.nodeValue;
    const leading = raw.match(/^\s*/)?.[0] || '';
    const trailing = raw.match(/\s*$/)?.[0] || '';
    const core = raw.slice(leading.length, raw.length - trailing.length || undefined);
    if (!core) return;
    const next = translateText(core);
    const output = leading + next + trailing;
    if (output !== raw) node.nodeValue = output;
  }

  function applyElementAttributes(element) {
    if (!element || element.nodeType !== Node.ELEMENT_NODE || element.matches('#langToggle,[data-no-translate]')) return;
    // Generated pages carry their own Indonesian alt text and labels.
    [['alt', 'altId', 'altEn'], ['aria-label', 'labelId', 'labelEn']].forEach(([name, idKey, enKey]) => {
      const translated = element.dataset[idKey];
      if (translated === undefined) return;
      if (element.dataset[enKey] === undefined) element.dataset[enKey] = element.getAttribute(name) || '';
      const value = currentLanguage === 'id' ? translated : element.dataset[enKey];
      if (element.getAttribute(name) !== value) element.setAttribute(name, value);
    });
    attrNames.forEach((name) => {
      if (!element.hasAttribute(name)) return;
      if ((name === 'alt' && element.dataset.altId !== undefined) || (name === 'aria-label' && element.dataset.labelId !== undefined)) return;
      const value = element.getAttribute(name);
      const translated = translateText(value);
      if (translated !== value) element.setAttribute(name, translated);
    });
  }

  function walkAndTranslate(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) { applyTextNode(root); return; }
    if (root.nodeType === Node.ELEMENT_NODE) applyElementAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) applyTextNode(node);
    if (root.querySelectorAll) root.querySelectorAll('*').forEach(applyElementAttributes);
  }

  const metaTag = document.querySelector('meta[name="description"]');
  const ENGLISH_TITLE = document.title;
  const ENGLISH_DESCRIPTION = metaTag ? metaTag.content : '';

  /* Each page's HTML holds the English title and description; the Indonesian pair sits on <html>. */
  function updateMetadata() {
    const { titleId, descId } = document.documentElement.dataset;
    const isID = currentLanguage === 'id';
    document.title = isID && titleId ? titleId : ENGLISH_TITLE;
    if (metaTag) metaTag.content = isID && descId ? descId : ENGLISH_DESCRIPTION;
  }

  function updateToggle() {
    const button = document.getElementById('langToggle');
    if (!button) return;
    const label = button.querySelector('[data-lang-label]');
    const isEnglish = currentLanguage === 'en';
    if (label) label.textContent = isEnglish ? 'ID' : 'EN';
    const accessible = isEnglish ? 'Ganti bahasa ke Bahasa Indonesia' : 'Switch language to English';
    button.setAttribute('aria-label', accessible);
    button.setAttribute('title', accessible);
    button.setAttribute('aria-pressed', String(!isEnglish));
  }

  function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dataset.language = currentLanguage;
    walkAndTranslate(document.body);
    updateMetadata();
    updateToggle();
    document.dispatchEvent(new CustomEvent('softspace:language-change', { detail: { language: currentLanguage } }));
  }

  const observer = new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.type === 'characterData') applyTextNode(record.target);
      else if (record.type === 'attributes') applyElementAttributes(record.target);
      else record.addedNodes.forEach((node) => walkAndTranslate(node));
    });
  });

  function setLanguage(language) {
    if (language !== 'en' && language !== 'id') return;
    if (language === currentLanguage) return;
    currentLanguage = language;
    try { localStorage.setItem(STORAGE_KEY, currentLanguage); } catch (_) { /* Language still changes for this page. */ }
    applyLanguage();
  }

  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'id' : 'en'));

  applyLanguage();
  if (document.body) observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: attrNames
  });

  window.SoftSpaceI18n = {
    get language() { return currentLanguage; },
    setLanguage,
    toggle: () => setLanguage(currentLanguage === 'en' ? 'id' : 'en'),
    t: translateText
  };
})();
