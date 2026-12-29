/* Field Notes content. Each note is based on code in this repository or in a public
   project repository. Text pairs are [English, Indonesian].
   Block types: p, h, quote, code, list, table, demo.
   After editing, run: node tools/build-pages.mjs */

export const NOTES = [
  {
    slug: 'planner-without-a-server',
    category: ['Behind the Build', 'Di Balik Pembuatan'],
    title: ['A trip planner with no server behind it', 'Planner perjalanan tanpa server di belakangnya'],
    summary: [
      'How JelajahNusa takes a visitor from curiosity to a printable plan, and stays honest about what it cannot do.',
      'Bagaimana JelajahNusa membawa pengunjung dari rasa penasaran sampai rencana siap cetak, sambil tetap jujur soal batasannya.'
    ],
    date: ['December 2026', 'Desember 2026'],
    minutes: 3,
    related: ['work/jelajahnusa.html', ['Read the JelajahNusa case study', 'Baca studi kasus JelajahNusa']],
    body: [
      ['p', ['JelajahNusa has no database, no booking engine and no email service. It is a set of static files. The trip planner still had to feel like it was going somewhere, because a form that ends in “thank you” teaches a visitor nothing about the trip they just described.',
        'JelajahNusa tidak punya database, mesin pemesanan, atau layanan email. Isinya hanya file statis. Meski begitu, planner perjalanannya tetap harus terasa menuju sesuatu, karena form yang berakhir dengan “terima kasih” tidak memberi tahu apa-apa tentang perjalanan yang baru saja dijelaskan pengunjung.']],
      ['h', ['Three questions at a time', 'Satu kelompok pertanyaan dalam satu waktu']],
      ['p', ['The planner is one form split into three parts: where, when and how, then who. Only the current part is visible. Pressing continue checks that part alone, so an empty email field never interrupts somebody who is still choosing between Bromo and Raja Ampat.',
        'Planner ini adalah satu form yang dibagi tiga: ke mana, kapan dan bagaimana, lalu siapa. Hanya bagian yang aktif yang terlihat. Tombol lanjut hanya memeriksa bagian itu, jadi kolom email yang kosong tidak mengganggu orang yang masih memilih antara Bromo dan Raja Ampat.']],
      ['p', ['When a step opens, keyboard focus moves to its heading. Someone using a screen reader hears where they are, and someone using a keyboard does not have to tab through the page again.',
        'Saat sebuah langkah terbuka, fokus keyboard berpindah ke judulnya. Pengguna pembaca layar mendengar posisi mereka, dan pengguna keyboard tidak perlu menekan tab dari awal lagi.']],
      ['h', ['The address bar as memory', 'Address bar sebagai ingatan']],
      ['p', ['Packages live on a different page. Choosing one opens the planner with a short parameter in the address, and the planner uses it to select both the package and its destination.',
        'Paket berada di halaman lain. Memilih salah satunya membuka planner dengan parameter pendek di alamat, dan planner memakainya untuk memilih paket sekaligus destinasinya.']],
      ['code', "const packageFromUrl = new URLSearchParams(window.location.search).get('package');"],
      ['p', ['It is one line, it survives a refresh, and it can be shared. No storage was needed.',
        'Hanya satu baris, tetap ada setelah halaman dimuat ulang, dan bisa dibagikan. Tidak perlu penyimpanan apa pun.']],
      ['h', ['An ending worth printing', 'Akhir yang layak dicetak']],
      ['p', ['The last step builds an estimate: package price multiplied by travellers, with dates, style and notes. If the visitor picks a custom trip and leaves the budget open, the total reads “waiting for a quote”. Showing a zero or a guess would have been easier to code and worse to receive.',
        'Langkah terakhir menyusun estimasi: harga paket dikalikan jumlah peserta, lengkap dengan tanggal, gaya, dan catatan. Jika pengunjung memilih perjalanan custom dan membiarkan anggarannya terbuka, totalnya bertuliskan “menunggu penawaran”. Menampilkan nol atau tebakan memang lebih mudah dikodekan, tetapi lebih buruk untuk diterima.']],
      ['p', ['A line on the document says it is a simulation and not a bill. That sentence matters more than any animation on the site.',
        'Satu kalimat di dokumen itu menyatakan bahwa ini simulasi, bukan tagihan. Kalimat itu lebih penting daripada animasi mana pun di situs ini.']],
      ['h', ['What it still gets wrong', 'Yang masih kurang tepat']],
      ['p', ['The home page plays four films that together weigh about 174 MB. They load one after another, but on a phone connection even the first is a lot to ask. The planner respects a visitor’s time. The hero does not yet.',
        'Beranda memutar empat film dengan total sekitar 174 MB. Semuanya dimuat bergantian, tetapi di koneksi ponsel satu film pertama saja sudah berat. Planner-nya menghargai waktu pengunjung. Hero-nya belum.']]
    ]
  },
  {
    slug: 'reasons-next-to-the-score',
    category: ['Design Exploration', 'Eksplorasi Desain'],
    title: ['Put the reasons next to the score', 'Letakkan alasan di sebelah skor'],
    summary: [
      'Notes from CareConnect on ranking people carefully, and why a high number should not always win.',
      'Catatan dari CareConnect tentang mengurutkan orang dengan hati-hati, dan mengapa angka tinggi tidak selalu harus menang.'
    ],
    date: ['December 2026', 'Desember 2026'],
    minutes: 3,
    related: ['work/careconnect.html', ['Read the CareConnect case study', 'Baca studi kasus CareConnect']],
    body: [
      ['p', ['CareConnect ranks caregivers for a family. The first temptation in a product like this is a large percentage. It looks confident and it fills a card nicely. It also asks people to trust a calculation they cannot see, about someone who will be in their home.',
        'CareConnect mengurutkan pengasuh untuk sebuah keluarga. Godaan pertama dalam produk seperti ini adalah menampilkan persentase besar. Terlihat meyakinkan dan mengisi kartu dengan rapi. Tetapi itu juga meminta orang memercayai perhitungan yang tidak terlihat, tentang seseorang yang akan berada di rumah mereka.']],
      ['h', ['Write the weights down', 'Tuliskan bobotnya']],
      ['p', ['The score has six parts and they add up to 100.', 'Skornya punya enam bagian dan totalnya 100.']],
      ['table', [
        [['Care needs', 'Kebutuhan perawatan'], 30], [['Care category', 'Kategori perawatan'], 20], [['Schedule', 'Jadwal'], 15],
        [['Location', 'Lokasi'], 15], [['Language', 'Bahasa'], 10], [['Budget', 'Anggaran'], 10]
      ]],
      ['p', ['Listing them forces a design conversation that a formula hides. Is a shared language worth as much as an hourly rate? Here the answer is yes, and anyone can disagree with it because it is visible.',
        'Menuliskannya memunculkan diskusi desain yang biasanya disembunyikan rumus. Apakah kesamaan bahasa sama pentingnya dengan tarif per jam? Di sini jawabannya ya, dan siapa pun boleh tidak setuju karena angkanya terlihat.']],
      ['h', ['Every number returns a sentence', 'Setiap angka menghasilkan kalimat']],
      ['p', ['Each factor produces its points and a line of text together: “Covers 3 of 4 care needs. Not listed: dementia and memory care.” The interface never has to translate a decimal into meaning later, and the gap is named rather than implied.',
        'Setiap faktor menghasilkan poin sekaligus satu baris teks: “Memenuhi 3 dari 4 kebutuhan. Belum tercantum: perawatan demensia dan memori.” Antarmuka tidak perlu menerjemahkan angka desimal menjadi makna, dan kekurangannya disebut dengan jelas, bukan tersirat.']],
      ['h', ['Let one gap outrank the total', 'Biarkan satu kekurangan mengalahkan total']],
      ['p', ['Averages forgive. A caregiver could miss the one skill a family marked as essential and still score in the eighties. So the ranking sorts by whether a match needs review first, and by points second.',
        'Rata-rata mudah memaafkan. Seorang pengasuh bisa saja tidak punya satu keterampilan yang ditandai wajib oleh keluarga, tetapi tetap mendapat skor delapan puluhan. Karena itu urutannya melihat dulu apakah hasilnya perlu ditinjau, baru kemudian poinnya.']],
      ['code', '.sort((x, y) => Number(x.m.review) - Number(y.m.review) || y.m.total - x.m.total)'],
      ['p', ['When someone skips a question, that factor becomes neutral instead of zero. Not answering should not punish the people being ranked.',
        'Saat sebuah pertanyaan dilewati, faktornya menjadi netral, bukan nol. Tidak menjawab seharusnya tidak merugikan orang yang sedang diurutkan.']],
      ['quote', ['A score can start the conversation. It should not be able to finish it.', 'Skor boleh memulai percakapan. Seharusnya ia tidak bisa mengakhirinya.']],
      ['p', ['CareConnect is a prototype with fictional people. The pattern applies anywhere a product compares humans: show the parts, name the gap, and let one serious problem interrupt a good average.',
        'CareConnect adalah prototipe dengan orang-orang fiktif. Polanya berlaku di mana pun sebuah produk membandingkan manusia: tampilkan bagiannya, sebutkan kekurangannya, dan biarkan satu masalah serius menghentikan rata-rata yang bagus.']]
    ]
  },
  {
    slug: 'one-transition-four-versions',
    category: ['Development Notes', 'Catatan Pengembangan'],
    title: ['One page transition, four versions', 'Satu transisi halaman, empat versi'],
    summary: [
      'The move between this studio and its Lab has been rebuilt more often than any other part of the site. Here is what each version taught.',
      'Perpindahan antara studio ini dan Lab-nya adalah bagian situs yang paling sering dibangun ulang. Ini pelajaran dari setiap versinya.'
    ],
    date: ['December 2026', 'Desember 2026'],
    minutes: 3,
    related: ['lab.html', ['Open the Lab and see the transition', 'Buka Lab dan lihat transisinya']],
    body: [
      ['p', ['The studio is pale and the Lab is almost black. Clicking from one to the other used to feel like a light switch. The transition exists to soften that change, and the development notes in this repository record every attempt.',
        'Halaman studio berwarna terang, sedangkan Lab hampir hitam. Berpindah dari satu ke yang lain dulu terasa seperti menekan sakelar lampu. Transisi ini dibuat untuk melembutkan perubahan itu, dan catatan pengembangan di repositori ini merekam setiap percobaannya.']],
      ['h', ['1. The particle portal', '1. Portal partikel']],
      ['p', ['Particles rushed to the centre, a ring opened, and the next page appeared inside it. It covered the screen in 270 milliseconds and revealed the page in 430. There was very little time to see any of it.',
        'Partikel berkumpul ke tengah, sebuah cincin terbuka, dan halaman berikutnya muncul di dalamnya. Layar tertutup dalam 270 milidetik dan halaman terungkap dalam 430. Hampir tidak ada waktu untuk melihatnya.']],
      ['h', ['2. The same portal, slower', '2. Portal yang sama, lebih lambat']],
      ['p', ['The timing went to 470 and 780 milliseconds with a softer curve. That gave the particles room to breathe. The portal itself still had little to do with an editorial studio.',
        'Durasinya menjadi 470 dan 780 milidetik dengan kurva yang lebih halus. Partikelnya jadi punya ruang. Namun portalnya sendiri tetap tidak banyak berkaitan dengan studio yang editorial.']],
      ['h', ['3. An editorial cover', '3. Sampul editorial']],
      ['p', ['The third version dropped the particles. A coloured band grows across the page with a line of type, “Entering the Lab”, while the palette shifts from pale to dark. The idea belonged here. The drawing was expensive, though: it animated blur, clipping shapes and rounded corners across the full screen.',
        'Versi ketiga membuang partikel. Sebuah pita warna melebar di halaman dengan sebaris teks, “Memasuki Lab”, sementara paletnya bergeser dari terang ke gelap. Idenya cocok di sini. Tetapi cara menggambarnya mahal: ia menganimasikan blur, bentuk potongan, dan sudut membulat di seluruh layar.']],
      ['h', ['4. The same idea, cheaper', '4. Ide yang sama, lebih ringan']],
      ['p', ['The current version keeps the design and changes how it is drawn. Only position and opacity move, so the browser can slide one finished layer instead of repainting the screen for every frame. The canvases on both pages pause while it runs. The cover takes 640 milliseconds and the reveal 760.',
        'Versi sekarang mempertahankan desainnya dan mengubah cara menggambarnya. Hanya posisi dan opasitas yang bergerak, jadi browser cukup menggeser satu lapisan jadi, bukan menggambar ulang layar di setiap frame. Kanvas di kedua halaman berhenti sementara saat transisi berjalan. Penutupannya 640 milidetik dan pembukaannya 760.']],
      ['list', [
        ['Choose what a transition should say before choosing how it moves.', 'Tentukan apa yang ingin disampaikan transisi sebelum memilih gerakannya.'],
        ['Animate position and opacity first. Reach for anything else only with a reason.', 'Animasikan posisi dan opasitas lebih dulu. Pakai yang lain hanya jika ada alasannya.'],
        ['Skip it entirely for visitors who ask for reduced motion.', 'Lewati sepenuhnya untuk pengunjung yang meminta gerakan dikurangi.']
      ]],
      ['p', ['Links opened in a new tab, downloads and external links never trigger it. A transition should never stand between a visitor and the browser they already know how to use.',
        'Tautan yang dibuka di tab baru, unduhan, dan tautan eksternal tidak pernah memicunya. Transisi tidak boleh berdiri di antara pengunjung dan browser yang sudah mereka kuasai.']]
    ]
  },
  {
    slug: 'an-ai-agent-audits-this-site',
    category: ['AI Experiments', 'Eksperimen AI'],
    title: ['We asked an AI agent to audit this website', 'Kami meminta agen AI mengaudit situs ini'],
    summary: [
      'It found links that all led to the wrong place. It also reached questions it had no business answering.',
      'Ia menemukan tautan yang semuanya menuju tempat yang salah. Ia juga sampai pada pertanyaan yang bukan haknya untuk dijawab.'
    ],
    date: ['December 2026', 'Desember 2026'],
    minutes: 3,
    related: ['notes/one-transition-four-versions.html', ['Read about the page transition', 'Baca tentang transisi halaman']],
    body: [
      ['p', ['For version 2.0 of this site, an AI coding agent read the whole codebase, opened the live site in a real browser and compared the two. This note was drafted by that agent and lists what it found.',
        'Untuk versi 2.0 situs ini, sebuah agen AI membaca seluruh kode, membuka situs yang sudah tayang di browser sungguhan, lalu membandingkan keduanya. Catatan ini disusun oleh agen tersebut dan berisi temuannya.']],
      ['h', ['What reading alone missed', 'Yang terlewat jika hanya membaca']],
      ['p', ['Earlier checks had confirmed that every internal link pointed to a page and section that existed. That was true. It was also not enough.',
        'Pemeriksaan sebelumnya sudah memastikan setiap tautan internal mengarah ke halaman dan bagian yang ada. Itu benar. Tetapi belum cukup.']],
      ['list', [
        ['All ten Lab links on the home page opened the first experiment. They used one naming style and the Lab listened for another.', 'Sepuluh tautan Lab di beranda semuanya membuka eksperimen pertama. Tautannya memakai satu gaya penamaan, sedangkan Lab menunggu yang lain.'],
        ['The “Source” link in the footer and the image shown when the site is shared both returned a 404.', 'Tautan “Source” di footer dan gambar yang muncul saat situs dibagikan sama-sama menghasilkan 404.'],
        ['With reduced motion switched on, pressing Resume in seven experiments did nothing.', 'Saat pengurangan gerakan aktif, tombol Lanjutkan di tujuh eksperimen tidak melakukan apa-apa.'],
        ['One experiment described letters changing weight. They never did. Now they do.', 'Satu eksperimen menjelaskan huruf yang berubah ketebalan. Padahal tidak pernah terjadi. Sekarang sudah.']
      ]],
      ['p', ['Each of these was found by opening a page and pressing something. The lesson is old and has little to do with AI: a link that resolves is not the same as a link that works.',
        'Semuanya ditemukan dengan membuka halaman dan menekan sesuatu. Pelajarannya lama dan tidak banyak berkaitan dengan AI: tautan yang valid tidak sama dengan tautan yang berfungsi.']],
      ['h', ['Where it had to stop', 'Di mana ia harus berhenti']],
      ['p', ['An agent can write a convincing client quote in a second, so the brief ruled it out. Case studies here use only what the project repositories and live sites show. Where a demo displays an invented number of users, the case study says that it is invented.',
        'Agen AI bisa menulis testimoni klien yang meyakinkan dalam sedetik, karena itu brief-nya melarang hal tersebut. Studi kasus di sini hanya memakai apa yang terlihat di repositori dan situs proyek. Jika sebuah demo menampilkan jumlah pengguna karangan, studi kasusnya menyebutkan bahwa angka itu karangan.']],
      ['p', ['It also found a phone number inside one project’s code. Whether that number belongs on this site is a decision for the person who answers the phone, so it was left out and raised as a question.',
        'Ia juga menemukan nomor telepon di dalam kode salah satu proyek. Apakah nomor itu pantas ada di situs ini adalah keputusan orang yang mengangkat teleponnya, jadi nomor itu tidak dipakai dan diajukan sebagai pertanyaan.']],
      ['quote', ['Useful as a second pair of eyes. Not a replacement for the person who has to stand behind the page.', 'Berguna sebagai sepasang mata kedua. Bukan pengganti orang yang harus bertanggung jawab atas halamannya.']]
    ]
  },
  {
    slug: 'interference-at-one-sixteenth',
    category: ['Creative Coding', 'Kode Kreatif'],
    title: ['Interference at one sixteenth of the pixels', 'Interferensi dengan seperenam belas piksel'],
    summary: [
      'The wave experiment in the Lab looks smooth because it calculates very little. Try a small version inside the note.',
      'Eksperimen gelombang di Lab terlihat halus justru karena perhitungannya sedikit. Coba versi kecilnya di dalam catatan ini.'
    ],
    date: ['December 2026', 'Desember 2026'],
    minutes: 3,
    script: 'note-waves.js',
    related: ['lab.html#waves', ['Open Wave Interference in the Lab', 'Buka Interferensi Gelombang di Lab']],
    body: [
      ['p', ['Drop two stones into still water and the rings cross. Where two crests meet the water rises higher, and where a crest meets a trough it goes flat. Wave Interference draws that pattern for up to seven stones at once.',
        'Jatuhkan dua batu ke air tenang dan lingkarannya akan berpotongan. Saat dua puncak bertemu, air naik lebih tinggi; saat puncak bertemu lembah, permukaannya menjadi datar. Interferensi Gelombang menggambar pola itu untuk maksimal tujuh batu sekaligus.']],
      ['demo', ['Click or tap to drop a stone. With a keyboard, focus the picture and press Enter.', 'Klik atau ketuk untuk menjatuhkan batu. Dengan keyboard, fokus ke gambar lalu tekan Enter.']],
      ['h', ['The whole idea in one line', 'Seluruh idenya dalam satu baris']],
      ['p', ['For each point, measure the distance to every source and add up their sine waves.', 'Untuk setiap titik, ukur jaraknya ke setiap sumber lalu jumlahkan gelombang sinusnya.']],
      ['code', 'field += Math.sin(distance * 0.052 - time * 2.6 + source.phase);'],
      ['p', ['The first part sets how close the rings are, the second makes them travel, and the third lets each stone fall at its own moment. Divide by the number of sources and the result always lands between minus one and one, ready to become a colour.',
        'Bagian pertama menentukan rapatnya lingkaran, bagian kedua membuatnya bergerak, dan bagian ketiga membuat tiap batu jatuh pada waktunya sendiri. Bagi dengan jumlah sumber dan hasilnya selalu berada di antara minus satu dan satu, siap menjadi warna.']],
      ['h', ['Calculating less', 'Menghitung lebih sedikit']],
      ['p', ['A stage 1,000 by 600 pixels has 600,000 points. With seven sources that is 4.2 million distances and sine waves for every frame. The browser can do it, but the fan will tell everyone in the room.',
        'Panggung berukuran 1.000 x 600 piksel punya 600.000 titik. Dengan tujuh sumber, itu berarti 4,2 juta jarak dan gelombang sinus untuk setiap frame. Browser sanggup, tetapi kipas laptopnya akan memberi tahu semua orang di ruangan.']],
      ['p', ['Waves are soft, so they do not need every pixel. The Lab calculates a picture a quarter as wide and a quarter as tall, then lets the browser stretch it. That is one sixteenth of the work, and the stretching adds a slight blur that looks like water.',
        'Gelombang itu lembut, jadi tidak butuh setiap piksel. Lab menghitung gambar dengan lebar seperempat dan tinggi seperempat, lalu membiarkan browser meregangkannya. Itu hanya seperenam belas dari pekerjaan semula, dan peregangannya memberi sedikit blur yang mirip air.']],
      ['p', ['Only the source markers and thin rings are drawn at full size. The eye reads those sharp details and assumes the rest is sharp too.',
        'Hanya penanda sumber dan lingkaran tipis yang digambar pada ukuran penuh. Mata membaca detail tajam itu dan menganggap sisanya juga tajam.']],
      ['h', ['Try this next', 'Coba selanjutnya']],
      ['p', ['Place two stones close together and watch straight beams appear between the rings. Then move further out and add a third. The beams break into cells. No line of the program describes a beam or a cell.',
        'Letakkan dua batu berdekatan dan perhatikan garis lurus muncul di antara lingkaran. Lalu tambahkan batu ketiga agak jauh. Garisnya pecah menjadi sel. Tidak ada satu baris pun di program yang menggambarkan garis atau sel itu.']]
    ]
  }
];
