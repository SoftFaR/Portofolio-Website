/* Case study content. Every fact here is traceable to the public repository or live site
   named in the entry. Text pairs are [English, Indonesian].
   After editing, run: node tools/build-pages.mjs */

export const WORK = [
  {
    slug: 'jelajahnusa',
    name: 'JelajahNusa',
    tone: 'dark',
    colors: { band: '#233F38', ink: '#F5F1E8', mark: '#9CC0BB' },
    kind: ['Travel website', 'Website perjalanan'],
    date: ['November 2026', 'November 2026'],
    status: ['Published frontend, no backend', 'Frontend terpublikasi, tanpa backend'],
    live: 'https://softfar.github.io/JelajahNusa-Discover-Indonesia/',
    source: 'https://github.com/SoftFaR/JelajahNusa-Discover-Indonesia',
    tagline: [
      'A five-page travel site for Indonesia that ends in a trip you can print.',
      'Website perjalanan lima halaman tentang Indonesia, berujung pada rencana perjalanan yang bisa dicetak.'
    ],
    overview: [[
      'JelajahNusa presents Indonesian destinations and four travel packages as an editorial journey: film first, then places, then a plan. It has separate pages for home, destinations, packages, trip planning and contact.',
      'JelajahNusa menyajikan destinasi Indonesia dan empat paket wisata sebagai perjalanan editorial: film lebih dulu, lalu tempat, lalu rencana. Ada halaman terpisah untuk beranda, destinasi, paket, perencanaan perjalanan, dan kontak.'
    ], [
      'It is the extended version of a single-page site first built for a competency certification brief. That single-page edition is still online as its own repository.',
      'Proyek ini adalah versi pengembangan dari situs satu halaman yang awalnya dibuat untuk brief sertifikasi kompetensi. Edisi satu halamannya masih tersedia di repositori terpisah.'
    ]],
    challenge: [
      'Travel sites tend to choose between atmosphere and usefulness. Large photography sells a place, but a visitor still needs dates, a price and a next step. The site had to hold both without a server to lean on.',
      'Website perjalanan sering harus memilih antara suasana dan kegunaan. Foto besar menjual sebuah tempat, tetapi pengunjung tetap butuh tanggal, harga, dan langkah berikutnya. Situs ini harus memuat keduanya tanpa bantuan server.'
    ],
    objectives: [
      ['Let photography lead without hiding navigation or text.', 'Membiarkan foto memimpin tanpa mengorbankan navigasi atau teks.'],
      ['Turn interest in a package into a complete trip outline.', 'Mengubah ketertarikan pada paket menjadi rangka perjalanan yang lengkap.'],
      ['Say clearly that nothing is booked, paid or stored.', 'Menyatakan dengan jelas bahwa tidak ada yang dipesan, dibayar, atau disimpan.']
    ],
    solution: [
      'The header stays transparent on every page and reads the tone of the section beneath it, switching its text between light and dark. A three-step planner collects the destination, then dates and travel style, then contact details, while a preview updates beside it. Finishing the form produces a printable estimate instead of a vague thank-you message.',
      'Header tetap transparan di setiap halaman dan membaca tone bagian di bawahnya, lalu menyesuaikan teksnya menjadi terang atau gelap. Planner tiga langkah mengumpulkan destinasi, lalu tanggal dan gaya perjalanan, lalu data kontak, dengan pratinjau yang ikut berubah. Setelah selesai, form menghasilkan estimasi yang bisa dicetak, bukan sekadar ucapan terima kasih.'
    ],
    role: [
      ['Art direction, palette and type pairing', 'Arahan visual, palet, dan pasangan huruf'],
      ['Page structure and responsive layout', 'Struktur halaman dan layout responsif'],
      ['Planner logic, validation and estimate', 'Logika planner, validasi, dan estimasi'],
      ['Scroll motion and video sequencing', 'Gerak scroll dan urutan video']
    ],
    stack: [
      ['HTML5 / CSS3', ['Five pages sharing one stylesheet', 'Lima halaman dengan satu stylesheet']],
      ['Bootstrap 5', ['Grid, package modal, menu overlay', 'Grid, modal paket, overlay menu']],
      ['JavaScript', ['Planner, validation, adaptive header', 'Planner, validasi, header adaptif']],
      ['GSAP + ScrollTrigger', ['Pinned three-panel story', 'Cerita tiga panel yang di-pin']],
      ['Lenis', ['Optional smooth scrolling', 'Smooth scroll opsional']]
    ],
    features: [
      [['Three-step trip planner', 'Planner perjalanan tiga langkah'], ['Each step validates on its own, moves focus to the next heading and keeps earlier answers.', 'Setiap langkah divalidasi sendiri, memindahkan fokus ke judul berikutnya, dan menyimpan jawaban sebelumnya.']],
      [['Printable estimate', 'Estimasi siap cetak'], ['Package price multiplied by travellers. Custom trips say the price is still to be confirmed.', 'Harga paket dikalikan jumlah peserta. Perjalanan custom menyatakan harga masih perlu dikonfirmasi.']],
      [['Tone-aware header', 'Header yang peka tone'], ['One transparent header that stays legible over film, ivory and forest green.', 'Satu header transparan yang tetap terbaca di atas film, ivory, dan hijau hutan.']],
      [['Film sequence', 'Rangkaian film'], ['Four clips crossfade on the home page and pause when the tab is hidden.', 'Empat klip berganti dengan crossfade di beranda dan berhenti saat tab disembunyikan.']]
    ],
    process: [
      [['Start from the brief', 'Berangkat dari brief'], ['Built the single-page certification version first, with destinations, packages and a contact form.', 'Membuat versi sertifikasi satu halaman lebih dulu, berisi destinasi, paket, dan form kontak.']],
      [['Split into pages', 'Memecah menjadi halaman'], ['Gave destinations, packages and planning a page each so every one could have its own rhythm.', 'Memberi halaman sendiri untuk destinasi, paket, dan perencanaan supaya masing-masing punya ritmenya.']],
      [['Rebuild the ending', 'Membangun ulang bagian akhir'], ['Expanded the booking form into a planner and added the printable estimate.', 'Mengembangkan form pemesanan menjadi planner dan menambahkan estimasi yang bisa dicetak.']],
      [['Correct the hero', 'Merapikan hero'], ['Removed the corner microcopy and adjusted title contrast per film clip.', 'Menghapus teks mikro di sudut dan menyesuaikan kontras judul untuk tiap klip.']]
    ],
    honest: [
      ['Booking and contact are simulations. Nothing is sent to a server, and the site says so.', 'Pemesanan dan kontak adalah simulasi. Tidak ada data yang dikirim ke server, dan situsnya menyatakan itu.'],
      ['The four hero films add up to about 174 MB in the repository. Compressing them, with a poster image for slow connections, is the first thing to fix.', 'Keempat film hero berjumlah sekitar 174 MB di repositori. Mengompresnya, ditambah gambar poster untuk koneksi lambat, adalah hal pertama yang perlu diperbaiki.']
    ],
    shots: {
      cover: ['jelajahnusa-cover', 'JelajahNusa home page with its wordmark over a volcanic landscape at sunset', 'Beranda JelajahNusa dengan wordmark di atas lanskap gunung api saat senja'],
      wide: ['jelajahnusa-invoice', 'Printable trip estimate for Labuan Bajo with dates, travellers and total', 'Estimasi perjalanan siap cetak untuk Labuan Bajo berisi tanggal, peserta, dan total', ['The planner ends in a printable estimate. Sample data shown.', 'Planner berujung pada estimasi siap cetak. Data contoh.']],
      pair: ['jelajahnusa-destinations', 'Destinations page with large serif heading and staggered photographs', 'Halaman destinasi dengan judul serif besar dan foto bersusun', ['Destinations, set like a travel magazine.', 'Destinasi, ditata seperti majalah perjalanan.']],
      mobile: ['jelajahnusa-mobile', 'JelajahNusa home page on a phone', 'Beranda JelajahNusa di ponsel']
    }
  },
  {
    slug: 'careconnect',
    name: 'CareConnect',
    tone: 'light',
    colors: { band: '#DDE9DF', ink: '#1F3B32', mark: '#2F6350' },
    kind: ['Web app prototype', 'Prototipe aplikasi web'],
    date: ['December 2026', 'Desember 2026'],
    status: ['Competition prototype, fictional data', 'Prototipe kompetisi, data fiktif'],
    live: 'https://softfar.github.io/CareConnect/',
    source: 'https://github.com/SoftFaR/CareConnect',
    tagline: [
      'Matching families with caregivers, and showing the reasons behind every score.',
      'Mencocokkan keluarga dengan pengasuh, sambil menunjukkan alasan di balik setiap skor.'
    ],
    overview: [[
      'CareConnect is a frontend prototype for a social care and well-being web competition. A family describes the care someone needs, compares ranked caregivers, sends a booking request, then follows care plans, daily reports and handover notes in one shared record.',
      'CareConnect adalah prototipe frontend untuk kompetisi web bertema perawatan sosial dan kesejahteraan. Keluarga menjelaskan kebutuhan perawatan, membandingkan pengasuh yang sudah diurutkan, mengirim permintaan, lalu mengikuti rencana perawatan, laporan harian, dan catatan serah terima dalam satu catatan bersama.'
    ], [
      'It covers three roles: care seeker, caregiver and administrator. A seven-step walkthrough lets a judge see the whole story without creating an account.',
      'Ada tiga peran: pencari layanan, pengasuh, dan administrator. Panduan tujuh langkah membantu juri melihat keseluruhan alur tanpa membuat akun.'
    ]],
    challenge: [
      'Choosing a caregiver is a decision about trust. A single percentage can look precise while hiding the one gap that matters, such as a missing essential skill. The interface had to rank people without pretending the ranking was the answer.',
      'Memilih pengasuh adalah keputusan soal kepercayaan. Satu angka persentase bisa terlihat presisi sambil menyembunyikan satu kekurangan yang penting, misalnya keterampilan wajib yang tidak dimiliki. Antarmukanya harus mengurutkan orang tanpa berpura-pura bahwa urutan itu adalah jawabannya.'
    ],
    objectives: [
      ['Explain every score in plain sentences.', 'Menjelaskan setiap skor dengan kalimat biasa.'],
      ['Stop a high score from masking an essential gap.', 'Mencegah skor tinggi menutupi kekurangan yang penting.'],
      ['Keep plan, reports and handover in one place.', 'Menyatukan rencana, laporan, dan serah terima.']
    ],
    solution: [
      'Six weighted factors add up to 100, and each one returns a sentence as well as a number. If an essential skill is missing or the schedule does not fit, the match is marked “Needs review” and drops below the others whatever its total. The score ring is drawn in segments, so its gaps are visible before anyone reads a word.',
      'Enam faktor berbobot dijumlahkan menjadi 100, dan masing-masing menghasilkan kalimat selain angka. Jika keterampilan wajib tidak ada atau jadwal tidak cocok, hasilnya ditandai “Perlu ditinjau” dan turun di bawah yang lain berapa pun totalnya. Cincin skor digambar per segmen, jadi kekurangannya terlihat bahkan sebelum teksnya dibaca.'
    ],
    role: [
      ['Product flow across three roles', 'Alur produk untuk tiga peran'],
      ['Interface design and component styles', 'Desain antarmuka dan gaya komponen'],
      ['Matching, booking checks and local storage', 'Pencocokan, pemeriksaan pemesanan, dan penyimpanan lokal'],
      ['English and Indonesian interface copy', 'Teks antarmuka Inggris dan Indonesia']
    ],
    stack: [
      ['HTML5 / CSS3', ['Design tokens and components', 'Token desain dan komponen']],
      ['JavaScript', ['Hash router, one file per feature', 'Hash router, satu file per fitur']],
      ['localStorage', ['Seeded demo data, resettable', 'Data demo awal, bisa diatur ulang']],
      ['Chart.js', ['Care history charts', 'Grafik riwayat perawatan']],
      ['Lucide', ['Bundled icon subset', 'Subset ikon yang dibundel']]
    ],
    features: [
      [['Care Compatibility Score', 'Skor Kecocokan Perawatan'], ['Needs 30, category 20, schedule 15, location 15, language 10, budget 10.', 'Kebutuhan 30, kategori 20, jadwal 15, lokasi 15, bahasa 10, anggaran 10.']],
      [['Booking checks', 'Pemeriksaan pemesanan'], ['Flags overlapping visits, hours outside availability and missing essential skills.', 'Menandai kunjungan yang bentrok, jam di luar ketersediaan, dan keterampilan wajib yang tidak ada.']],
      [['Care continuity', 'Kesinambungan perawatan'], ['Versioned care plan, daily reports, filterable history and handover notes.', 'Rencana perawatan berversi, laporan harian, riwayat yang bisa difilter, dan catatan serah terima.']],
      [['Family Care Circle', 'Lingkar Keluarga'], ['Preview what each family member would be allowed to see.', 'Melihat pratinjau apa saja yang boleh diakses setiap anggota keluarga.']]
    ],
    process: [
      [['Map the care journey', 'Memetakan perjalanan perawatan'], ['Laid out seven moments from first assessment to moderation.', 'Menyusun tujuh momen dari asesmen pertama sampai moderasi.']],
      [['Write the scoring rules', 'Menulis aturan skor'], ['Settled the weights and the sentence each factor returns before styling the ring.', 'Menetapkan bobot dan kalimat tiap faktor sebelum menata cincin skor.']],
      [['Build by feature', 'Membangun per fitur'], ['One file for each area: finding, booking, care, circle, trust and administration.', 'Satu file untuk tiap area: pencarian, pemesanan, perawatan, lingkar keluarga, kepercayaan, dan administrasi.']],
      [['Guide the viewer', 'Memandu penilai'], ['Added the walkthrough, which picks the right role for every step.', 'Menambahkan panduan yang memilih peran yang tepat di setiap langkah.']]
    ],
    honest: [
      ['Verification, booking, messaging and payments are simulated and labelled that way. All people are fictional.', 'Verifikasi, pemesanan, pesan, dan pembayaran adalah simulasi dan diberi label demikian. Semua orang di dalamnya fiktif.'],
      ['Permissions are demonstrated in the interface only. A real service would need authentication and rules enforced on a server.', 'Hak akses hanya diperagakan di antarmuka. Layanan sungguhan butuh autentikasi dan aturan yang ditegakkan di server.']
    ],
    shots: {
      cover: ['careconnect-cover', 'CareConnect landing page with the headline “Care that fits the person, not just the shift”', 'Halaman utama CareConnect dengan judul “Care that fits the person, not just the shift”'],
      wide: ['careconnect-matches', 'Ranked caregiver matches, each with a segmented score ring and written reasons', 'Daftar pengasuh terurut, masing-masing dengan cincin skor bersegmen dan alasan tertulis', ['Every match lists what fits and what does not.', 'Setiap hasil menuliskan apa yang cocok dan apa yang tidak.']],
      pair: ['careconnect-plan', 'Shared care plan with conditions, goals and medication reminders', 'Rencana perawatan bersama berisi kondisi, tujuan, dan pengingat obat', ['A versioned care plan, acknowledged by the caregiver.', 'Rencana perawatan berversi yang sudah dikonfirmasi pengasuh.']],
      mobile: ['careconnect-mobile', 'A caregiver match on a phone', 'Hasil pencocokan pengasuh di ponsel']
    }
  },
  {
    slug: 'nusaproperti',
    name: 'NusaProperti',
    tone: 'dark',
    colors: { band: '#143A56', ink: '#F4F1EB', mark: '#E0A575' },
    kind: ['Property website', 'Website properti'],
    date: ['November to December 2026', 'November sampai Desember 2026'],
    status: ['Practice build, placeholder listings', 'Proyek latihan, daftar properti contoh'],
    live: 'https://softfar.github.io/NusaProperty-NEW/',
    source: 'https://github.com/SoftFaR/NusaProperty-NEW',
    tagline: [
      'A property landing page that gets to the listings in one scroll.',
      'Landing page properti yang langsung sampai ke daftar hunian dalam satu gulir.'
    ],
    overview: [[
      'NusaProperti is a one-page concept for an Indonesian property consultancy: a dusk photograph, a carousel of homes, an introduction to the agency and three ways to get in touch.',
      'NusaProperti adalah konsep satu halaman untuk konsultan properti Indonesia: foto suasana senja, carousel hunian, perkenalan agensi, dan tiga cara menghubungi.'
    ], [
      'It began in November 2026 as two exercises, a listing card and a slider. The December version brings them together in a complete page.',
      'Proyek ini berawal pada November 2026 dari dua latihan, yaitu kartu properti dan slider. Versi Desember menyatukan keduanya menjadi halaman yang utuh.'
    ]],
    challenge: [
      'Property cards carry a lot in a small space: photo, status, area, name, rooms and a price in billions of rupiah. They have to stay comparable side by side and still work one at a time on a phone.',
      'Kartu properti memuat banyak hal dalam ruang kecil: foto, status, lokasi, nama, jumlah kamar, dan harga dalam miliaran rupiah. Semuanya harus mudah dibandingkan saat berdampingan dan tetap nyaman satu per satu di ponsel.'
    ],
    objectives: [
      ['Make price and location readable at a glance.', 'Membuat harga dan lokasi terbaca sekilas.'],
      ['Keep the cards the same height across the carousel.', 'Menjaga tinggi kartu tetap sama di seluruh carousel.'],
      ['Reach a contact option from anywhere on the page.', 'Menyediakan jalan ke kontak dari bagian mana pun.']
    ],
    solution: [
      'A navy and copper palette taken from the lit house at dusk sets the tone. The carousel shows three homes on a desktop, two on a tablet and one on a phone, with arrows in their own grid columns so they never cover a card. Prices always sit in the same corner.',
      'Palet navy dan tembaga diambil dari rumah yang menyala saat senja. Carousel menampilkan tiga hunian di desktop, dua di tablet, dan satu di ponsel, dengan panah di kolom grid tersendiri sehingga tidak pernah menutupi kartu. Harga selalu berada di sudut yang sama.'
    ],
    role: [
      ['Layout, palette and card design', 'Layout, palet, dan desain kartu'],
      ['Responsive HTML and CSS', 'HTML dan CSS responsif'],
      ['Carousel configuration', 'Konfigurasi carousel'],
      ['Indonesian page copy', 'Teks halaman berbahasa Indonesia']
    ],
    stack: [
      ['HTML5 / CSS3', ['Custom properties, grid and flexbox', 'Custom properties, grid, dan flexbox']],
      ['Bootstrap 5', ['Base grid and collapsible navigation', 'Grid dasar dan navigasi lipat']],
      ['Swiper', ['Touch carousel with breakpoints', 'Carousel sentuh dengan breakpoint']],
      ['Font Awesome', ['Interface icons', 'Ikon antarmuka']]
    ],
    features: [
      [['Listing carousel', 'Carousel properti'], ['Swipe, arrows or dots, with one, two or three cards by screen width.', 'Geser, panah, atau titik, dengan satu, dua, atau tiga kartu sesuai lebar layar.']],
      [['Status labels', 'Label status'], ['Featured, popular and verified homes are marked on the photo.', 'Hunian unggulan, populer, dan terverifikasi ditandai di fotonya.']],
      [['Contact block', 'Blok kontak'], ['Email, phone and office shown together instead of a form that goes nowhere.', 'Email, telepon, dan kantor ditampilkan bersama, bukan form yang tidak terkirim ke mana pun.']]
    ],
    process: [
      [['Isolate the card', 'Memisahkan kartu'], ['Built one property card on its own page until the hierarchy held.', 'Membuat satu kartu properti di halaman tersendiri sampai hierarkinya kuat.']],
      [['Test the slider', 'Menguji slider'], ['Tried the carousel separately with plain images.', 'Mencoba carousel secara terpisah dengan gambar biasa.']],
      [['Compose the page', 'Menyusun halaman'], ['Joined both parts with a hero, an introduction and contact details.', 'Menggabungkan keduanya dengan hero, perkenalan, dan kontak.']]
    ],
    honest: [
      ['The agency, its contact details and the “12,500+ customers” badge are placeholder copy for the concept.', 'Agensi, detail kontak, dan lencana “12.500+ pelanggan” adalah teks contoh untuk konsep ini.'],
      ['The carousel holds nine slides but only three distinct homes. Real listings with their own detail pages would be the next step.', 'Carousel berisi sembilan slide tetapi hanya tiga hunian berbeda. Daftar nyata dengan halaman detail masing-masing menjadi langkah berikutnya.']
    ],
    shots: {
      cover: ['nusaproperti-cover', 'NusaProperti hero with a lit modern house beside a pool at dusk', 'Hero NusaProperti dengan rumah modern yang menyala di tepi kolam saat senja'],
      wide: ['nusaproperti-listing', 'Three property cards in a carousel with location, rooms and price', 'Tiga kartu properti dalam carousel berisi lokasi, kamar, dan harga', ['Three cards across on desktop, price always in the same corner.', 'Tiga kartu di desktop, harga selalu di sudut yang sama.']],
      pair: ['nusaproperti-about', 'Agency introduction and contact cards', 'Perkenalan agensi dan kartu kontak', ['Introduction and contact. The figures are placeholders.', 'Perkenalan dan kontak. Angkanya hanya contoh.']],
      mobile: ['nusaproperti-mobile', 'The property carousel on a phone', 'Carousel properti di ponsel']
    }
  },
  {
    slug: 'arunika-perfume',
    name: 'Arunika Perfume',
    tone: 'light',
    colors: { band: '#E8DCCD', ink: '#2A211A', mark: '#8A5A34' },
    kind: ['E-commerce demo', 'Demo e-commerce'],
    date: ['November 2026', 'November 2026'],
    status: ['Storefront demo, sample catalogue', 'Demo etalase, katalog contoh'],
    live: 'https://softfar.github.io/arunika-parfume-demos/',
    source: 'https://github.com/SoftFaR/arunika-parfume-demos',
    tagline: [
      'A perfume shop for people who know the mood but not the name.',
      'Toko parfum untuk orang yang tahu suasananya, tapi belum tahu namanya.'
    ],
    overview: [[
      'Arunika is a storefront demo for a perfume reseller carrying three brands: Mykonos, HMNS and SAFF. Visitors can filter twelve sample products, open a quick view, take a short scent quiz and send their bag as a WhatsApp order.',
      'Arunika adalah demo etalase untuk reseller parfum dengan tiga merek: Mykonos, HMNS, dan SAFF. Pengunjung bisa memfilter dua belas produk contoh, membuka tampilan cepat, mengikuti kuis aroma singkat, dan mengirim isi tas sebagai pesanan WhatsApp.'
    ]],
    challenge: [
      'Nobody can smell a web page. A perfume catalogue has to describe something invisible, and a small reseller usually closes the sale in a chat, not in a checkout system.',
      'Tidak ada yang bisa mencium halaman web. Katalog parfum harus menjelaskan sesuatu yang tak terlihat, dan reseller kecil biasanya menutup penjualan lewat chat, bukan sistem checkout.'
    ],
    objectives: [
      ['Help an undecided visitor reach one suggestion.', 'Membantu pengunjung yang ragu sampai ke satu saran.'],
      ['Keep browsing and buying on the same page.', 'Menyatukan proses melihat dan membeli di satu halaman.'],
      ['Hand the order over in the channel resellers already use.', 'Meneruskan pesanan lewat kanal yang sudah dipakai reseller.']
    ],
    solution: [
      'Beige paper, black type and an italic serif give the shop its voice. The bottles are drawn in CSS, so every product shares one visual language while colours change. A five-question finder counts which scent family comes up most and suggests a product from it. The bag survives a page reload and turns into a prepared WhatsApp message.',
      'Kertas beige, teks hitam, dan serif italic membentuk karakter toko ini. Botolnya digambar dengan CSS, jadi semua produk berbagi satu bahasa visual meski warnanya berbeda. Finder lima pertanyaan menghitung keluarga aroma yang paling sering muncul lalu menyarankan produk darinya. Isi tas tetap ada setelah halaman dimuat ulang dan berubah menjadi pesan WhatsApp yang siap dikirim.'
    ],
    role: [
      ['Brand direction and layout', 'Arahan merek dan layout'],
      ['CSS product illustration', 'Ilustrasi produk dengan CSS'],
      ['Filter, search, finder and bag logic', 'Logika filter, pencarian, finder, dan tas'],
      ['WhatsApp order handover', 'Penerusan pesanan ke WhatsApp']
    ],
    stack: [
      ['HTML5 / CSS3', ['Layout and illustrated bottles', 'Layout dan ilustrasi botol']],
      ['JavaScript', ['Catalogue, finder, bag and search', 'Katalog, finder, tas, dan pencarian']],
      ['localStorage', ['Keeps the bag between visits', 'Menyimpan isi tas antar kunjungan']],
      ['GSAP', ['Reveals, with a fallback if it fails to load', 'Animasi muncul, dengan cadangan jika gagal dimuat']]
    ],
    features: [
      [['Scent finder', 'Pencari aroma'], ['Five questions about mood, place and notes lead to one product.', 'Lima pertanyaan tentang suasana, tempat, dan notes mengarah ke satu produk.']],
      [['Shopping bag', 'Tas belanja'], ['Quantities, subtotal and progress towards free shipping at Rp250.000.', 'Jumlah, subtotal, dan progres menuju gratis ongkir di Rp250.000.']],
      [['WhatsApp order', 'Pesanan WhatsApp'], ['The bag becomes an itemised message ready to send.', 'Isi tas menjadi pesan berisi rincian yang siap dikirim.']],
      [['Quick view and search', 'Tampilan cepat dan pencarian'], ['Look up a note such as musk or rose without leaving the page.', 'Mencari notes seperti musk atau mawar tanpa meninggalkan halaman.']]
    ],
    process: [
      [['Set the shop’s position', 'Menentukan posisi toko'], ['Framed Arunika as a reseller with three brands, not a perfume house.', 'Memosisikan Arunika sebagai reseller tiga merek, bukan rumah parfum.']],
      [['Build the catalogue', 'Membangun katalog'], ['Put products in one list that feeds the grid, search, finder and bag.', 'Menaruh produk dalam satu daftar yang dipakai grid, pencarian, finder, dan tas.']],
      [['Connect the order', 'Menghubungkan pesanan'], ['Turned the bag into a WhatsApp message and updated the contact details.', 'Mengubah isi tas menjadi pesan WhatsApp dan memperbarui kontak.']]
    ],
    honest: [
      ['Product names, prices and notes are demo data. This is not a live shop.', 'Nama produk, harga, dan notes adalah data demo. Ini bukan toko yang beroperasi.'],
      ['The finder’s match percentage is decorative and starts at 72. A next version should explain the match or drop the number.', 'Persentase kecocokan di finder hanya hiasan dan dimulai dari 72. Versi berikutnya sebaiknya menjelaskan alasannya atau menghapus angkanya.']
    ],
    shots: {
      cover: ['arunika-cover', 'Arunika home page with an illustrated perfume bottle and the headline “A scent that becomes you”', 'Beranda Arunika dengan ilustrasi botol parfum dan judul “A scent that becomes you”'],
      wide: ['arunika-finder', 'Scent finder asking “What do you want to feel?” on a dark background', 'Pencari aroma dengan pertanyaan “What do you want to feel?” di latar gelap', ['The finder switches to black so the question has the room to itself.', 'Finder beralih ke hitam supaya pertanyaannya menjadi satu-satunya fokus.']],
      pair: ['arunika-bag', 'Open shopping bag with two perfumes and a subtotal', 'Tas belanja terbuka dengan dua parfum dan subtotal', ['The bag, one tap from a WhatsApp order.', 'Tas belanja, satu ketukan dari pesanan WhatsApp.']],
      mobile: ['arunika-mobile', 'Arunika home page on a phone', 'Beranda Arunika di ponsel']
    }
  },
  {
    slug: 'wellora',
    name: 'Wellora',
    tone: 'light',
    colors: { band: '#DCEFE3', ink: '#12372A', mark: '#1D7A4C' },
    kind: ['Health app landing page', 'Landing page aplikasi kesehatan'],
    date: ['October to November 2026', 'Oktober sampai November 2026'],
    status: ['Flexbox learning project', 'Proyek belajar Flexbox'],
    live: 'https://softfar.github.io/wellora-rpl/',
    source: 'https://github.com/SoftFaR/wellora-rpl',
    tagline: [
      'A CSS exercise that grew into a page with articles and a working calculator.',
      'Latihan CSS yang tumbuh menjadi halaman dengan artikel dan kalkulator yang berfungsi.'
    ],
    overview: [[
      'Wellora is a landing page for an imagined wellness app, made to practise Flexbox without a layout framework. It grew section by section over two weeks, from a hero into articles with detail pages and a body mass index calculator.',
      'Wellora adalah landing page untuk aplikasi kesehatan imajiner, dibuat untuk melatih Flexbox tanpa framework layout. Halaman ini tumbuh bagian demi bagian selama dua minggu, dari hero menjadi artikel dengan halaman detail dan kalkulator indeks massa tubuh.'
    ]],
    challenge: [
      'The aim was to understand layout, not to import it. That meant arranging the hero, feature cards and statistics panel by hand, then adding behaviour without disturbing the structure.',
      'Tujuannya memahami layout, bukan mengimpornya. Artinya menyusun hero, kartu fitur, dan panel statistik dengan tangan, lalu menambahkan perilaku tanpa merusak strukturnya.'
    ],
    objectives: [
      ['Use Flexbox for every main arrangement.', 'Memakai Flexbox untuk setiap susunan utama.'],
      ['Render articles from data instead of repeating markup.', 'Menampilkan artikel dari data, bukan mengulang markup.'],
      ['Offer one tool that gives a real answer.', 'Menyediakan satu alat yang memberi jawaban nyata.']
    ],
    solution: [
      'One green runs through the whole page, from the buttons to the app screen in the hero. Articles live in a small data list and are placed with an HTML template; the detail page reads the article number from the address and handles a wrong one. The calculator returns a category and a weight range, with a note that it is a screening tool and not a diagnosis.',
      'Satu warna hijau mengalir di seluruh halaman, dari tombol sampai layar aplikasi di hero. Artikel disimpan dalam daftar data kecil dan ditempatkan dengan template HTML; halaman detail membaca nomor artikel dari alamat dan menangani nomor yang salah. Kalkulator menghasilkan kategori dan kisaran berat, disertai catatan bahwa ini alat skrining, bukan diagnosis.'
    ],
    role: [
      ['Page layout and visual style', 'Layout halaman dan gaya visual'],
      ['Section structure with Flexbox', 'Struktur bagian dengan Flexbox'],
      ['Article rendering and detail page', 'Penampilan artikel dan halaman detail'],
      ['Body mass index calculator', 'Kalkulator indeks massa tubuh']
    ],
    stack: [
      ['HTML5', ['Semantic sections and a template element', 'Bagian semantik dan elemen template']],
      ['CSS3', ['Flexbox throughout, no framework', 'Flexbox sepenuhnya, tanpa framework']],
      ['JavaScript', ['Articles, detail page, calculator', 'Artikel, halaman detail, kalkulator']],
      ['Font Awesome', ['Interface icons', 'Ikon antarmuka']]
    ],
    features: [
      [['Body mass index calculator', 'Kalkulator indeks massa tubuh'], ['Weight and height in, category and healthy range out.', 'Masukkan berat dan tinggi, dapatkan kategori dan kisaran sehat.']],
      [['Articles from one list', 'Artikel dari satu daftar'], ['Three articles feed both the cards and the detail page.', 'Tiga artikel mengisi kartu sekaligus halaman detail.']],
      [['Safe detail pages', 'Halaman detail yang aman'], ['An unknown article number shows a clear message and a way back.', 'Nomor artikel yang tidak dikenal menampilkan pesan jelas dan jalan kembali.']]
    ],
    process: [
      [['First commit, 21 October', 'Commit pertama, 21 Oktober'], ['Hero, features and the about section.', 'Hero, fitur, dan bagian tentang.']],
      [['Fill the page, 22 October', 'Mengisi halaman, 22 Oktober'], ['Articles, contact and footer.', 'Artikel, kontak, dan footer.']],
      [['Add the details, 28 October', 'Menambah detail, 28 Oktober'], ['Back-to-top button and favicon.', 'Tombol kembali ke atas dan favicon.']],
      [['Make it useful, 5 November', 'Membuatnya berguna, 5 November'], ['The calculator.', 'Kalkulator.']]
    ],
    honest: [
      ['Wellora is not a real app. User counts, ratings and contact details on the page are placeholder copy.', 'Wellora bukan aplikasi sungguhan. Jumlah pengguna, rating, dan kontak di halaman itu adalah teks contoh.'],
      ['The navigation and the article cards are still too tight on phones. They need a menu button and a single column below 650 pixels.', 'Navigasi dan kartu artikel masih terlalu sempit di ponsel. Keduanya perlu tombol menu dan satu kolom di bawah 650 piksel.']
    ],
    shots: {
      cover: ['wellora-cover', 'Wellora landing page with a phone mock-up showing daily health targets', 'Landing page Wellora dengan mock-up ponsel berisi target kesehatan harian'],
      wide: ['wellora-bmi', 'Body mass index calculator showing a result of 20.8 and a normal category', 'Kalkulator indeks massa tubuh dengan hasil 20,8 dan kategori normal', ['The calculator, with its limits stated under the result.', 'Kalkulator, dengan batasannya tertulis di bawah hasil.']],
      pair: ['wellora-articles', 'Three article cards on nutrition, walking and sleep', 'Tiga kartu artikel tentang nutrisi, berjalan, dan tidur', ['Three articles rendered from one list.', 'Tiga artikel yang ditampilkan dari satu daftar.']]
    }
  }
];
