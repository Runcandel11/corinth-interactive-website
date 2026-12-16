window.STORY_V3_C = [
 {
  "id": "y09",
  "insertAfterKey": "x07",
  "fase": "Kelas 5 SD",
  "title": "Hari-Hari yang Tidak Berlari",
  "subtitle": "Kelas 5 SD — hari-hari cedera, rumah yang menyesuaikan diri, dan Ibu yang tidak pergi ke mana-mana",
  "scenes": [
   {
    "bg": "kamar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "lelah"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Pagi sesudah pemeriksaan itu, Mikayla bangun sebelum alarm dan untuk sesaat lupa. Tangannya sudah terangkat hendak mengambil karet rambut di meja, kepalanya sudah menyusun urutan hari seperti biasa, sampai tubuhnya mengingatkan dengan cara yang tidak bisa dibantah bahwa hari ini tidak ada latihan."
     },
     {
      "who": "narasi",
      "text": "Selendangnya masih terlipat di kursi. Kemarin malam benda itu tampak seperti benda yang sedang dihukum. Pagi ini selendang itu hanya kain yang rapi, dan justru kerapiannya yang membuat dada Mikayla sesak, karena biasanya selendang itu tidak pernah sempat serapi ini."
     },
     {
      "who": "Chevyta",
      "text": "Kayla? Sudah bangun? Ibu dengar kursimu bunyi. Pelan-pelan saja, tidak ada yang mengejar kita pagi ini. Sarapan juga tidak akan lari."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau aku bilang hari ini rasanya agak mendingan, Ibu percaya nggak? Aku nggak bohong. Cuma... aku juga nggak tahu mendingan itu artinya apa."
     },
     {
      "who": "Chevyta",
      "text": "Ibu percaya yang kamu rasakan. Tapi mendingan satu pagi bukan izin untuk mengejar ketertinggalan, ya. Arahan kemarin tetap kita pegang sampai kontrol berikutnya. Kamu boleh senang karena pagi ini lebih enak, tanpa harus membuktikannya ke siapa pun."
     },
     {
      "who": "narasi",
      "text": "Chevyta masuk membawa segelas air dan duduk di tepi tempat tidur, tidak terlalu dekat. Rambutnya masih diikat asal, wajahnya menunjukkan malam yang juga tidak sepenuhnya nyenyak. Mikayla baru sadar bukan hanya dia yang kemarin menahan napas sepanjang sore."
     },
     {
      "who": "Mikayla",
      "text": "Ibu semalam tidur nggak? Matanya kayak aku pas habis latihan dobel."
     },
     {
      "who": "Chevyta",
      "text": "Tidur, tapi kebangun beberapa kali. Ibu juga lagi belajar, Kayla. Kemarin Ibu penginnya semua jawaban datang sekaligus. Ternyata yang kita punya cuma arahan hari ini, besok, lalu kontrol lagi."
     },
     {
      "choice": {
       "prompt": "Pagi pertama tanpa latihan. Tubuhnya terasa sedikit lebih enak, dan itu justru membingungkan.",
       "options": [
        {
         "text": "Mengaku masih takut, meski pagi ini lebih mendingan",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "mental": 3,
          "stres": -3
         },
         "flag": "y09_takut_pagi",
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku takutnya belum hilang, Bu. Kalau nanti sore sakit lagi, berarti aku mundur?"
          },
          {
           "who": "Chevyta",
           "text": "Badan pulih itu tidak seperti tangga yang selalu naik. Ada hari enak, ada hari biasa. Tugas kita cuma jujur tiap hari, bukan menebak ujungnya."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk dan minum airnya sampai habis. Takutnya tidak pergi, tetapi pagi itu takutnya duduk di kursi, bukan berdiri di depan pintu menghalangi jalan."
          }
         ]
        },
        {
         "text": "Bilang sudah sembuh dan minta latihan ringan saja",
         "arah": "paksa",
         "effects": {
          "mental": -3,
          "ibu": -1,
          "stres": 3
         },
         "flag": "y09_minta_cepat",
         "response": [
          {
           "who": "Mikayla",
           "text": "Tapi kan udah mendingan, Bu. Pemanasan doang masa nggak boleh? Duduk juga bisa."
          },
          {
           "who": "Chevyta",
           "text": "Tidak hari ini, Kayla. Ibu tahu kamu kangen, dan Ibu tidak marah kamu nanya. Tapi jawabannya tetap ikut arahan, bukan ikut kangen kita berdua."
          },
          {
           "who": "narasi",
           "text": "Mikayla cemberut ke gelasnya. Ia kesal, tetapi di bawah kesal itu ada lega kecil yang tidak ia akui: keputusan itu tidak dibebankan kepadanya sendirian."
          }
         ]
        },
        {
         "text": "Diam saja dan pura-pura masih mengantuk",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla menarik selimut sampai dagu dan memejamkan mata. Chevyta tidak memaksa. Ia meletakkan gelas di meja dan berkata sarapan menunggu kapan pun Mikayla siap."
          },
          {
           "who": "Mikayla",
           "text": "...Nanti aku bangun. Sebentar lagi."
          },
          {
           "who": "narasi",
           "text": "Sebentar itu ternyata cukup lama untuk membuat perutnya berbunyi. Ketika akhirnya ia keluar kamar, Ibu tidak menyinggung pura-pura tidurnya sama sekali, dan itu terasa lebih baik daripada dinasihati."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di luar, suara pagi berjalan seperti biasa: motor lewat, sapu tetangga, burung yang ribut di kabel. Dunia tidak berhenti karena seorang penari kelas lima harus berhenti. Pagi itu kenyataan tersebut masih terasa tidak adil, tetapi sarapan hangat di dapur membuat ketidakadilan itu lebih bisa dihadapi."
     }
    ]
   },
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sesudah sarapan, Chevyta menggelar kertas arahan dari tempat pemeriksaan di meja ruang keluarga, di samping kalender dan pulpen yang tutupnya sudah hilang. Mikayla memandangi kertas itu seperti memandangi jadwal ujian: penting, membosankan, dan tidak bisa ditawar dengan senyum."
     },
     {
      "who": "Chevyta",
      "text": "Kita bikin hari-harinya kelihatan, ya. Bukan supaya kamu merasa dikurung. Justru supaya kamu tahu hari ini ada isinya apa saja, selain menunggu."
     },
     {
      "who": "Mikayla",
      "text": "Isinya apa, Bu? Duduk, makan, PR, duduk lagi? Itu jadwal atau hukuman?"
     },
     {
      "who": "Chevyta",
      "text": "Ada sekolah, ada istirahat, ada gerak ringan yang memang diizinkan, ada waktu gambar, ada bantu Ibu yang ringan kalau kamu mau. Dan ada kosong yang sengaja kosong. Kosong itu juga bagian jadwal, bukan lubang yang harus ditambal latihan."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengambil pulpen. Tulisannya miring karena ia menulis sambil menyandarkan dagu di tangan. Ia memberi bintang kecil di hari kontrol, lalu menatap bintang itu lama, seolah bintang bisa ditarik lebih dekat kalau ditatap cukup keras."
     },
     {
      "who": "Mikayla",
      "text": "Kalau aku nurut semua, kontrolnya pasti bagus kan, Bu?"
     },
     {
      "who": "Chevyta",
      "text": "Ibu tidak mau janji yang bukan Ibu yang menentukan. Yang bisa Ibu janjikan: kita lakukan bagian kita baik-baik, dan apa pun hasilnya nanti, kita dengarkan sama-sama. Kamu tidak sedang ujian jadi anak baik, Kayla."
     },
     {
      "minigame": "pemulihan",
      "title": "Ikuti Arahan Hari Ini",
      "difficulty": 1
     },
     {
      "choice": {
       "prompt": "Kertas jadwal hampir penuh. Masih ada satu kotak sore yang kosong.",
       "options": [
        {
         "text": "Mengisi kotak itu dengan menggambar dan mendengar musik",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "mood": 3,
          "motivasi": 2
         },
         "flag": "y09_kotak_gambar",
         "response": [
          {
           "who": "Mikayla",
           "text": "Yang ini buat gambar aja. Aku mau gambar sanggar dari ingatan. Kalau kangen, gambarnya yang nari, bukan aku."
          },
          {
           "who": "Chevyta",
           "text": "Boleh. Nanti Ibu pinjamkan pensil warna yang masih panjang-panjang. Yang pendek itu memang sudah menyerah."
          },
          {
           "who": "narasi",
           "text": "Kotak kosong itu berubah jadi kotak yang paling Mikayla sukai di seluruh kertas. Bukan karena menggambar bisa menggantikan menari, melainkan karena kotak itu pilihannya sendiri."
          }
         ]
        },
        {
         "text": "Menulis 'latihan kalau sudah enak' kecil-kecil",
         "arah": "paksa",
         "effects": {
          "mental": -2,
          "stres": 3,
          "ibu": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tulisannya kecil sekali, tetapi mata ibu memang dirancang untuk menemukan tulisan kecil. Chevyta membaca, lalu menggeser penghapus ke arah Mikayla tanpa berkata apa-apa."
          },
          {
           "who": "Mikayla",
           "text": "...Iya, iya. Aku hapus. Tapi aku tetap mikirin itu, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Mikirin boleh. Kita cuma tidak menjadikannya jadwal. Beda, kan?"
          }
         ]
        },
        {
         "text": "Membiarkan kotak itu kosong dan mengaku belum tahu",
         "arah": "sehat",
         "effects": {
          "mental": 2,
          "ibu": 3,
          "stres": -2
         },
         "flag": "y09_kosong_jujur",
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku belum tahu mau ngapain di jam segitu. Biasanya itu jam latihan. Rasanya aneh kalau diisi yang lain."
          },
          {
           "who": "Chevyta",
           "text": "Ya sudah, kosong dulu. Nanti kalau jamnya datang, kita lihat bareng-bareng. Tidak semua aneh harus langsung dibereskan."
          },
          {
           "who": "narasi",
           "text": "Kotak itu tetap putih. Anehnya, melihatnya diakui di kertas membuat jam sore terasa tidak lagi menyergap dari belakang."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Kertas itu ditempel di kulkas dengan magnet berbentuk stroberi. Setiap kali Mikayla mengambil minum, jadwal itu menatapnya. Hari-hari berikutnya ia akan kadang membenci kertas itu, kadang bersyukur ada yang bisa dicoret, dan sekali-sekali menggambar wajah kecil di pojoknya."
     }
    ]
   },
   {
    "bg": "dapur",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Siang itu dapur menjadi tempat paling ramai di rumah. Chevyta memutuskan memasak sup dan lauk sederhana, dan Mikayla diberi tugas yang bisa dilakukan sambil duduk: memetik daun, mengupas bawang dengan hati-hati, dan menjadi penanggung jawab resmi mencicipi kuah."
     },
     {
      "who": "Mikayla",
      "text": "Penanggung jawab mencicipi itu jabatan penting, Bu. Aku harus serius. Kurang garam dikit. Dikit banget, jangan kebanyakan, nanti aku yang disalahkan."
     },
     {
      "who": "Chevyta",
      "text": "Siap, Bu Penanggung Jawab. Ibu tambahkan sejumput. Kamu yang putuskan cukup atau belum, tapi ingat, lidah yang lagi kesal biasanya bilang semua masakan kurang enak."
     },
     {
      "who": "narasi",
      "text": "Uap sup naik membawa bau seledri dan bawang goreng. Mikayla mengikat rambutnya lebih rapi supaya tidak jatuh ke mangkuk, lalu menatap pantulannya sekilas di tutup panci. Ia masih anak yang sama, pikirnya. Hanya saja hari ini panggungnya dapur dan penontonnya satu orang."
     },
     {
      "who": "Mikayla",
      "text": "Bu, dulu sebelum aku nari, sore-sore kita ngapain aja sih? Aku lupa. Kayaknya hidupku isinya sanggar semua."
     },
     {
      "who": "Chevyta",
      "text": "Kita masak, kamu gambar di lantai, kita jalan beli jajan, kamu cerita soal sekolah sampai Ibu hafal nama semua teman sebangkumu. Tari itu besar, Kayla, tapi hidupmu tidak pernah cuma satu hal. Hari-hari ini kita lagi diingatkan saja."
     },
     {
      "minigame": "masak",
      "title": "Sup Siang dan Jabatan Pencicip",
      "difficulty": 1
     },
     {
      "choice": {
       "prompt": "Sup hampir matang. Ibu bertanya Mikayla mau makan di mana.",
       "options": [
        {
         "text": "Di meja dapur, berdua, tanpa ponsel",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "kenyang": 5,
          "mood": 3
         },
         "flag": "y09_makan_berdua",
         "response": [
          {
           "who": "narasi",
           "text": "Mereka makan pelan-pelan, membicarakan hal-hal yang tidak penting: kucing tetangga yang makin berani, magnet stroberi yang miring, dan kenapa bawang goreng selalu habis duluan."
          },
          {
           "who": "Mikayla",
           "text": "Enak, Bu. Yang masak siapa sih? Oh iya, kita. Berarti kita hebat."
          },
          {
           "who": "Chevyta",
           "text": "Kita memang hebat. Hari ini hebatnya bentuk sup. Besok bentuk lain lagi."
          }
         ]
        },
        {
         "text": "Di kamar sambil melihat foto-foto latihan lama",
         "arah": "abaikan",
         "effects": {
          "mood": -3,
          "mental": -2,
          "kenyang": 4
         },
         "response": [
          {
           "who": "narasi",
           "text": "Foto-foto itu awalnya menghibur, lalu pelan-pelan berubah jadi daftar hal yang sedang tidak bisa ia lakukan. Supnya keburu dingin sebelum habis."
          },
          {
           "who": "Chevyta",
           "text": "Ibu hangatkan lagi, ya. Fotonya istirahat dulu sebentar. Kamu juga."
          },
          {
           "who": "narasi",
           "text": "Mikayla tidak membantah. Sup hangat kedua terasa lebih enak daripada sup dingin ditemani rindu yang dibiarkan liar."
          }
         ]
        },
        {
         "text": "Mengajak Ibu makan di teras sambil lihat jalan",
         "arah": "sehat",
         "effects": {
          "ibu": 3,
          "mood": 4,
          "kenyang": 5
         },
         "flag": "y09_teras_siang",
         "response": [
          {
           "who": "narasi",
           "text": "Di teras, angin siang menggerakkan jemuran dan suara jalan terdengar jauh. Mikayla makan dengan mangkuk di pangkuan dan merasa hari itu tidak sekecil yang ia kira pagi tadi."
          },
          {
           "who": "Mikayla",
           "text": "Ternyata di rumah juga ada penonton, Bu. Itu, kucingnya nontonin supku."
          },
          {
           "who": "Chevyta",
           "text": "Penonton itu bayar tiketnya pakai tatapan. Jangan kasih laukmu, dia sudah kenyang karena semua rumah di sini lemah hati."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sesudah makan, Mikayla membantu mengelap meja dari kursinya sementara Ibu mencuci panci. Tidak ada yang menyebut kata cedera selama hampir satu jam. Itu bukan penyangkalan; itu istirahat juga, jenis istirahat yang tidak tertulis di kertas arahan."
     }
    ]
   },
   {
    "bg": "teras",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sore yang biasanya jam latihan datang juga, tepat waktu, seperti tamu yang tidak tahu acara dibatalkan. Mikayla duduk di teras dengan buku gambar dan mendengarkan suara anak-anak lain pulang dari les, dari mengaji, dari entah mana, semua terdengar punya tujuan."
     },
     {
      "who": "narasi",
      "text": "Ia menggambar cermin sanggar. Lalu kipasnya. Lalu lantai yang hafal betul di mana licinnya. Ketika sampai pada gambar dirinya, pensilnya berhenti. Ia menggambar selendangnya dulu, melengkung di udara, dan membiarkan orangnya menyusul belakangan."
     },
     {
      "who": "Mikayla",
      "text": "Kalau aku gambar aku lagi nari, itu curang nggak ya? Kan badanku nggak gerak. Yang gerak pensilnya doang."
     },
     {
      "who": "narasi",
      "text": "Kucing tetangga naik ke pagar dan menatapnya dengan keseriusan seekor juri. Mikayla menunjukkan gambarnya. Kucing itu menguap, yang dalam bahasa kucing mungkin berarti bagus, mungkin berarti biasa saja, dan Mikayla memilih mengartikannya bagus."
     },
     {
      "who": "narasi",
      "text": "Ini kotak sore yang kemarin ia isi sendiri di jadwal kulkas. Ternyata mengisinya dengan gambar bukan keputusan yang buruk. Jam yang ia takuti itu datang, duduk sebentar, lalu lewat juga seperti jam-jam lain.",
      "jika": "y09_kotak_gambar"
     },
     {
      "who": "narasi",
      "text": "Kotak sore di jadwal kulkas masih kosong, dan sore ini kekosongan itu terisi sendiri oleh teras, kucing, dan buku gambar. Mikayla mencatat dalam hati: kosong ternyata tidak selalu berarti hilang.",
      "jika": "y09_kosong_jujur"
     },
     {
      "choice": {
       "prompt": "Dari jauh terdengar musik latihan dari tempat lain, samar-samar terbawa angin.",
       "options": [
        {
         "text": "Tetap menggambar dan membiarkan musik itu lewat",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "motivasi": 2,
          "stres": -2
         },
         "flag": "y09_musik_lewat",
         "response": [
          {
           "who": "narasi",
           "text": "Musik itu bukan musik sanggarnya, hanya mirip. Mikayla mendengarkan sampai selesai satu bagian, lalu kembali ke gambarnya. Rindunya ada, tetapi tidak memegang pensilnya."
          },
          {
           "who": "Mikayla",
           "text": "Nanti ya. Aku nggak ke mana-mana. Musiknya juga nggak."
          },
          {
           "who": "narasi",
           "text": "Ia menulis tanggal kecil di pojok gambar, seperti menandai hari yang berhasil dilewati tanpa drama."
          }
         ]
        },
        {
         "text": "Masuk rumah dan menutup pintu rapat-rapat",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -3,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di dalam rumah musik itu memang tidak terdengar, tetapi pikirannya justru memutarnya lebih keras. Mikayla duduk di ruang keluarga dan menatap magnet stroberi di kulkas."
          },
          {
           "who": "Chevyta",
           "text": "Mau teh hangat? Ibu juga lagi bikin buat Ibu."
          },
          {
           "who": "narasi",
           "text": "Teh itu tidak menyelesaikan apa-apa, tetapi ditemani ternyata berbeda dengan bersembunyi sendirian."
          }
         ]
        },
        {
         "text": "Menghitung ketukan musik itu dengan jari, sambil duduk",
         "arah": "sehat",
         "effects": {
          "motivasi": 3,
          "mental": 2,
          "fokus": 3
         },
         "flag": "y09_ketuk_jari",
         "response": [
          {
           "who": "narasi",
           "text": "Jarinya mengetuk lutut mengikuti hitungan, rapi seperti yang diajarkan Kak Lia. Tubuhnya diam, tetapi telinganya bekerja, dan itu pun bagian dari menjadi penari."
          },
          {
           "who": "Mikayla",
           "text": "Hitunganku masih bener. Tuh kan. Aku nggak lupa apa-apa."
          },
          {
           "who": "narasi",
           "text": "Keyakinan kecil itu ia simpan baik-baik. Hari-hari cedera ternyata juga bisa memberi bukti, bukan hanya mengambil."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Ketika langit mulai oranye, Chevyta keluar membawa dua gelas air dan duduk di sebelahnya tanpa banyak tanya. Mereka menonton sore selesai seperti menonton pertunjukan yang tidak butuh tepuk tangan. Mikayla berpikir, mungkin hari yang tidak berlari pun tetap hari yang sampai."
     }
    ]
   },
   {
    "bg": "kelas-sd",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "guru",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Di sekolah, cedera Mikayla punya bentuk yang lain: surat izin olahraga, tas yang isinya diatur Ibu, dan teman-teman yang bertanya dengan berbagai tingkat kehalusan. Ada yang bertanya baik-baik, ada yang bertanya seperti wartawan, ada yang langsung menawarkan membawakan botol minum."
     },
     {
      "who": "Guru",
      "text": "Mikayla, selama pemulihan kamu duduk di bangku yang dekat pintu saja, ya. Bukan karena kamu berbeda, tapi supaya kamu tidak perlu berdesakan. Kalau ada yang terasa tidak enak, bilang ke Ibu Guru, jangan ditahan demi sopan."
     },
     {
      "who": "Mikayla",
      "text": "Iya, Bu. Tapi aku tetap boleh ikut piket yang ringan kan? Yang hapus papan tulis itu. Aku nggak mau dibilang enak-enakan."
     },
     {
      "who": "Guru",
      "text": "Boleh yang ringan dan aman. Teman-temanmu juga harus belajar bahwa membantu itu bukan mengambil semua tugas orang. Kalian semua lagi belajar hal yang sama sebenarnya."
     },
     {
      "who": "narasi",
      "text": "Pelajaran berjalan seperti biasa: pecahan yang membuat dahi berkerut, cerita yang dibaca bergantian, dan penghapus yang lagi-lagi hilang entah ke mana. Mikayla senang sekolah tidak ikut-ikutan memperlakukannya seperti barang pecah belah."
     },
     {
      "who": "Rani",
      "text": "Kayla, nanti jam olahraga kamu jadi pencatat skor aja ya sama aku kalau aku capek. Eh, maksudku aku yang main, kamu yang catat. Tulisanmu lebih kebaca dari tulisanku."
     },
     {
      "choice": {
       "prompt": "Jam olahraga. Kelas bergerak ke lapangan, Mikayla memegang papan catatan.",
       "options": [
        {
         "text": "Mencatat skor dengan serius dan menyemangati dari pinggir",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "mental": 3,
          "mood": 3
         },
         "flag": "y09_pencatat",
         "response": [
          {
           "who": "narasi",
           "text": "Ternyata menjadi pencatat itu pekerjaan sungguhan. Skor berubah cepat, teman-teman berdebat, dan hanya catatan Mikayla yang bisa dipercaya semua pihak."
          },
          {
           "who": "Mikayla",
           "text": "Yang tadi masuk, yang ini nggak. Aku lihat jelas. Pencatat nggak boleh disogok pakai permen ya."
          },
          {
           "who": "narasi",
           "text": "Ia pulang dari lapangan dengan suara agak serak karena menyemangati. Capek yang seperti itu terasa akrab dan aman."
          }
         ]
        },
        {
         "text": "Duduk jauh dan pura-pura membaca buku",
         "arah": "abaikan",
         "effects": {
          "mental": -3,
          "mood": -2,
          "kelompok": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Bukunya terbuka di halaman yang sama selama dua puluh menit. Sorak teman-temannya terdengar seperti dari ruangan sebelah yang pintunya ia tutup sendiri."
          },
          {
           "who": "Rani",
           "text": "Kayla! Tadi aku masukin dua! Kamu lihat nggak? ...Oh. Nggak apa-apa, nanti aku ceritain."
          },
          {
           "who": "narasi",
           "text": "Rani tidak marah, dan itu justru membuat Mikayla menyesal. Besok, pikirnya, ia akan duduk lebih dekat."
          }
         ]
        },
        {
         "text": "Bilang ke guru ia sedih tidak bisa ikut, lalu tetap menonton",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 1,
          "stres": -2
         },
         "flag": "y09_jujur_guru",
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, aku sedih dikit nggak bisa ikut. Tapi aku mau nonton aja di sini, boleh?"
          },
          {
           "who": "Guru",
           "text": "Boleh sekali. Sedih itu tidak harus disembunyikan supaya kamu kelihatan kuat. Duduk yang teduh, ya."
          },
          {
           "who": "narasi",
           "text": "Sedih yang diakui ternyata lebih ringan dibawa menonton. Ia bahkan tertawa ketika bola nyangkut di pagar dan semua orang menatapnya seperti benda museum."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sepulang sekolah, tas Mikayla memang lebih ringan, tetapi kepalanya penuh seperti anak sekolah mana pun: PR, cerita Rani, dan pertanyaan apakah besok kantin masih punya roti yang ia sukai. Cedera mengambil latihan sore, bukan seluruh harinya."
     }
    ]
   },
   {
    "bg": "kantin",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Kantin di jam istirahat adalah panggung tanpa koreografi: antrean yang berubah bentuk, uang kembalian yang berpindah tangan, dan bau mi yang membuat semua keputusan terasa mendesak. Salsa sudah mengamankan meja dengan cara meletakkan botol minumnya seperti bendera."
     },
     {
      "who": "Salsa",
      "text": "Duduk, Kayla. Aku yang antre. Bukan karena kamu nggak bisa, tapi karena antrean hari ini isinya anak-anak yang jalannya kayak dikejar bel. Kamu jaga meja, itu tugas paling berbahaya."
     },
     {
      "who": "Rani",
      "text": "Di sanggar kemarin Kak Lia bilang formasi kita ditahan dulu, nggak diubah. Tempatmu tetap tempatmu. Aku disuruh jangan bikin kamu mikir yang aneh-aneh, jadi aku lapor yang bener aja."
     },
     {
      "who": "Mikayla",
      "text": "Makasih ya udah lapor yang bener. Kalau kalian diam-diam aja, aku malah ngarang cerita yang lebih serem di kepala."
     },
     {
      "who": "narasi",
      "text": "Makanan datang: nasi, lauk, sayur yang diambil Salsa tanpa ditanya karena ia tahu Mikayla akan mengambilnya juga, dan es teh yang keringatnya membasahi meja. Bertiga mereka makan sambil membicarakan guru, PR, dan kucing kantin yang punya wilayah sendiri."
     },
     {
      "who": "Salsa",
      "text": "Pokoknya kamu makan yang bener. Badan lagi benerin diri itu butuh bahan. Itu kata ibuku, dan ibuku kalau soal makan nggak pernah kalah debat."
     },
     {
      "choice": {
       "prompt": "Rani menawarkan membagi jajan terakhirnya. Salsa sudah membuka bungkusnya sendiri.",
       "options": [
        {
         "text": "Makan secukupnya dan berbagi jajan bertiga",
         "arah": "sehat",
         "effects": {
          "kenyang": 5,
          "kelompok": 3,
          "mood": 3
         },
         "flag": "y09_jajan_bertiga",
         "response": [
          {
           "who": "narasi",
           "text": "Jajan itu dibagi tiga dengan ketelitian yang mengalahkan pelajaran pecahan pagi tadi. Tidak ada yang menghitung siapa dapat remah lebih banyak, karena remahnya memang untuk kucing kantin."
          },
          {
           "who": "Rani",
           "text": "Lihat kan, pecahan itu berguna. Bu Guru harus tahu kita praktik."
          },
          {
           "who": "narasi",
           "text": "Mikayla tertawa sampai es tehnya hampir tumpah. Hari cedera yang bisa ditertawakan ternyata bukan hari yang hilang."
          }
         ]
        },
        {
         "text": "Menolak semua jajan karena merasa tidak latihan",
         "arah": "abaikan",
         "effects": {
          "mood": -3,
          "mental": -2,
          "kenyang": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku nggak latihan, masa jajan terus. Nggak enak aja rasanya."
          },
          {
           "who": "Salsa",
           "text": "Kayla. Makan itu bukan hadiah latihan. Kamu hidup, ya kamu makan. Udah, ambil satu, jangan bikin aku ceramah di kantin."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengambil satu, awalnya karena Salsa, lalu karena memang enak. Pelajaran hari itu sederhana dan penting: tubuh yang pulih tetap berhak dirawat, bukan dihukum."
          }
         ]
        },
        {
         "text": "Membelikan Rani dan Salsa minum sebagai terima kasih",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mood": 3,
          "mental": 2
         },
         "flag": "y09_traktir_teh",
         "response": [
          {
           "who": "Mikayla",
           "text": "Yang ini aku ya. Kalian udah antre, udah lapor, udah jagain meja. Aku juga mau berguna."
          },
          {
           "who": "Rani",
           "text": "Wah, pencatat skor kita traktir. Catat di papan, Kayla, ini peristiwa besar."
          },
          {
           "who": "narasi",
           "text": "Uang sakunya berkurang sedikit, tetapi rasanya seperti ia kembali menjadi bagian dari bertiga itu, bukan orang yang hanya dijaga."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Bel berbunyi dan kantin bubar secepat ia penuh. Mikayla berjalan kembali ke kelas dengan tempo yang disesuaikan teman-temannya tanpa ada yang mengumumkannya. Kadang perhatian terbaik memang yang tidak pakai pengumuman."
     }
    ]
   },
   {
    "bg": "hujan",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "lelah"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "lelah"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Ada sore ketika hujan turun dan semua orang di rumah sama-sama lelah. PR Mikayla belum selesai, cucian Ibu belum kering, dan bunyi hujan di atap membuat rumah terasa kecil. Hari-hari cedera tidak semuanya hangat dan bijak; sebagian hanya basah dan membosankan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, aku bosan. Bosan banget. PR-nya juga ngeselin. Semua ngeselin hari ini."
     },
     {
      "who": "Chevyta",
      "text": "Ibu juga capek hari ini, Kayla. Jadi kita berdua lagi ngeselin. Untung rumah ini cukup besar buat dua orang capek."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap ibunya, kaget sedikit. Selama ini Ibu tampak seperti orang yang selalu punya tenaga cadangan. Sore itu Ibu hanya orang dewasa yang kehujanan urusan, duduk dengan teh yang sudah tidak terlalu hangat."
     },
     {
      "who": "Mikayla",
      "text": "Ibu capek gara-gara aku ya? Antar jemput, masak, ngingetin jadwal terus."
     },
     {
      "who": "Chevyta",
      "text": "Ibu capek karena hari ini memang panjang, bukan karena kamu beban. Kamu anak Ibu, bukan pekerjaan tambahan. Tapi Ibu juga manusia, jadi sore ini kita pelan-pelan berdua, ya."
     },
     {
      "choice": {
       "prompt": "Hujan belum reda. PR terbuka, teh mendingin, dua orang sama-sama lelah.",
       "options": [
        {
         "text": "Mengajak Ibu istirahat dulu, PR dilanjutkan sesudahnya",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "mental": 3,
          "stres": -3
         },
         "flag": "y09_istirahat_berdua",
         "response": [
          {
           "who": "narasi",
           "text": "Mereka duduk mendengarkan hujan tanpa mengerjakan apa pun selama sepuluh menit yang disengaja. Ternyata sepuluh menit bisa terasa seperti hadiah kalau tidak diisi rasa bersalah."
          },
          {
           "who": "Mikayla",
           "text": "Ternyata diam bareng itu enak juga, Bu. Nggak kayak diam sendirian."
          },
          {
           "who": "Chevyta",
           "text": "Iya. Nanti PR-nya kita cicil. Hujan saja tahu caranya turun pelan-pelan."
          }
         ]
        },
        {
         "text": "Ngambek dan menutup buku PR dengan keras",
         "arah": "konflik",
         "effects": {
          "ibu": -2,
          "stres": 3,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Bunyi buku ditutup itu lebih keras dari yang Mikayla maksudkan. Ibu tidak membalas dengan suara keras, hanya menarik napas dan berkata mereka bicara lagi kalau sudah sama-sama tenang."
          },
          {
           "who": "Mikayla",
           "text": "...Maaf, Bu. Aku nggak marah sama Ibu. Aku marah sama hari ini."
          },
          {
           "who": "Chevyta",
           "text": "Ibu tahu. Hari ini memang boleh dimarahi sedikit. Bukunya jangan, dia tidak salah apa-apa."
          }
         ]
        },
        {
         "text": "Menyelesaikan PR pelan-pelan sambil Ibu melipat cucian",
         "arah": "sehat",
         "effects": {
          "fokus": 3,
          "mental": 2,
          "ibu": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tidak ada percakapan besar sore itu. Hanya pensil, cucian yang dilipat, dan hujan yang akhirnya mengecil jadi tetesan di talang. Kadang rukun itu bentuknya bekerja berdampingan tanpa saling menuntut ceria."
          },
          {
           "who": "Mikayla",
           "text": "Selesai, Bu. Yang nomor empat aku nggak yakin, tapi udah aku coba beneran."
          },
          {
           "who": "Chevyta",
           "text": "Itu cukup untuk hari ini. Besok tanya guru. Sekarang kita makan yang hangat-hangat."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Malamnya hujan berhenti dan jalan di depan rumah berkilau kena lampu. Mikayla belajar hal yang tidak diajarkan panggung mana pun: orang yang menjaganya juga perlu dijaga, dan menjaganya bisa sesederhana tidak menuntut Ibu selalu kuat."
     }
    ]
   },
   {
    "bg": "kamar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "sedih"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Godaan terbesar datang bukan di sanggar, melainkan di kamar, ketika tidak ada yang melihat. Video latihan lama di ponsel Ibu, musik yang ia hafal di luar kepala, dan lantai kamar yang kosong persis seluas satu putaran kecil."
     },
     {
      "who": "narasi",
      "text": "Mikayla duduk di tepi tempat tidur dan menatap lantai itu. Ia tahu arahan. Ia juga tahu betapa mudahnya berbohong kepada diri sendiri dengan kata cuma: cuma sebentar, cuma yang ringan, cuma membuktikan masih bisa."
     },
     {
      "who": "Mikayla",
      "text": "Kalau aku coba dan nggak sakit, berarti aku udah sembuh. Kalau sakit... ya aku berhenti. Gitu kan logikanya? Kok kedengarannya kayak logika yang dicari-cari ya."
     },
     {
      "who": "narasi",
      "text": "Ia teringat sore di teras, ketika musik dari jauh lewat dan ia tetap menggambar. Ternyata ia pernah berhasil membiarkan musik lewat. Ingatan itu berdiri di sebelah godaannya seperti teman yang tidak banyak bicara.",
      "jika": "y09_musik_lewat"
     },
     {
      "who": "narasi",
      "text": "Jarinya tanpa sadar mengetuk hitungan di lutut, seperti sore di teras. Telinganya masih penari. Tangannya masih penari. Hanya bagian lain yang sedang minta waktu, dan minta waktu bukan berarti berhenti selamanya.",
      "jika": "y09_ketuk_jari"
     },
     {
      "choice": {
       "prompt": "Lantai kamar kosong. Musik lama siap diputar. Tidak ada yang melihat.",
       "options": [
        {
         "text": "Memanggil Ibu dan mengaku sedang tergoda",
         "arah": "sehat",
         "effects": {
          "ibu": 5,
          "mental": 4,
          "fisik": 3
         },
         "flag": "y09_ngaku_godaan",
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu! Aku lagi pengin coba-coba di kamar. Aku bilang sekarang sebelum aku beneran coba."
          },
          {
           "who": "Chevyta",
           "text": "Terima kasih sudah bilang, Kayla. Itu berani, tahu tidak? Sini, ponselnya Ibu pegang dulu malam ini. Kita bikin minuman hangat, kamu cerita bagian mana yang paling kamu kangenin."
          },
          {
           "who": "narasi",
           "text": "Godaan itu tidak hilang seketika, tetapi kehilangan tempat sembunyinya. Malam itu Mikayla tidur dengan rindu yang diakui, bukan rindu yang diselundupkan."
          }
         ]
        },
        {
         "text": "Menonton videonya saja, sambil duduk, lalu menutupnya",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "motivasi": 2,
          "stres": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia menonton satu video sampai habis, memperhatikan peralihan yang dulu sering ia banggakan. Lalu, sebelum video berikutnya mulai sendiri, ia menutupnya dan meletakkan ponsel jauh dari tempat tidur."
          },
          {
           "who": "Mikayla",
           "text": "Cukup. Aku masih hafal. Nggak perlu dibuktiin malam ini."
          },
          {
           "who": "narasi",
           "text": "Tangannya sempat gemetar sedikit, bukan karena nyeri, melainkan karena menahan diri memang pekerjaan. Pekerjaan yang malam itu ia selesaikan."
          }
         ]
        },
        {
         "text": "Berdiri dan mencoba satu gerakan kecil diam-diam",
         "arah": "paksa",
         "effects": {
          "fisik": -4,
          "mental": -3,
          "stres": 4
         },
         "flag": "y09_coba_diam",
         "response": [
          {
           "who": "narasi",
           "text": "Gerakan itu belum selesai ketika tubuhnya menjawab dengan jelas bahwa belum waktunya. Mikayla duduk kembali cepat-cepat, jantungnya berdebar, bukan bangga melainkan takut dan menyesal."
          },
          {
           "who": "Mikayla",
           "text": "...Bodoh. Aku tahu kok. Aku tahu, tapi tetap aja."
          },
          {
           "who": "narasi",
           "text": "Ia tidak bisa membatalkan gerakan itu. Yang bisa ia lakukan hanya satu: jujur sesudahnya, dan malam itu kejujuran terasa lebih berat daripada gerakannya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sebelum tidur, Mikayla akhirnya bercerita kepada Ibu dengan suara kecil. Ibu kecewa dan khawatir, tidak disembunyikan, tetapi ia tidak berteriak. Mereka sepakat menceritakannya juga saat kontrol, karena pemulihan yang jujur lebih aman daripada pemulihan yang kelihatan rapi.",
      "jika": "y09_coba_diam"
     },
     {
      "who": "narasi",
      "text": "Kamar itu kembali jadi kamar biasa: buku gambar, selendang terlipat, lampu kecil. Mikayla mulai mengerti bahwa menjaga tubuh bukan kejadian sekali, melainkan keputusan yang harus diambil lagi setiap kali lantai kosong terlihat mengundang."
     }
    ]
   },
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Beberapa hari kemudian Kak Lia menelepon, bukan untuk menanyakan kapan Mikayla kembali, melainkan untuk menanyakan kabarnya sebagai anak, bukan sebagai formasi. Suaranya di pengeras ponsel terdengar sama seperti di sanggar, hanya tanpa bunyi kipas di belakangnya."
     },
     {
      "who": "Kak Lia",
      "text": "Kayla, Kakak dengar dari Rani kamu jadi pencatat skor paling galak se-sekolah. Bagus. Ketelitian itu nanti kepakai lagi di sanggar, percaya deh."
     },
     {
      "who": "Mikayla",
      "text": "Kak, kalau aku kelamaan istirahat, aku ketinggalan jauh nggak? Yang lain kan jalan terus."
     },
     {
      "who": "Kak Lia",
      "text": "Yang lain jalan, kamu juga jalan, cuma jalannya lagi beda. Nanti kalau kamu kembali, kita atur dari tempatmu berdiri, bukan dari tempat orang lain. Kakak tidak pernah mengukur penari dari siapa yang paling cepat memaksa diri."
     },
     {
      "who": "Chevyta",
      "text": "Lia, terima kasih ya sudah telepon. Dia dengar dari Ibu tiap hari, tapi dengar dari pelatihnya itu beda bunyinya."
     },
     {
      "who": "Kak Lia",
      "text": "Ibu yang tiap hari di sebelahnya itu yang paling berat tugasnya. Saya cuma telepon. Kayla, dengar ya: tugasmu sekarang pulih. Itu tugas sungguhan, bukan libur yang harus kamu tebus nanti."
     },
     {
      "choice": {
       "prompt": "Kak Lia bertanya apakah ada yang mau Mikayla sampaikan ke teman-teman sanggar.",
       "options": [
        {
         "text": "Menitipkan pesan: tempatnya dijaga, ia juga menjaga dirinya",
         "arah": "sehat",
         "effects": {
          "pelatih": 4,
          "kelompok": 3,
          "mental": 3
         },
         "flag": "y09_pesan_sanggar",
         "response": [
          {
           "who": "Mikayla",
           "text": "Bilangin mereka aku kangen, Kak. Tapi aku lagi benerin diri beneran. Nanti kalau balik, aku mau balik yang siap, bukan yang nekat."
          },
          {
           "who": "Kak Lia",
           "text": "Pesan diterima. Itu pesan penari yang dewasa, Kayla. Kakak sampaikan persis begitu."
          },
          {
           "who": "narasi",
           "text": "Sesudah telepon ditutup, Mikayla duduk lama dengan senyum kecil. Ia masih bagian dari sanggar itu, bahkan dari ruang keluarga rumahnya."
          }
         ]
        },
        {
         "text": "Bilang tidak ada, padahal banyak yang ingin dikatakan",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -2,
          "pelatih": -1
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Nggak ada, Kak. Biasa aja."
          },
          {
           "who": "Kak Lia",
           "text": "Ya sudah. Kalau nanti ada, Kakak di sini. Pintunya tidak ditutup cuma karena kamu lagi diam."
          },
          {
           "who": "narasi",
           "text": "Telepon selesai dan kata-kata yang tidak terucap berputar di kepala Mikayla sepanjang sore. Ia mencatatnya di buku gambar, setidaknya kata-kata itu punya tempat."
          }
         ]
        },
        {
         "text": "Bertanya bolehkah ia datang menonton suatu hari nanti",
         "arah": "sehat",
         "effects": {
          "pelatih": 3,
          "motivasi": 3,
          "mental": 2
         },
         "flag": "y09_tanya_nonton",
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, nanti kalau diizinkan, aku boleh datang nonton aja nggak? Duduk doang. Aku janji duduk."
          },
          {
           "who": "Kak Lia",
           "text": "Kalau sudah diizinkan dan Ibumu setuju, boleh. Kita atur supaya kamu nonton dengan nyaman, bukan nonton sambil menahan diri sendirian di pojok."
          },
          {
           "who": "narasi",
           "text": "Janji yang bersyarat itu justru menenangkan. Ada hari yang bisa ditunggu, dan syaratnya jelas, bukan sekadar semoga."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Chevyta meletakkan ponsel dan mengacak rambut anaknya pelan. Dua perempuan di ruang keluarga itu, ibu dan anak yang wajahnya mirip kalau sama-sama lelah, duduk sebentar tanpa perlu menyimpulkan apa-apa. Telepon tadi cukup untuk hari itu."
     }
    ]
   },
   {
    "bg": "kota-malam",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Malam sebelum kontrol berikutnya, Mikayla mencoret hari-hari di jadwal kulkas satu per satu. Coretannya tidak rapi. Ada hari yang dicoret dengan bintang, ada yang dicoret dengan garis kesal, ada yang dihiasi gambar kucing kecil di pojoknya."
     },
     {
      "who": "Mikayla",
      "text": "Ternyata hari-harinya lewat juga ya, Bu. Waktu hari pertama rasanya lama banget, kayak nggak bakal selesai."
     },
     {
      "who": "Chevyta",
      "text": "Hari yang berat memang terasa panjang waktu dijalani, pendek waktu diingat. Kamu sudah jalani semuanya, Kayla. Yang bosan, yang hujan, yang pengin nekat. Itu bukan kecil."
     },
     {
      "who": "narasi",
      "text": "Ia teringat malam ketika ia memanggil Ibu sebelum mencoba-coba di kamar. Dari semua hari di kertas itu, malam itulah yang paling ia banggakan, padahal tidak ada penonton dan tidak ada musik.",
      "jika": "y09_ngaku_godaan"
     },
     {
      "who": "narasi",
      "text": "Ada satu hari yang coretannya paling tebal, hari ketika ia mencoba diam-diam lalu mengaku. Mikayla tidak menghapusnya. Kertas itu catatan yang jujur, dan besok di kontrol ia akan bercerita apa adanya.",
      "jika": "y09_coba_diam"
     },
     {
      "who": "narasi",
      "text": "Ia juga teringat sup siang dan jabatan pencicip resmi. Hari-hari cedera ternyata menyimpan hal-hal enak juga, kalau ia mau mengingatnya dengan adil.",
      "jika": "y09_makan_berdua"
     },
     {
      "choice": {
       "prompt": "Besok kontrol. Mikayla menatap bintang kecil yang dulu ia gambar di kalender.",
       "options": [
        {
         "text": "Menyiapkan pertanyaan jujur untuk besok",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 3,
          "fokus": 3
         },
         "flag": "y09_pertanyaan_kontrol",
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku mau nanya apa yang udah boleh, apa yang belum, dan kalau aku kangen banget aku harus ngapain. Yang terakhir itu pertanyaan beneran, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Itu pertanyaan paling beneran malah. Tulis, biar besok tidak hilang karena gugup."
          },
          {
           "who": "narasi",
           "text": "Tiga pertanyaan itu ditulis di kertas kecil dan dimasukkan ke tas. Gugupnya masih ada, tetapi sekarang gugupnya punya daftar."
          }
         ]
        },
        {
         "text": "Berharap besok langsung boleh semuanya",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "mental": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Besok kalau dibilang udah boleh semua, aku langsung latihan full ya, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Besok kita dengarkan dulu, Kayla. Harapan boleh tinggi, tapi langkah tetap satu-satu. Ibu tidak mau kamu pulang kecewa cuma karena kabar baiknya tidak sebesar khayalanmu."
          },
          {
           "who": "narasi",
           "text": "Mikayla menggerutu, tetapi malam itu ia tetap menyiapkan tas dengan rapi. Di dalam hati ia tahu Ibu benar, hanya saja mengakuinya butuh waktu semalam."
          }
         ]
        },
        {
         "text": "Tidur lebih awal supaya besok datang lebih cepat",
         "arah": "sehat",
         "effects": {
          "tidur": 5,
          "stamina": 3,
          "mental": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Strategi tidur lebih awal itu tidak benar-benar mempercepat waktu, tetapi membuat badannya lebih siap menghadapinya. Ibu mematikan lampu kamar dan membiarkan lampu kecil menyala."
          },
          {
           "who": "Chevyta",
           "text": "Selamat tidur, penari Ibu. Besok kita dengarkan sama-sama, seperti biasa."
          },
          {
           "who": "narasi",
           "text": "Seperti biasa. Kata-kata itu yang membawa Mikayla tidur, bukan janji bahwa semuanya akan sempurna."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di kulkas, magnet stroberi masih memegang kertas jadwal yang sudah penuh coretan. Hari-hari yang tidak berlari itu ternyata tetap bergerak: dari takut, ke bosan, ke jujur, ke siap mendengarkan. Mikayla belum kembali menari, tetapi ia sudah kembali percaya bahwa jalan pulang ke sanggar itu ada, dan ia sedang menapakinya pelan-pelan, ditemani ibunya."
     }
    ]
   }
  ]
 },
 {
  "id": "y10",
  "insertAfterKey": "6",
  "fase": "Kelas 5 SD",
  "title": "Teman yang Menyesuaikan Tempo",
  "subtitle": "Kelas 5 SD — pemulihan tidak dijalani sendirian, dan teman pun belajar caranya",
  "scenes": [
   {
    "bg": "sanggar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sesudah diizinkan kembali sebagian, Mikayla mengira bagian tersulit sudah lewat. Ternyata ada kesulitan baru yang tidak tertulis di arahan mana pun: semua orang menyayanginya dengan cara yang berbeda-beda, dan sebagian cara itu justru membuat napasnya sesak."
     },
     {
      "who": "Salsa",
      "text": "Kayla duduk. Botolnya aku bawain. Tasnya jangan diangkat. Kamu mau apa? Bilang aja, aku ambilin. Semuanya aku ambilin."
     },
     {
      "who": "Mikayla",
      "text": "Sal, aku cuma mau ambil buku catatanku sendiri. Bukunya ringan. Aku juga masih bisa jalan ke tas, itu diizinkan, beneran."
     },
     {
      "who": "Rani",
      "text": "Aku sih takut nanya apa-apa. Takut salah ngomong, takut kamu sedih, takut Kak Lia marah. Jadi aku diam aja, tapi diam juga aneh ya?"
     },
     {
      "who": "narasi",
      "text": "Bertiga mereka menatap satu sama lain di pinggir ruang latihan, sementara musik belum dimulai. Mikayla sadar teman-temannya juga sedang belajar, hanya saja tidak ada yang memberi mereka kertas arahan."
     },
     {
      "choice": {
       "prompt": "Salsa menjaga terlalu rapat, Rani takut salah. Mikayla di tengah-tengahnya.",
       "options": [
        {
         "text": "Mengatakan dengan jelas apa yang membantu dan apa yang tidak",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mental": 4,
          "stres": -3
         },
         "flag": "y10_bilang_jelas",
         "response": [
          {
           "who": "Mikayla",
           "text": "Dengar ya. Yang membantu: temenin aku biasa aja, percaya kalau aku bilang berhenti, dan jangan sembunyiin cerita sanggar. Yang nggak membantu: aku diperlakukan kayak gelas retak."
          },
          {
           "who": "Salsa",
           "text": "...Oke. Tapi kalau aku refleks ngambilin botolmu, jangan marah. Refleks itu susah dimatiin."
          },
          {
           "who": "narasi",
           "text": "Rani tertawa duluan, lalu semuanya tertawa. Aturan baru bertiga itu tidak ditulis di kertas, tetapi hari itu juga langsung dipakai."
          }
         ]
        },
        {
         "text": "Membiarkan saja supaya tidak ada yang tersinggung",
         "arah": "abaikan",
         "effects": {
          "mental": -3,
          "stres": 3,
          "kelompok": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla membiarkan botolnya dibawakan, tasnya digeserkan, dan ceritanya disaring. Sore itu ia pulang dengan rasa kesal yang tidak tahu harus ditujukan ke siapa."
          },
          {
           "who": "Mikayla",
           "text": "Mereka baik, Bu. Tapi aku capek dijagain kayak gitu. Aneh ya aku ini."
          },
          {
           "who": "Chevyta",
           "text": "Tidak aneh. Dijaga dan dikecilkan itu beda rasanya. Besok bilang pelan-pelan, ya. Teman baik bisa diajak belajar."
          }
         ]
        },
        {
         "text": "Meledak kesal di depan ruang latihan",
         "arah": "konflik",
         "effects": {
          "kelompok": -3,
          "mental": -2,
          "stres": 3
         },
         "flag": "y10_meledak",
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku nggak serapuh itu! Kalian tuh bikin aku ngerasa makin sakit tahu nggak!"
          },
          {
           "who": "narasi",
           "text": "Rani mundur selangkah, Salsa memegang botol minum Mikayla seperti barang bukti. Musik di dalam belum mulai, tetapi sore itu sudah terasa sumbang."
          },
          {
           "who": "Salsa",
           "text": "...Ya maaf. Aku cuma takut kamu kenapa-kenapa lagi. Tapi ya udah, aku dengar."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Latihan sore itu berjalan dengan porsi masing-masing: yang lain menari penuh, Mikayla mengikuti bagian yang diizinkan lalu duduk mencatat. Untuk pertama kalinya ia mengerti bahwa pemulihan bukan hanya urusan tubuhnya, melainkan juga urusan orang-orang yang menari di sebelahnya."
     }
    ]
   },
   {
    "bg": "sanggar-sepi",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "pelatih",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Kak Lia memanggil Mikayla sesudah latihan, bukan untuk menegur, melainkan untuk menunjukkan buku catatan pelatih yang tebal dan penuh coretan. Di dalamnya ada nama semua anak, bukan hanya yang paling cepat hafal."
     },
     {
      "who": "Kak Lia",
      "text": "Kakak mau minta tolong, Kayla. Bukan tugas kasihan, ya. Kamu itu telinganya bagus dan catatanmu rapi. Selama porsimu belum penuh, kamu bantu Kakak bikin kartu hitungan buat anak-anak yang sering tertukar peralihannya. Mau?"
     },
     {
      "who": "Mikayla",
      "text": "Itu beneran berguna, Kak? Atau Kakak cuma cariin aku kesibukan biar aku nggak sedih di pojok?"
     },
     {
      "who": "Kak Lia",
      "text": "Dua-duanya bisa benar, tapi yang pertama lebih benar. Kartu itu Kakak butuhkan dari dulu, cuma tidak pernah sempat. Kamu yang paling tahu rasanya bingung di peralihan itu, karena dulu kamu juga pernah."
     },
     {
      "who": "narasi",
      "text": "Mikayla memandangi kertas-kertas kosong seukuran kartu. Tiba-tiba duduk di pinggir tidak lagi berarti menonton hidup orang lain. Ada pekerjaan dengan namanya di atasnya."
     },
     {
      "minigame": "hafalan",
      "title": "Kartu Hitungan untuk Sanggar",
      "difficulty": 1
     },
     {
      "choice": {
       "prompt": "Kartu pertama selesai. Rani dan Salsa mengintip dari pintu.",
       "options": [
        {
         "text": "Mengajak mereka menguji kartu itu bersama",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "motivasi": 3,
          "fokus": 3
         },
         "flag": "y10_kartu_bertiga",
         "response": [
          {
           "who": "Rani",
           "text": "Oh! Yang ini nih yang aku selalu kebalik. Kalau digambar gini aku ngerti. Kayla, kamu harus bikin buat semua tarian."
          },
          {
           "who": "Mikayla",
           "text": "Pelan-pelan. Satu tarian dulu. Aku lagi belajar nggak ngerjain semuanya sekaligus, ingat?"
          },
          {
           "who": "narasi",
           "text": "Salsa mengangguk setuju dengan gaya orang yang baru belajar menahan refleks. Kartu itu lulus ujian pertamanya sore itu juga."
          }
         ]
        },
        {
         "text": "Mengerjakannya sendiri sampai malam supaya cepat selesai",
         "arah": "paksa",
         "effects": {
          "mental": -2,
          "stres": 3,
          "tidur": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di rumah, kartu-kartu itu menyebar di meja sampai Ibu harus mengingatkan jam tidur dua kali. Mikayla sadar pola lama bisa menyamar jadi tugas baru: berlebihan tetap berlebihan, meski yang dikerjakan kertas."
          },
          {
           "who": "Chevyta",
           "text": "Kartunya tidak akan kabur, Kayla. Yang kamu jaga itu bukan cuma badan, tapi juga caramu bekerja."
          },
          {
           "who": "narasi",
           "text": "Ia membereskan meja dengan berat hati, tetapi besoknya kartu yang dibuat dengan kepala segar ternyata jauh lebih jelas."
          }
         ]
        },
        {
         "text": "Menyerahkan kartu itu ke Kak Lia tanpa berani melihat reaksinya",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "motivasi": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kak Lia membacanya lama, lalu menempelkan kartu itu di dinding dekat cermin, di tempat semua anak bisa melihatnya. Tidak ada pidato. Penempelan itu sendiri sudah jawabannya."
          },
          {
           "who": "Kak Lia",
           "text": "Besok kita pakai. Kalau ada yang bingung, mereka tanya pembuatnya."
          },
          {
           "who": "narasi",
           "text": "Mikayla pulang dengan pipi hangat. Dinding sanggar kini punya sedikit tulisannya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore itu Mikayla belajar bahwa berguna tidak selalu berarti berada di tengah formasi. Kadang berguna itu duduk, mendengarkan baik-baik, dan menuliskan hal yang membuat temanmu tidak lagi tersesat di hitungan yang sama."
     }
    ]
   },
   {
    "bg": "taman",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Hari libur, bertiga mereka pergi ke taman dengan bekal dari rumah masing-masing dan aturan yang diumumkan Salsa di gerbang: tidak ada latihan selundupan, tidak ada lomba lari, dan yang melanggar harus mencuci semua kotak makan."
     },
     {
      "who": "Rani",
      "text": "Aku bawa kartu. Bukan kartu hitungan, kartu main. Yang kalah gantian cerita hal paling memalukan di sekolah. Aku sudah siap kalah, ceritaku banyak."
     },
     {
      "who": "Salsa",
      "text": "Aku bawa buah sama roti. Ibuku bilang kalau pulang masih sisa banyak, berarti aku nggak becus jadi tuan rumah taman."
     },
     {
      "who": "Mikayla",
      "text": "Aku bawa buku gambar. Kalian jadi model ya, tapi model yang boleh gerak. Aku gambar yang aku ingat aja."
     },
     {
      "who": "narasi",
      "text": "Taman siang itu ramai oleh keluarga, penjual balon, dan anak-anak yang berlari tanpa beban pikiran. Mikayla menonton mereka sebentar, menunggu rasa iri datang. Rasa itu datang, duduk sebentar, lalu kalah oleh suara Rani yang kalah kartu dan mulai bercerita."
     },
     {
      "choice": {
       "prompt": "Anak-anak lain berlari-larian di rumput. Tikar mereka teduh dan penuh makanan.",
       "options": [
        {
         "text": "Tetap di tikar dan menikmati permainan kartu",
         "arah": "sehat",
         "effects": {
          "mood": 4,
          "kelompok": 3,
          "mental": 3
         },
         "flag": "y10_tikar_taman",
         "response": [
          {
           "who": "narasi",
           "text": "Permainan kartu itu ternyata lebih seru daripada yang Mikayla kira, terutama karena Rani tidak bisa menyimpan wajah kalau kartunya bagus. Tawa mereka sampai membuat keluarga di tikar sebelah ikut tersenyum."
          },
          {
           "who": "Mikayla",
           "text": "Rani, wajahmu itu pengumuman. Aku tahu kartumu bagus dari alisnya."
          },
          {
           "who": "Rani",
           "text": "Alisku pengkhianat. Ya udah, aku cerita lagi yang memalukan. Dengar ya, ini yang paling parah."
          }
         ]
        },
        {
         "text": "Mengaku iri, lalu minta diceritakan hal lucu",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "kelompok": 3,
          "stres": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku iri dikit lihat mereka lari. Udah, aku bilang. Sekarang ceritain yang lucu biar irinya nggak betah."
          },
          {
           "who": "Salsa",
           "text": "Siap. Rani, keluarkan cerita penghapus hilang itu. Yang versi lengkap."
          },
          {
           "who": "narasi",
           "text": "Iri yang diakui ternyata tidak betah lama-lama, apalagi di tikar yang penuh roti dan cerita memalukan."
          }
         ]
        },
        {
         "text": "Pura-pura tidak peduli dan menggambar terus tanpa bicara",
         "arah": "abaikan",
         "effects": {
          "mood": -2,
          "kelompok": -2,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Gambarnya bagus, tetapi sore itu ada dinding tipis antara Mikayla dan dua temannya. Salsa akhirnya menggeser kotak buah ke depannya tanpa banyak kata."
          },
          {
           "who": "Salsa",
           "text": "Makan dulu. Gambar juga butuh tenaga. Nanti kalau mau cerita, kami di sini. Kalau nggak, buahnya tetap buat kamu."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengambil buah itu. Dinding tipisnya retak sedikit, cukup untuk hari itu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka pulang sebelum taman terlalu ramai, membawa kotak makan kosong dan cerita yang akan diulang-ulang berminggu-minggu. Mikayla mencatat dalam hati: hari libur yang baik tidak harus membuktikan apa-apa kepada tubuhnya."
     }
    ]
   },
   {
    "bg": "kelas-sd",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "guru",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Di sekolah ada tugas kelompok membuat poster budaya, dan untuk sekali ini pengalaman Mikayla di sanggar menjadi modal yang tidak menuntut tubuhnya bergerak. Kelompoknya kebagian tari tradisional, dan semua mata langsung menoleh kepadanya."
     },
     {
      "who": "Guru",
      "text": "Ingat, tugas kelompok artinya semua bekerja. Mikayla boleh berbagi pengalaman, tapi bukan berarti poster ini tugas Mikayla sendirian. Bagi peran yang adil, ya."
     },
     {
      "who": "Rani",
      "text": "Aku yang gambar bingkai, dia yang cari bahan bacaan, Kayla yang periksa isinya bener apa nggak. Yang nulis besar-besar siapa? Tulisan Kayla paling rapi sih..."
     },
     {
      "who": "Mikayla",
      "text": "Aku periksa isi sama bikin judul. Sisanya bagi rata. Aku lagi latihan nggak ngambil semua, ini latihan resmiku."
     },
     {
      "who": "narasi",
      "text": "Poster itu tumbuh pelan-pelan di atas karton: gambar selendang, penjelasan singkat, dan fakta-fakta yang mereka periksa dari buku perpustakaan, bukan karangan. Mikayla menolak menulis hal yang tidak ia ketahui pasti, meski kedengarannya keren."
     },
     {
      "choice": {
       "prompt": "Seorang teman mengusulkan menulis klaim besar supaya poster terlihat hebat.",
       "options": [
        {
         "text": "Menolak dan memilih fakta yang bisa mereka periksa",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mental": 3,
          "kelompok": 2
         },
         "flag": "y10_poster_jujur",
         "response": [
          {
           "who": "Mikayla",
           "text": "Jangan ngarang. Tari itu udah keren tanpa ditambah-tambahin. Kita tulis yang ada di buku sama yang beneran aku alami aja."
          },
          {
           "who": "Guru",
           "text": "Itu sikap peneliti yang baik. Poster yang jujur lebih hebat daripada poster yang ramai tapi salah."
          },
          {
           "who": "narasi",
           "text": "Kelompoknya menggerutu sebentar, lalu bangga juga ketika poster mereka jadi yang paling bisa dipertanggungjawabkan di kelas."
          }
         ]
        },
        {
         "text": "Membiarkan saja supaya cepat selesai",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Klaim besar itu tertulis dengan spidol paling tebal. Setiap kali Mikayla melewati poster itu di dinding kelas, matanya selalu tersangkut di kalimat yang ia tahu tidak pasti."
          },
          {
           "who": "Mikayla",
           "text": "Bu, yang itu kayaknya harus dibenerin deh. Aku nggak enak lihatnya."
          },
          {
           "who": "narasi",
           "text": "Mereka memperbaikinya dengan kertas tempelan. Tidak serapi aslinya, tetapi Mikayla bisa melewatinya dengan tenang."
          }
         ]
        },
        {
         "text": "Mengambil alih seluruh poster supaya benar semua",
         "arah": "paksa",
         "effects": {
          "stres": 4,
          "kelompok": -2,
          "stamina": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Poster itu memang jadi benar, tetapi teman-teman kelompoknya pulang dengan perasaan hanya menonton. Mikayla kelelahan dan sadar ia baru saja mengulang pola yang sedang ia pelajari untuk ditinggalkan."
          },
          {
           "who": "Rani",
           "text": "Kayla, lain kali bagi-bagi ya. Kami juga pengin bisa bilang ini kerjaan kami."
          },
          {
           "who": "Mikayla",
           "text": "...Iya. Maaf. Aku kebiasaan ngambil semua. Lagi belajar, beneran."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Poster itu ditempel di dinding kelas, miring sedikit karena selotipnya kurang. Mikayla memandanginya dan berpikir bahwa menjadi penari ternyata juga berarti menjaga cerita tari tetap jujur, bahkan di atas karton kelas lima."
     }
    ]
   },
   {
    "bg": "warung",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "penjual",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sepulang sekolah, Salsa mengajak mampir ke warung dekat sanggar, warung yang pemiliknya hafal pesanan anak-anak latihan lebih baik daripada sebagian anak hafal peralihan. Mikayla sudah lama tidak mampir, dan bau gorengan sore itu seperti menyambutnya pulang."
     },
     {
      "who": "Penjual",
      "text": "Eh, penari kita datang lagi. Sudah mendingan? Duduk dulu, jangan berdiri di antrean. Yang biasa? Atau hari ini mau yang hangat-hangat?"
     },
     {
      "who": "Mikayla",
      "text": "Yang hangat, Bu. Sama minum. Aku lagi jajan yang bener, kata Ibu badan lagi benerin diri butuh dirawat."
     },
     {
      "who": "Penjual",
      "text": "Ibumu benar. Anak-anak ini kalau sudah latihan suka lupa makan, giliran sakit baru ingat warung Ibu. Kamu jangan begitu lagi ya."
     },
     {
      "who": "narasi",
      "text": "Salsa memesan untuk dirinya dan, dengan susah payah, membiarkan Mikayla membawa gelasnya sendiri ke bangku. Refleks menjaga itu masih ada, tetapi sekarang ia bertanya dulu dengan mata, dan Mikayla menjawab dengan anggukan."
     },
     {
      "who": "narasi",
      "text": "Aturan yang Mikayla ucapkan di sanggar hari itu ternyata bekerja. Salsa masih perhatian, tetapi perhatiannya kini mengetuk pintu dulu sebelum masuk.",
      "jika": "y10_bilang_jelas"
     },
     {
      "choice": {
       "prompt": "Uang saku Mikayla pas-pasan. Ada jajan kesukaan dan ada tabungan kecil di rumah.",
       "options": [
        {
         "text": "Jajan secukupnya dan tetap menyisihkan untuk celengan",
         "arah": "sehat",
         "effects": {
          "kenyang": 4,
          "mood": 3,
          "mental": 2
         },
         "flag": "y10_jajan_cukup",
         "response": [
          {
           "who": "narasi",
           "text": "Ia memilih yang hangat dan mengenyangkan, bukan semuanya sekaligus. Sisa uangnya tetap ada, dan rasanya anehnya lebih puas daripada jajan membabi buta."
          },
          {
           "who": "Salsa",
           "text": "Kamu berubah, Kayla. Dulu semua mau. Sekarang pakai mikir."
          },
          {
           "who": "Mikayla",
           "text": "Aku lagi belajar kata cukup. Susah, tapi ternyata enak juga."
          }
         ]
        },
        {
         "text": "Memborong jajan karena merasa sudah lama menahan diri",
         "arah": "abaikan",
         "effects": {
          "kenyang": 5,
          "mood": 2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Bungkusnya banyak, perutnya penuh, dan celengannya minggu ini tidak kebagian. Tidak ada bencana, hanya pelajaran kecil yang rasanya seperti kekenyangan."
          },
          {
           "who": "Penjual",
           "text": "Besok-besok yang cukup saja ya, Nak. Warung Ibu tidak akan pindah."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk sambil memegang perut. Cukup memang kata yang harus dilatih, seperti hitungan."
          }
         ]
        },
        {
         "text": "Berbagi jajan dengan Salsa dan menyimpan sisanya",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "kenyang": 4,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Jajan yang dibagi dua di bangku warung sore itu terasa lebih enak daripada jajan sendiri-sendiri. Pemilik warung menambahkan senyum gratis yang tidak masuk hitungan."
          },
          {
           "who": "Salsa",
           "text": "Ini baru bener. Kamu traktir setengah, aku traktir setengah. Adil kayak poster kelompokmu."
          },
          {
           "who": "narasi",
           "text": "Mereka pulang dengan perut cukup dan uang saku yang masih punya sisa untuk celengan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di jalan pulang, Mikayla berpikir warung itu juga bagian dari sanggar dalam arti tertentu: tempat anak-anak belajar antre, berbagi, dan diingatkan makan oleh orang dewasa yang memperhatikan mereka bertahun-tahun."
     }
    ]
   },
   {
    "bg": "sanggar-sepi",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "tekad"
     },
     {
      "id": "pelatih",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Hari latihan bertahap berikutnya, porsi Mikayla naik sedikit sesuai arahan, dan kata sedikit itu harus ia pegang erat-erat. Rani ditugaskan Kak Lia menjadi teman hitungan: bukan penjaga, melainkan pasangan yang sama-sama berhenti ketika waktunya berhenti."
     },
     {
      "who": "Kak Lia",
      "text": "Hari ini kita naik satu anak tangga, bukan satu lantai. Kayla, kalau ada tanda apa pun, kamu bilang. Rani, tugasmu bukan menyemangati dia melewati batas. Tugasmu menemani dia menepati batas."
     },
     {
      "who": "Rani",
      "text": "Siap, Kak. Aku galak soal batas mulai sekarang. Kayla, jangan coba-coba nambah sendiri, aku lapor."
     },
     {
      "who": "Mikayla",
      "text": "Kalian berdua kompak banget. Aku nggak punya kesempatan nekat sama sekali nih."
     },
     {
      "who": "Kak Lia",
      "text": "Memang itu rencananya. Nekat itu lebih susah kalau ada teman yang sayang padamu dengan cara yang benar."
     },
     {
      "minigame": "pemulihan",
      "title": "Satu Anak Tangga, Bukan Satu Lantai",
      "difficulty": 1
     },
     {
      "choice": {
       "prompt": "Porsi hari ini selesai, dan tubuhnya terasa baik-baik saja. Musik masih berjalan.",
       "options": [
        {
         "text": "Berhenti sesuai porsi dan duduk dengan bangga",
         "arah": "sehat",
         "effects": {
          "fisik": 4,
          "mental": 4,
          "pelatih": 3
         },
         "flag": "y10_berhenti_bangga",
         "response": [
          {
           "who": "narasi",
           "text": "Berhenti ketika masih merasa bisa ternyata lebih sulit daripada berhenti karena sakit. Mikayla duduk, minum, dan membiarkan musik berjalan tanpa dirinya. Rani duduk di sebelahnya seperti janji."
          },
          {
           "who": "Rani",
           "text": "Tuh kan bisa. Aku catat ya, hari ini Kayla berhenti tepat waktu. Ini prestasi."
          },
          {
           "who": "narasi",
           "text": "Prestasi yang tidak ada pialanya itu terasa hangat di dada Mikayla sepanjang sore."
          }
         ]
        },
        {
         "text": "Minta tambah sedikit saja karena terasa enak",
         "arah": "paksa",
         "effects": {
          "mental": -2,
          "stres": 3,
          "pelatih": -1
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, dikit lagi aja? Beneran enak hari ini. Setengah lagu deh."
          },
          {
           "who": "Kak Lia",
           "text": "Justru karena enak, kita berhenti di sini, supaya besok juga enak. Itu namanya menabung, Kayla, bukan pelit."
          },
          {
           "who": "narasi",
           "text": "Mikayla duduk dengan bibir maju, tetapi malamnya tubuhnya tetap nyaman, dan ia terpaksa mengakui tabungan itu bekerja."
          }
         ]
        },
        {
         "text": "Duduk tetapi terus menggerakkan kaki mengikuti musik",
         "arah": "abaikan",
         "effects": {
          "fisik": -2,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rani menatap kakinya, lalu menatap wajahnya, tanpa berkata apa-apa. Tatapan teman hitungan ternyata lebih efektif daripada teguran."
          },
          {
           "who": "Mikayla",
           "text": "...Iya, iya. Berhenti beneran. Kamu galak juga ya sekarang."
          },
          {
           "who": "Rani",
           "text": "Aku dilatih Kak Lia langsung. Jangan main-main sama aku."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore itu Mikayla pulang dengan tubuh yang tidak protes dan kepala yang tidak berisik. Satu anak tangga ternyata tetap naik, dan ditemani teman yang galak soal batas, tangga itu tidak terasa sepi."
     }
    ]
   },
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "chevyta",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Akhir pekan, Rani dan Salsa datang ke rumah Mikayla membawa bahan untuk membuat gelang persahabatan dari benang warna-warni, kegiatan yang dipilih Salsa karena, katanya, duduk, seru, dan tidak ada yang bisa nekat dengan benang."
     },
     {
      "who": "Chevyta",
      "text": "Ibu siapkan minum dan camilan di meja. Kalian kerja yang rapi, ya. Ibu mau lihat gelang siapa yang paling tidak miring."
     },
     {
      "who": "Salsa",
      "text": "Punyaku pasti miring, Bu. Tapi miring itu gaya. Yang penting warnanya berani."
     },
     {
      "who": "Rani",
      "text": "Aku bikin tiga yang sama. Biar kalau kita lagi beda tempat, gelangnya tetap bertiga. Kayla di rumah, kami di sanggar, gelangnya sama."
     },
     {
      "who": "narasi",
      "text": "Mikayla terdiam sebentar memandangi benang di tangannya. Kalimat Rani sederhana, tetapi persis menjawab ketakutan yang selama ini ia simpan: bahwa berhenti berarti tertinggal dari bertiga itu."
     },
     {
      "choice": {
       "prompt": "Benang warna-warni berserakan. Gelang bertiga sedang dibuat.",
       "options": [
        {
         "text": "Memilih warna selendang untuk gelang mereka",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mood": 4,
          "motivasi": 2
         },
         "flag": "y10_gelang_selendang",
         "response": [
          {
           "who": "Mikayla",
           "text": "Warnanya kayak selendang kita aja. Biar ke mana-mana kebawa, tapi nggak usah nari dulu buat jadi bagian dari sanggar."
          },
          {
           "who": "Rani",
           "text": "Setuju. Ini selendang versi pergelangan tangan. Resmi."
          },
          {
           "who": "narasi",
           "text": "Tiga gelang itu tidak ada yang benar-benar rapi, dan justru karena itu ketiganya sempurna."
          }
         ]
        },
        {
         "text": "Membuatkan juga satu untuk Ibu",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "kelompok": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Chevyta menerima gelang benang itu dengan keseriusan menerima penghargaan, lalu memakainya saat itu juga di pergelangan yang sama dengan jam tangannya."
          },
          {
           "who": "Chevyta",
           "text": "Ibu masuk tim juga berarti. Tugas Ibu bagian makan dan mengingatkan tidur, ya."
          },
          {
           "who": "Salsa",
           "text": "Itu tugas paling penting, Bu. Kami bertiga setuju."
          }
         ]
        },
        {
         "text": "Diam-diam membuat gelang sendiri yang paling bagus",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "kelompok": -1,
          "mood": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Gelangnya memang paling rapi, tetapi ketika Rani dan Salsa memamerkan gelang miring mereka sambil tertawa, Mikayla merasa rapinya tidak sepenting itu. Ia akhirnya menukar gelangnya dengan buatan Rani."
          },
          {
           "who": "Mikayla",
           "text": "Yang miring ini buat aku aja. Lebih ada ceritanya."
          },
          {
           "who": "narasi",
           "text": "Rani bersorak seperti menang lomba yang tidak pernah diumumkan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore itu ruang keluarga penuh benang, remah camilan, dan tawa yang tidak ada hubungannya dengan formasi. Mikayla mengerti teman bukan hanya orang yang menari di sebelahmu, melainkan juga yang datang membawa benang ketika kamu belum bisa ke mana-mana."
     }
    ]
   },
   {
    "bg": "halte",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Suatu sore mereka menunggu angkutan di halte sesudah kontrol, dan hujan gerimis membuat semua orang merapat di bawah atap kecil. Kabar dari kontrol baik, dalam arti yang sebenarnya: ada kemajuan, ada batas yang tetap, dan tidak ada keajaiban yang dijanjikan siapa pun."
     },
     {
      "who": "Mikayla",
      "text": "Bu, aku senang, tapi kok nggak sesenang yang aku bayangin ya? Aku kira aku bakal lompat-lompat. Eh, nggak boleh lompat juga sih."
     },
     {
      "who": "Chevyta",
      "text": "Kabar baik yang pelan memang rasanya begitu. Bukan kembang api, tapi lampu yang menyala terus. Ibu lebih percaya yang begitu."
     },
     {
      "who": "narasi",
      "text": "Di halte itu ada ibu lain dengan anak kecil yang mengantuk, penjual tisu, dan anak sekolah yang seragamnya basah sebelah. Mikayla menatap jalan yang berkilau dan merasa hidupnya kembali menjadi hidup biasa yang bergerak, bukan ruang tunggu."
     },
     {
      "who": "Mikayla",
      "text": "Nanti kalau aku udah boleh penuh lagi, Ibu jangan berhenti ngingetin aku ya. Aku takut aku lupa rasanya hari-hari ini, terus nekat lagi."
     },
     {
      "who": "Chevyta",
      "text": "Ibu ingatkan. Dan kamu juga sudah punya pengingat sendiri sekarang: teman-temanmu, kartu hitunganmu, gelang benangmu. Kamu tidak sendirian menjaganya."
     },
     {
      "choice": {
       "prompt": "Angkutan belum datang. Gerimis belum reda. Perut mulai berbunyi.",
       "options": [
        {
         "text": "Membeli jajan hangat untuk berdua sambil menunggu",
         "arah": "sehat",
         "effects": {
          "ibu": 3,
          "kenyang": 4,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Jajan hangat di halte gerimis itu rasanya dua kali lebih enak. Mereka makan pelan-pelan sambil menatap jalan, tidak buru-buru ke mana pun."
          },
          {
           "who": "Mikayla",
           "text": "Ini enak, Bu. Hari kontrol yang baik ternyata rasanya kayak gini. Biasa, tapi enak."
          },
          {
           "who": "Chevyta",
           "text": "Simpan rasa itu. Itu rasa sembuh yang sebenarnya."
          }
         ]
        },
        {
         "text": "Mengeluh soal hujan dan angkutan yang lama",
         "arah": "abaikan",
         "effects": {
          "mood": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Keluhannya sah, hujan memang basah dan angkutan memang lama. Ibu membiarkannya mengeluh sampai habis, lalu menawarkan payung dan cerita soal halte yang sama bertahun-tahun lalu."
          },
          {
           "who": "Chevyta",
           "text": "Dulu Ibu juga sering kehujanan di sini. Halte ini saksi banyak orang capek yang akhirnya sampai rumah juga."
          },
          {
           "who": "narasi",
           "text": "Angkutan datang tepat ketika cerita itu selesai, seperti sudah janjian."
          }
         ]
        },
        {
         "text": "Menulis kabar kontrol di buku catatan kecilnya",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fokus": 3,
          "motivasi": 2
         },
         "flag": "y10_catatan_kontrol",
         "response": [
          {
           "who": "narasi",
           "text": "Tulisannya singkat: ada kemajuan, batas tetap, lanjut pelan-pelan. Di bawahnya ia menggambar tangga kecil dengan satu anak tangga diwarnai."
          },
          {
           "who": "Mikayla",
           "text": "Satu lagi, Bu. Tangganya naik satu lagi."
          },
          {
           "who": "Chevyta",
           "text": "Iya. Dan kamu yang menaikinya, bukan diseret siapa pun."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Angkutan membawa mereka pulang melewati jalan yang basah dan lampu-lampu yang menyala satu-satu. Mikayla bersandar di bahu ibunya, gelang benang di pergelangannya, dan untuk pertama kalinya sejak cedera, kata nanti terdengar seperti tempat yang nyata."
     }
    ]
   },
   {
    "bg": "dapur",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Malam itu mereka menyiapkan bekal untuk besok, kebiasaan baru yang lahir dari hari-hari pemulihan dan ternyata terlalu baik untuk ditinggalkan. Mikayla menata kotak makan, Ibu memastikan ada nasi, lauk, sayur, buah, dan air yang cukup."
     },
     {
      "who": "Mikayla",
      "text": "Dulu aku sering skip makan sebelum latihan, Bu. Rasanya waktu itu kayak buang waktu. Sekarang aku ngerti itu namanya ngerugiin diri sendiri."
     },
     {
      "who": "Chevyta",
      "text": "Dulu Ibu juga kurang tegas soal itu. Kita berdua belajar, Kayla. Bedanya sekarang kita punya sistem: bekal disiapkan malam, botol diisi pagi, dan tidak ada latihan dengan perut kosong. Titik."
     },
     {
      "who": "narasi",
      "text": "Mikayla menulis sistem itu di kertas kecil dan menempelnya di kulkas, di sebelah jadwal lama yang sudah penuh coretan. Dua kertas itu berdampingan seperti sebelum dan sesudah."
     },
     {
      "who": "Mikayla",
      "text": "Rani sama Salsa juga mau ikut sistem bekal ini. Kata Salsa, tim gelang benang harus makan yang bener semua."
     },
     {
      "who": "Chevyta",
      "text": "Bagus. Bilang ke mereka, Ibu bangga. Menjaga badan itu menular kalau dilakukan bareng-bareng."
     },
     {
      "choice": {
       "prompt": "Bekal hampir siap. Masih ada tempat untuk satu hal kecil.",
       "options": [
        {
         "text": "Menambahkan buah untuk dibagi dengan teman",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "kenyang": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Buah tambahan itu dimasukkan dengan niat yang jelas: besok ada yang dibagi. Mikayla sadar ia mulai menikmati menjadi orang yang membawa lebih untuk teman, bukan hanya menerima."
          },
          {
           "who": "Mikayla",
           "text": "Besok aku yang bagi-bagi. Gantian. Aku juga bisa jadi yang jagain orang."
          },
          {
           "who": "Chevyta",
           "text": "Memang bisa. Dari dulu bisa, cuma sekarang kamu tahu caranya yang sehat."
          }
         ]
        },
        {
         "text": "Menutup kotak bekal dan berterima kasih ke Ibu",
         "arah": "sehat",
         "effects": {
          "ibu": 5,
          "mental": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Makasih ya, Bu. Buat semua hari-hari ini. Aku tahu Ibu capek juga, tapi Ibu nggak pernah pergi."
          },
          {
           "who": "Chevyta",
           "text": "Ibu memang tidak akan pergi, Kayla. Tapi terima kasih sudah bilang. Ibu simpan kata-kata itu baik-baik."
          },
          {
           "who": "narasi",
           "text": "Dapur malam itu hangat oleh hal yang bukan kompor. Bekal besok siap, dan dua orang di dapur itu sama-sama tahu mereka sudah melewati sesuatu bersama."
          }
         ]
        },
        {
         "text": "Menguap dan menyerahkan sisanya ke Ibu",
         "arah": "abaikan",
         "effects": {
          "tidur": 3,
          "ibu": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ibu menyelesaikan bekal itu sendiri sambil tersenyum kecil. Anak kelas lima tetap anak kelas lima, bahkan yang sedang belajar banyak hal besar."
          },
          {
           "who": "Chevyta",
           "text": "Tidur sana. Besok kamu yang cuci kotaknya, perjanjian kita begitu."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk sambil menguap. Perjanjian kecil itu pun bagian dari sistem."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Kulkas berdengung pelan, dua kertas menempel di pintunya, dan rumah bersiap tidur. Pemulihan ternyata bukan hanya soal tubuh yang membaik, melainkan rumah yang belajar cara baru menjaga orang-orang di dalamnya."
     }
    ]
   },
   {
    "bg": "sanggar-sore",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Beberapa waktu kemudian, di sore latihan yang biasa saja, Mikayla menyadari sesuatu: ia tidak lagi menghitung berapa bagian yang ia lewatkan. Ia menghitung yang ia ikuti, kartu yang dipakai anak lain, dan tawa di sela-sela hitungan."
     },
     {
      "who": "narasi",
      "text": "Kartu hitungannya kini ditempel berderet di dinding dekat cermin, dan anak-anak yang lebih kecil membacanya sebelum latihan seperti membaca peta. Rani dengan bangga memberi tahu semua orang siapa pembuatnya.",
      "jika": "y10_kartu_bertiga"
     },
     {
      "who": "narasi",
      "text": "Ia juga sudah beberapa kali berhenti tepat waktu tanpa perlu ditatap Rani. Batas itu pelan-pelan pindah dari kertas arahan ke dalam kepalanya sendiri.",
      "jika": "y10_berhenti_bangga"
     },
     {
      "who": "Rani",
      "text": "Kayla, nanti kalau porsimu naik lagi, aku tetap jadi teman hitungan ya? Aku udah terlanjur galak, sayang kalau pensiun."
     },
     {
      "who": "Salsa",
      "text": "Aku bagian bekal dan botol minum. Tapi sekarang aku nanya dulu. Aku juga belajar, jangan salah."
     },
     {
      "who": "Mikayla",
      "text": "Kalian tuh tim pemulihan resmi ya. Aku beruntung banget, tahu nggak. Serius ini, bukan basa-basi."
     },
     {
      "choice": {
       "prompt": "Latihan selesai. Sore masih terang, dan bertiga mereka belum ingin pulang.",
       "options": [
        {
         "text": "Duduk di teras sanggar dan bercerita sampai dijemput",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mood": 4,
          "mental": 3
         },
         "flag": "y10_teras_sanggar",
         "response": [
          {
           "who": "narasi",
           "text": "Mereka bercerita soal sekolah, poster miring, kucing kantin, dan gelang benang yang warnanya mulai pudar tetapi tidak ada yang mau melepasnya. Sore itu tidak menghasilkan apa-apa selain bertiga yang lebih erat."
          },
          {
           "who": "Salsa",
           "text": "Nanti kalau kita udah besar, gelang ini pasti udah hancur. Tapi ceritanya jangan."
          },
          {
           "who": "Mikayla",
           "text": "Nggak akan. Aku yang ingat. Aku kan pencatat paling galak."
          }
         ]
        },
        {
         "text": "Pulang lebih dulu untuk istirahat sesuai jadwal",
         "arah": "sehat",
         "effects": {
          "fisik": 3,
          "tidur": 3,
          "mental": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Teman-temannya tidak menahannya dengan rasa bersalah, dan itu hadiah tersendiri. Mikayla pulang, mandi, makan, dan tidur dengan tubuh yang dijaga tepat waktu."
          },
          {
           "who": "Rani",
           "text": "Besok cerita lagi. Istirahat itu juga bagian tim, kami ngerti."
          },
          {
           "who": "narasi",
           "text": "Dimengerti ternyata rasanya lebih hangat daripada ditahan-tahan."
          }
         ]
        },
        {
         "text": "Mengajak mereka merencanakan hari libur berikutnya",
         "arah": "sehat",
         "effects": {
          "motivasi": 3,
          "kelompok": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rencana itu sederhana: taman lagi, atau perpustakaan, atau masak di rumah Salsa. Yang penting bukan tempatnya, melainkan ada hari baik berikutnya yang bisa ditunggu bertiga."
          },
          {
           "who": "Mikayla",
           "text": "Pokoknya nggak ada latihan selundupan. Aturan Salsa tetap berlaku selamanya."
          },
          {
           "who": "Salsa",
           "text": "Selamanya. Yang melanggar cuci kotak makan. Itu hukum."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Langit sore di atas sanggar berwarna lembut, dan Mikayla berjalan pulang di antara dua temannya dengan tempo yang tidak perlu diumumkan siapa pun. Ia belum pulih sepenuhnya, tetapi ia tidak lagi berjalan sendirian, dan tempo yang disesuaikan bersama ternyata bisa membawa orang sangat jauh."
     }
    ]
   }
  ]
 },
 {
  "id": "y11",
  "insertAfterKey": "x08",
  "fase": "Kelas 5 SD",
  "title": "Naik Kelas, Naik Pelan-Pelan",
  "subtitle": "Akhir kelas 5 menuju kelas 6 — kembali bertahap, tanpa mencuri start dari diri sendiri",
  "scenes": [
   {
    "bg": "sanggar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "tekad"
     },
     {
      "id": "pelatih",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Menjelang akhir kelas lima, kata bertahap sudah tidak terdengar seperti hukuman di telinga Mikayla. Kata itu kini terdengar seperti tangga yang benar-benar ia naiki, anak tangga demi anak tangga, sampai suatu sore Kak Lia memanggilnya dan ibunya duduk bersama."
     },
     {
      "who": "Kak Lia",
      "text": "Kita lihat catatannya ya. Kontrol baik, porsi naik pelan-pelan dan badanmu menjawab dengan baik, sekolah jalan, tidurmu rapi. Kayla, kamu sudah jauh dari hari musik berhenti itu."
     },
     {
      "who": "Mikayla",
      "text": "Terus, Kak? Aku boleh apa sekarang? Bilang yang boleh dulu, yang belum belakangan aja."
     },
     {
      "who": "Kak Lia",
      "text": "Yang boleh: porsimu naik lagi, mendekati latihan biasa, dengan pemanasan yang tidak pernah diskip dan hari istirahat yang tetap hari istirahat. Yang belum: menganggap dirimu sudah tidak perlu dijaga. Itu belum, dan sebenarnya tidak akan pernah."
     },
     {
      "who": "Chevyta",
      "text": "Ibu setuju dengan yang terakhir. Penari yang sehat pun dijaga, Kayla. Bedanya sekarang kamu tahu alasannya dari pengalaman sendiri."
     },
     {
      "choice": {
       "prompt": "Kabar baik itu datang dengan syarat yang jelas. Mikayla menatap catatan di meja.",
       "options": [
        {
         "text": "Menerima syaratnya dan menuliskannya sendiri",
         "arah": "sehat",
         "effects": {
          "pelatih": 4,
          "mental": 4,
          "fisik": 3
         },
         "flag": "y11_syarat_sendiri",
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla menulis syarat itu dengan tulisannya sendiri di buku catatan: pemanasan selalu, istirahat tetap istirahat, bilang kalau ada tanda. Tulisan sendiri ternyata lebih sulit dilanggar daripada tulisan orang lain."
          },
          {
           "who": "Mikayla",
           "text": "Ini perjanjianku sama badanku. Kak Lia sama Ibu saksinya."
          },
          {
           "who": "Kak Lia",
           "text": "Saksi yang galak, ya. Dua-duanya."
          }
         ]
        },
        {
         "text": "Bertanya kapan boleh seperti dulu lagi sepenuhnya",
         "arah": "paksa",
         "effects": {
          "mental": -2,
          "stres": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Tapi kapan aku boleh kayak dulu? Yang latihan terus tanpa mikir apa-apa itu?"
          },
          {
           "who": "Kak Lia",
           "text": "Yang kayak dulu itu yang membuatmu cedera, Kayla. Kita tidak kembali ke sana. Kita pergi ke cara yang lebih baik, yang bisa kamu pakai bertahun-tahun."
          },
          {
           "who": "narasi",
           "text": "Jawaban itu awalnya mengecewakan, lalu pelan-pelan terasa masuk akal. Dulu ternyata bukan tempat yang harus ia tuju lagi."
          }
         ]
        },
        {
         "text": "Diam karena takut kabar baik ini bisa dicabut",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "stres": 2,
          "ibu": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla mengangguk-angguk saja, takut kalau ia terlalu senang, kabar itu berubah. Ibu menggenggam tangannya di bawah meja."
          },
          {
           "who": "Chevyta",
           "text": "Boleh senang, Kayla. Senang tidak membuat badanmu mundur. Yang membuat mundur itu nekat, dan kamu sudah belajar bedanya."
          },
          {
           "who": "narasi",
           "text": "Senyumnya akhirnya keluar juga, lebar dan lega, seperti anak yang diizinkan merayakan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore itu ia mengikuti latihan dengan porsi barunya, dan ketika waktunya berhenti, ia berhenti tanpa ditatap siapa pun. Di cermin, ia melihat anak yang sama seperti dulu dan sekaligus berbeda: penari yang tahu harga dari setiap gerakan, dan tetap memilih menari."
     }
    ]
   },
   {
    "bg": "sekolah-sd",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "guru",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "rani",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Akhir tahun ajaran di sekolah punya keramaiannya sendiri: rapor, kelas yang dibersihkan, buku yang dikembalikan, dan janji-janji liburan yang sebagian besar tidak akan ditepati siapa pun. Mikayla naik ke kelas enam, dan kata kelas enam terdengar besar di mulut semua orang."
     },
     {
      "who": "Guru",
      "text": "Selamat ya, kalian naik kelas enam. Tahun depan ada ujian dan kelulusan, tapi ingat, kelas enam itu dijalani hari demi hari, bukan ditakuti sekaligus dari sekarang."
     },
     {
      "who": "Rani",
      "text": "Kayla, kita kelas enam. Kita jadi yang paling besar di sekolah. Aku harus latihan wajah kakak kelas yang bijak."
     },
     {
      "who": "Mikayla",
      "text": "Wajahmu nggak bisa bijak, Rani. Alismu pengkhianat, ingat? Tapi iya, kita kelas enam. Aku deg-degan, tapi deg-degan yang enak."
     },
     {
      "who": "narasi",
      "text": "Ia memandangi halaman sekolah yang selama ini jadi latar hari-harinya. Tahun depan halaman ini akan ia tinggalkan. Pikiran itu membuat liburan terasa berharga, bukan sekadar jeda."
     },
     {
      "choice": {
       "prompt": "Hari terakhir kelas lima. Teman-teman sibuk bertukar janji liburan.",
       "options": [
        {
         "text": "Membantu membersihkan kelas sampai selesai",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "mental": 3,
          "mood": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla kebagian mengelap rak dan menata buku, pekerjaan ringan yang ia kerjakan tuntas. Kelas yang bersih di hari terakhir terasa seperti terima kasih yang tidak perlu diucapkan."
          },
          {
           "who": "Guru",
           "text": "Terima kasih ya. Kelas ini beruntung punya kalian tahun ini."
          },
          {
           "who": "narasi",
           "text": "Ia pulang dengan tangan berbau sabun dan hati yang ringan. Kelas lima selesai dengan rapi, meski tahunnya tidak selalu rapi."
          }
         ]
        },
        {
         "text": "Menulis surat kecil untuk dirinya di kelas enam",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fokus": 3,
          "motivasi": 3
         },
         "flag": "y11_surat_kelas6",
         "response": [
          {
           "who": "narasi",
           "text": "Di kertas yang dilipat empat, ia menulis: jaga badanmu, makan yang benar, bilang kalau capek, dan ingat kamu pernah berhenti lalu kembali. Surat itu ia selipkan di buku catatan sanggarnya."
          },
          {
           "who": "Mikayla",
           "text": "Nanti kalau aku nekat lagi, aku baca ini. Aku yang nulis, jadi aku nggak bisa bilang itu nasihat orang lain."
          },
          {
           "who": "narasi",
           "text": "Surat kecil itu kelak akan dibacanya lebih dari sekali, dan setiap kali bunyinya sedikit berbeda."
          }
         ]
        },
        {
         "text": "Langsung memikirkan ujian kelas enam sampai cemas",
         "arah": "abaikan",
         "effects": {
          "stres": 4,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Liburan belum mulai, kepalanya sudah penuh ujian yang masih jauh. Rani menyenggol lengannya dan menunjuk kantin yang hari itu buka terakhir sebelum libur."
          },
          {
           "who": "Rani",
           "text": "Kayla. Ujian itu tahun depan. Roti kantin itu hari ini. Prioritas, tolong."
          },
          {
           "who": "narasi",
           "text": "Mikayla tertawa dan mengikuti Rani. Cemasnya tidak hilang, tetapi antre di belakang roti."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di gerbang sekolah, Chevyta menunggu seperti biasa. Mikayla berlari kecil menghampirinya, lalu ingat dan memperlambat langkahnya sendiri tanpa diingatkan. Ibu melihat itu dan tersenyum seperti melihat nilai terbaik di rapor mana pun."
     }
    ]
   },
   {
    "bg": "pasar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "chevyta",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "penjual",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Liburan dimulai dengan perjalanan ke pasar untuk membeli perlengkapan kelas enam dan bahan dapur. Pasar pagi itu ramai oleh suara tawar-menawar, bau daun bawang, dan warna-warna yang membuat buku gambar Mikayla terasa kurang berani."
     },
     {
      "who": "Chevyta",
      "text": "Kita pakai daftar, ya. Yang di daftar dibeli, yang tidak di daftar dipikir dua kali. Itu berlaku buat Ibu juga, bukan cuma kamu."
     },
     {
      "who": "Mikayla",
      "text": "Berarti kalau Ibu lihat panci lucu, Ibu juga mikir dua kali. Aku saksi ya, Bu. Saksi yang galak, kata Kak Lia."
     },
     {
      "who": "Penjual",
      "text": "Eh, anaknya sudah besar saja. Kelas berapa sekarang? Dulu segini, sekarang sudah bisa bawa belanjaan sendiri."
     },
     {
      "who": "narasi",
      "text": "Mikayla membawa kantong yang ringan dengan bangga yang tidak ia sembunyikan. Dulu membawa belanjaan adalah hal biasa; sesudah berbulan-bulan dijaga, bisa membantu lagi terasa seperti naik satu anak tangga lagi."
     },
     {
      "minigame": "pasar-belanja",
      "title": "Belanja Pakai Daftar",
      "difficulty": 1
     },
     {
      "choice": {
       "prompt": "Di kios alat tulis, ada buku catatan bergambar selendang yang tidak ada di daftar.",
       "options": [
        {
         "text": "Memikirkannya dua kali, lalu memutuskan dengan jujur",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "ibu": 3,
          "fokus": 2
         },
         "flag": "y11_buku_selendang",
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, ini nggak di daftar. Tapi buku catatanku yang lama hampir habis, dan ini buat catatan sanggar kelas enam. Itu alasan beneran, bukan alasan cari-carian kan?"
          },
          {
           "who": "Chevyta",
           "text": "Itu alasan beneran. Boleh. Lihat, mikir dua kali itu bukan berarti selalu tidak. Berarti keputusannya sadar."
          },
          {
           "who": "narasi",
           "text": "Buku itu masuk kantong dengan kehormatan penuh. Mikayla merasa lebih dewasa daripada sekadar naik kelas."
          }
         ]
        },
        {
         "text": "Merayu Ibu sampai dibelikan tanpa pikir",
         "arah": "abaikan",
         "effects": {
          "ibu": -1,
          "mood": 2,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rayuannya berhasil, seperti seringnya, tetapi di jalan pulang buku itu terasa biasa saja. Yang didapat tanpa dipikir ternyata cepat kehilangan kilaunya."
          },
          {
           "who": "Chevyta",
           "text": "Lain kali kita pikir dua kali beneran ya. Ibu juga lemah kalau kamu sudah pasang wajah itu."
          },
          {
           "who": "narasi",
           "text": "Mereka tertawa, dua orang yang sama-sama tahu daftar belanja pun butuh latihan."
          }
         ]
        },
        {
         "text": "Melewatkannya dan menabung uangnya",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "motivasi": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia menatap buku itu sekali lagi, lalu berjalan terus. Celengannya di rumah akan bertambah, dan buku catatan lamanya masih punya beberapa halaman yang bisa dihemat."
          },
          {
           "who": "Mikayla",
           "text": "Aku bisa nahan diri ternyata. Di pasar juga bisa, bukan cuma di sanggar."
          },
          {
           "who": "Chevyta",
           "text": "Itu kemampuan yang sama, Kayla. Kamu cuma memakainya di tempat baru."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka pulang dengan belanjaan sesuai daftar, hampir semuanya, dan jajan pasar yang memang sudah direncanakan sejak awal. Liburan kelas enam dimulai bukan dengan ledakan, melainkan dengan pagi yang beres."
     }
    ]
   },
   {
    "bg": "sanggar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "tekad"
     },
     {
      "id": "pelatih",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Latihan liburan di sanggar berjalan dengan tempo yang berbeda: tidak ada PR yang menunggu, tetapi Kak Lia justru memperketat satu hal. Pemanasan. Katanya, liburan adalah waktu terbaik membangun kebiasaan, karena tidak ada alasan buru-buru."
     },
     {
      "who": "Kak Lia",
      "text": "Mulai sekarang pemanasan kita pimpin bergantian. Yang memimpin harus tahu urutannya dan alasannya. Kayla, kamu duluan minggu ini. Kamu yang paling tahu kenapa bagian ini tidak boleh diskip."
     },
     {
      "who": "Mikayla",
      "text": "Aku, Kak? Aku kan yang dulu paling sering pengin skip pemanasan."
     },
     {
      "who": "Kak Lia",
      "text": "Justru itu. Orang yang pernah membayar harganya biasanya paling bisa menjelaskan nilainya. Pelan-pelan saja, Kakak di sebelahmu."
     },
     {
      "who": "Salsa",
      "text": "Aku jadi peserta yang baik. Nggak akan aku ganggu. Paling aku betulin kalau hitunganmu kecepetan."
     },
     {
      "minigame": "pemanasan",
      "title": "Memimpin Pemanasan Pertama",
      "difficulty": 1
     },
     {
      "choice": {
       "prompt": "Anak yang lebih kecil bertanya kenapa pemanasan lama sekali.",
       "options": [
        {
         "text": "Menjelaskan dengan cerita jujur tanpa menakut-nakuti",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mental": 4,
          "pelatih": 3
         },
         "flag": "y11_jelas_pemanasan",
         "response": [
          {
           "who": "Mikayla",
           "text": "Dulu aku juga mikir gitu. Terus badanku cedera karena aku latihan kebanyakan dan kurang jaga diri. Pemanasan itu kayak bilang permisi ke badan sebelum minta dia kerja keras."
          },
          {
           "who": "narasi",
           "text": "Anak itu mengangguk serius, lalu mengikuti pemanasan dengan kesungguhan yang membuat Kak Lia tersenyum di belakang."
          },
          {
           "who": "Kak Lia",
           "text": "Penjelasan yang bagus, Kayla. Jujur, tidak menakut-nakuti. Itu cara pelatih bicara."
          }
         ]
        },
        {
         "text": "Bilang pokoknya aturan Kak Lia",
         "arah": "abaikan",
         "effects": {
          "kelompok": -1,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Anak itu menurut, tetapi dengan wajah orang yang tidak mengerti. Mikayla merasa jawabannya kurang, dan rasa kurang itu mengikutinya sampai latihan selesai."
          },
          {
           "who": "Mikayla",
           "text": "Kak, tadi aku jawabnya asal. Besok kalau ditanya lagi, aku jawab beneran ya."
          },
          {
           "who": "Kak Lia",
           "text": "Bagus kamu sadar sendiri. Mengajar itu juga bertahap, sama seperti pulih."
          }
         ]
        },
        {
         "text": "Mempercepat pemanasan supaya tidak ada yang bosan",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "pelatih": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kak Lia menghentikan mereka dengan tenang dan mengulang dari bagian yang diskip. Tidak ada yang dimarahi, tetapi pesannya jelas untuk semua yang menonton."
          },
          {
           "who": "Kak Lia",
           "text": "Pemanasan yang diburu-buru bukan pemanasan, Kayla. Kamu tahu itu lebih baik dari siapa pun di sini."
          },
          {
           "who": "Mikayla",
           "text": "...Iya, Kak. Maaf. Kita ulang yang bener."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore itu Mikayla pulang dengan perasaan baru yang belum punya nama. Bukan bangga karena menari paling bagus, melainkan karena anak lain mendengarkannya dan tubuh anak itu jadi lebih aman karenanya. Perasaan itu akan ia kenali lagi bertahun-tahun kemudian."
     }
    ]
   },
   {
    "bg": "rumah",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Di rumah, mereka menyusun jadwal kelas enam di atas kertas baru, di sebelah jadwal pemulihan lama yang sudah pudar. Ada sekolah, latihan, belajar, istirahat, dan kotak-kotak kosong yang kini Mikayla pertahankan dengan galak."
     },
     {
      "who": "Mikayla",
      "text": "Yang ini jangan diisi, Bu. Ini sore kosongku. Kalau semua kotak penuh, aku yang penuh duluan."
     },
     {
      "who": "Chevyta",
      "text": "Ibu tidak akan mengisinya. Dulu Ibu yang harus mengingatkanmu soal kosong, sekarang kamu yang menjaganya. Ibu catat hari ini sebagai hari bersejarah."
     },
     {
      "who": "narasi",
      "text": "Jadwal itu tidak sempurna dan mereka tahu akan berubah-ubah. Ujian akan mendekat, panggung akan datang, hujan akan mengacaukan jemputan. Tetapi kerangkanya ada, dan kerangka itu dibuat berdua, bukan dijatuhkan dari atas."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kelas enam itu serem nggak sih sebenernya? Semua orang ngomongnya kayak kelas enam itu monster."
     },
     {
      "who": "Chevyta",
      "text": "Kelas enam itu tahun yang padat, bukan monster. Kita jalani seperti pemulihanmu: satu anak tangga, jujur kalau capek, dan tidak mencuri start dari diri sendiri."
     },
     {
      "choice": {
       "prompt": "Jadwal kelas enam hampir jadi. Tinggal soal jam tidur yang belum disepakati.",
       "options": [
        {
         "text": "Menyetujui jam tidur yang masuk akal dan menepatinya",
         "arah": "sehat",
         "effects": {
          "tidur": 4,
          "ibu": 3,
          "fisik": 2
         },
         "flag": "y11_jam_tidur",
         "response": [
          {
           "who": "narasi",
           "text": "Jam tidur itu ditulis dengan spidol, bukan pensil, atas usul Mikayla sendiri. Ia tahu dirinya: yang bisa dihapus akan ia coba hapus suatu malam nanti."
          },
          {
           "who": "Mikayla",
           "text": "Kalau pakai spidol, aku nggak bisa pura-pura nggak lihat. Aku kenal diriku, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Mengenal diri sendiri itu separuh dari menjaga diri. Ibu bangga, Kayla."
          }
         ]
        },
        {
         "text": "Menawar jam tidur lebih malam untuk belajar",
         "arah": "paksa",
         "effects": {
          "tidur": -3,
          "stres": 3,
          "ibu": -1
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Tapi anak kelas enam belajarnya malam, Bu. Kalau aku tidur cepat, aku ketinggalan."
          },
          {
           "who": "Chevyta",
           "text": "Yang ketinggalan itu yang kurang tidur, Kayla. Otak juga badan. Dia juga bisa cedera caranya sendiri, namanya lelah."
          },
          {
           "who": "narasi",
           "text": "Mikayla kalah debat dengan terhormat. Jam tidur tetap, dan diam-diam ia lega ada yang menjaganya dari ambisinya sendiri."
          }
         ]
        },
        {
         "text": "Membiarkan Ibu yang menentukan semuanya",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "ibu": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Jadwal itu jadi juga, tetapi rasanya seperti jadwal Ibu, bukan jadwalnya. Mikayla menatapnya dan merasa kurang memiliki."
          },
          {
           "who": "Chevyta",
           "text": "Besok kita lihat lagi bareng ya. Jadwal yang baik itu yang kamu ikut buat, bukan yang kamu terima saja."
          },
          {
           "who": "narasi",
           "text": "Besoknya ia mengubah dua kotak dengan tangannya sendiri. Kecil, tetapi jadwal itu jadi miliknya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Dua kertas kini menempel berdampingan di kulkas: yang lama penuh coretan pemulihan, yang baru masih bersih menunggu kelas enam. Mikayla menatap keduanya dan merasa hidupnya punya bab-bab, dan ia baru saja membalik salah satu halamannya sendiri."
     }
    ]
   },
   {
    "bg": "taman",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Pagi liburan yang lain, Ibu mengajak jalan santai ke taman, kegiatan yang dulu akan dianggap Mikayla terlalu pelan untuk dihitung sebagai kegiatan. Sekarang ia tahu jalan pagi punya hitungannya sendiri: napas, langkah, dan obrolan yang tidak bisa terjadi kalau semua orang buru-buru."
     },
     {
      "who": "Mikayla",
      "text": "Bu, dulu aku mikir olahraga itu harus capek banget baru sah. Ternyata jalan gini juga sah ya."
     },
     {
      "who": "Chevyta",
      "text": "Sah dan penting. Badan itu bukan cuma buat dipacu, Kayla. Dia juga buat diajak jalan, diajak dengar burung, diajak hidup."
     },
     {
      "who": "narasi",
      "text": "Mereka membeli sarapan kecil di pinggir taman dan duduk menatap orang-orang yang berolahraga dengan berbagai kecepatan. Mikayla tidak lagi merasa harus menjadi yang tercepat di pemandangan itu."
     },
     {
      "who": "Mikayla",
      "text": "Nanti kalau aku udah SMP, kita masih jalan pagi gini nggak, Bu?"
     },
     {
      "who": "Chevyta",
      "text": "Kalau kamu mau, Ibu mau. Anak SMP juga butuh sarapan dan burung, menurut Ibu."
     },
     {
      "choice": {
       "prompt": "Di taman ada kelompok senam pagi dengan musik yang riang.",
       "options": [
        {
         "text": "Menonton sambil mengetuk hitungan dengan jari",
         "arah": "sehat",
         "effects": {
          "mood": 3,
          "mental": 3,
          "motivasi": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Hitungan senam itu sederhana dan gembira. Mikayla mengikutinya dengan jari di lutut, kebiasaan dari hari-hari cedera yang kini berubah jadi kesenangan, bukan penghiburan."
          },
          {
           "who": "Mikayla",
           "text": "Musik di mana-mana ya, Bu. Dulu aku kira musik cuma ada di sanggar."
          },
          {
           "who": "Chevyta",
           "text": "Musik ada di mana-mana. Sanggar cuma tempat kamu belajar mendengarkannya baik-baik."
          }
         ]
        },
        {
         "text": "Mengajak Ibu ikut bergerak ringan di pinggir",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "mood": 4,
          "stamina": 2
         },
         "flag": "y11_senam_ibu",
         "response": [
          {
           "who": "narasi",
           "text": "Chevyta tertawa menolak, lalu ikut juga akhirnya, dengan gerakan ibu-ibu yang tidak peduli dilihat orang. Mikayla bergerak ringan sesuai batasnya di sebelah ibunya, dan taman pagi itu jadi panggung paling jujur yang pernah mereka punya."
          },
          {
           "who": "Mikayla",
           "text": "Bu, gerakan Ibu... unik. Tapi semangatnya paling berani di taman ini."
          },
          {
           "who": "Chevyta",
           "text": "Ibu terima pujian yang hati-hati itu. Ayo, sarapan kedua. Ibu yang traktir."
          }
         ]
        },
        {
         "text": "Merasa iri dan minta pulang",
         "arah": "abaikan",
         "effects": {
          "mood": -2,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Iri itu datang sebentar, seperti awan kecil. Ibu tidak memarahinya, hanya mengajak duduk dan menyelesaikan sarapan dulu sebelum memutuskan apa pun."
          },
          {
           "who": "Chevyta",
           "text": "Perasaan itu tamu, Kayla. Tidak usah diusir kasar-kasar, tapi tidak usah juga dikasih kamar."
          },
          {
           "who": "narasi",
           "text": "Awan kecil itu lewat sebelum sarapan selesai. Mereka pulang dengan langkah santai."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di jalan pulang, Mikayla menggandeng tangan ibunya tanpa alasan khusus. Anak yang hampir kelas enam memang kadang masih menggandeng, dan ibu yang bijak tidak mengomentarinya, hanya menggenggam balik."
     }
    ]
   },
   {
    "bg": "ruang-ganti",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Kak Lia mengumumkan latihan terbuka kecil di akhir liburan: orang tua boleh menonton, durasinya pendek, dan setiap anak tampil sesuai porsinya. Bagi Mikayla, itu panggung pertama sejak cedera, meski panggungnya hanya ruang sanggar yang ditata ulang."
     },
     {
      "who": "Rani",
      "text": "Kayla, kamu tampil lagi. Aku deg-degan buat kamu. Deg-deganku ini resmi, sudah aku siapkan dari kemarin."
     },
     {
      "who": "Salsa",
      "text": "Kostumnya dicoba dulu hari ini. Aku bantu yang susah, kamu bilang kalau ada yang nggak nyaman. Nggak ada cerita kostum ditahan-tahan demi kelihatan bagus."
     },
     {
      "who": "Mikayla",
      "text": "Aku deg-degan juga. Tapi aku mau. Aku mau tahu rasanya tampil dengan cara yang baru, yang pakai batas."
     },
     {
      "who": "narasi",
      "text": "Ruang ganti berbau kain dan bedak tipis. Kostum itu masih pas, selendangnya masih selendang yang sama, tetapi anak yang memakainya sudah melewati berbulan-bulan yang mengubah caranya berdiri."
     },
     {
      "choice": {
       "prompt": "Kostum terpasang. Cermin menunjukkan penari yang sudah lama tidak ia lihat.",
       "options": [
        {
         "text": "Menatap cermin dan menyapa dirinya sendiri",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "motivasi": 4,
          "mood": 3
         },
         "flag": "y11_cermin_lagi",
         "response": [
          {
           "who": "Mikayla",
           "text": "Hai. Lama nggak ketemu. Kita pelan-pelan ya sekarang. Aku janji dengerin kamu."
          },
          {
           "who": "narasi",
           "text": "Rani dan Salsa pura-pura sibuk dengan peniti, memberi Mikayla momennya. Teman baik tahu kapan harus jadi penonton yang diam."
          },
          {
           "who": "Salsa",
           "text": "Udah sapa-sapaannya? Ayo, peniti terakhir. Kamu kelihatan kayak kamu lagi, Kayla."
          }
         ]
        },
        {
         "text": "Langsung mencari kekurangan di cermin",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Matanya berburu yang kurang: rambut, kain, berdiri. Kebiasaan lama itu masih ada, hanya sekarang ia mengenalinya ketika datang."
          },
          {
           "who": "Mikayla",
           "text": "...Udah. Cukup. Aku nggak mau mulai dari nyari salah. Aku mulai dari napas."
          },
          {
           "who": "narasi",
           "text": "Ia menarik napas panjang di depan cermin. Kekurangan-kekurangan kecil itu kehilangan panggungnya."
          }
         ]
        },
        {
         "text": "Meminta teman-temannya memeriksa semuanya dua kali",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "mental": 2,
          "fokus": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pemeriksaan bertiga itu teliti dan lucu, lengkap dengan daftar yang diucapkan Salsa seperti petugas. Semua aman, semua nyaman, tidak ada yang dipaksakan."
          },
          {
           "who": "Rani",
           "text": "Lolos pemeriksaan tim gelang benang. Standar kami tinggi, tapi kamu lulus."
          },
          {
           "who": "narasi",
           "text": "Mikayla tertawa, dan gugupnya berubah jadi gugup yang bisa dibawa tampil."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Kostum itu dilepas lagi dan digantung rapi untuk hari latihan terbuka. Mikayla menyentuh selendangnya sebentar sebelum keluar ruang ganti. Benda itu tidak lagi terasa seperti tuntutan, melainkan seperti teman lama yang sabar menunggu."
     }
    ]
   },
   {
    "bg": "panggung-kecil",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "tekad"
     },
     {
      "id": "rani",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Hari latihan terbuka, kursi-kursi plastik berderet di ruang sanggar, orang tua duduk dengan ponsel dan kipas, dan lampu ruangan terasa lebih terang dari biasanya. Tidak ada panggung sungguhan, hanya lantai yang sama dan keberanian yang baru."
     },
     {
      "who": "narasi",
      "text": "Ketika musik mulai, tubuh Mikayla mengingat semuanya, dan untuk sesaat ia takut ingatan itu akan menyeretnya melewati batas. Tetapi hitungan yang ia latih berbulan-bulan memegangnya seperti pagar yang ramah: di sini tempatmu, segini porsimu, dan itu cukup."
     },
     {
      "who": "Kak Lia",
      "text": "Bagus. Napas. Dengar musiknya, jangan kejar. Kalian yang memegang tempo, bukan sebaliknya."
     },
     {
      "who": "narasi",
      "text": "Ia menari bagiannya sampai selesai, bersih dan utuh, lalu mundur sesuai rencana sementara teman-temannya melanjutkan. Mundur itu bukan kekalahan. Mundur itu bagian koreografi yang ia dan Kak Lia susun dengan sadar, dan penonton tetap bertepuk tangan."
     },
     {
      "who": "Mikayla",
      "text": "Aku bisa. Aku tampil, aku berhenti tepat waktu, dan dunia nggak runtuh. Ternyata gitu rasanya."
     },
     {
      "choice": {
       "prompt": "Tepuk tangan orang tua. Ibu di baris depan dengan mata berkaca-kaca.",
       "options": [
        {
         "text": "Menikmati tepuk tangan itu tanpa meminta lebih",
         "arah": "sehat",
         "effects": {
          "mental": 5,
          "ibu": 4,
          "motivasi": 4
         },
         "flag": "y11_tampil_lagi",
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla membungkuk bersama teman-temannya, gelang benang pudar masih di pergelangannya di bawah kostum. Tepuk tangan kecil di ruang sanggar itu terasa lebih besar daripada banyak panggung yang pernah ia naiki dengan nekat."
          },
          {
           "who": "Chevyta",
           "text": "Ibu bangga bukan karena kamu tampil lagi, Kayla. Ibu bangga karena caramu tampil."
          },
          {
           "who": "narasi",
           "text": "Kalimat itu akan ia simpan lebih lama daripada foto hari itu."
          }
         ]
        },
        {
         "text": "Berpikir seharusnya ia bisa lebih lama lagi",
         "arah": "paksa",
         "effects": {
          "mental": -2,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pikiran lama itu datang juga, berbisik bahwa porsinya terlalu sedikit. Mikayla mendengarkannya, lalu menatap catatan tangga di buku yang ia bawa."
          },
          {
           "who": "Mikayla",
           "text": "Segini dulu. Tangganya nggak dilompatin. Aku yang nulis itu."
          },
          {
           "who": "narasi",
           "text": "Bisikan itu kalah oleh tulisannya sendiri. Kemenangan kecil lain di hari yang sudah penuh kemenangan kecil."
          }
         ]
        },
        {
         "text": "Mencari wajah Kak Lia untuk memastikan ia benar",
         "arah": "sehat",
         "effects": {
          "pelatih": 3,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kak Lia mengangguk sekali, anggukan pelatih yang artinya tepat. Bukan heboh, bukan berlebihan. Tepat adalah kata yang sekarang paling Mikayla sukai."
          },
          {
           "who": "Kak Lia",
           "text": "Tepat, Kayla. Itu yang kita latih berbulan-bulan ini. Kamu baru saja membuktikannya di depan orang."
          },
          {
           "who": "narasi",
           "text": "Ia mengangguk balik, penari dan pelatih yang sama-sama tahu harga kata tepat itu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Kursi-kursi plastik ditumpuk lagi, ruang sanggar kembali jadi ruang latihan, dan Mikayla membantu membereskan yang ringan-ringan. Panggung pertamanya sesudah cedera selesai tanpa drama, dan justru karena itu ia tahu ia benar-benar sudah kembali."
     }
    ]
   },
   {
    "bg": "dapur",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Malam itu di rumah ada perayaan kecil yang tidak diumumkan sebagai perayaan: makanan kesukaan Mikayla, teh hangat, dan foto latihan terbuka yang dilihat berulang-ulang di ponsel Ibu, terutama foto yang miring karena Ibu memotret sambil bertepuk tangan."
     },
     {
      "who": "Mikayla",
      "text": "Foto ini miring banget, Bu. Aku kayak mau jatuh. Padahal aku lagi bagus-bagusnya itu."
     },
     {
      "who": "Chevyta",
      "text": "Ibu fotografer yang emosional. Yang penting Ibu ada di sana, bukan fotonya lurus. Nanti kamu besar, foto miring ini yang paling kamu sayang, percaya deh."
     },
     {
      "who": "narasi",
      "text": "Mereka makan pelan-pelan, membicarakan liburan yang tersisa dan kelas enam yang menunggu. Tidak ada yang menyebut kata cedera malam itu, bukan karena dilarang, melainkan karena hari itu punya cerita yang lebih baru."
     },
     {
      "who": "Mikayla",
      "text": "Bu, makasih ya udah nggak pernah buru-buruin aku. Kalau Ibu buru-buru, mungkin aku nekat beneran."
     },
     {
      "who": "Chevyta",
      "text": "Ibu juga belajar sabar dari kamu, Kayla. Kita ini tim yang saling mengajari. Sekarang habiskan makanmu, tim juga butuh tenaga."
     },
     {
      "choice": {
       "prompt": "Piring hampir kosong. Malam masih muda, liburan masih ada.",
       "options": [
        {
         "text": "Merencanakan sisa liburan yang seimbang",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "ibu": 3,
          "motivasi": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rencananya berisi latihan sesuai jadwal, hari kosong yang dipertahankan, dan satu hari untuk tidak merencanakan apa-apa. Mikayla menulisnya dengan bangga seperti menyusun koreografi hidupnya sendiri."
          },
          {
           "who": "Mikayla",
           "text": "Ada hari buat nggak ngapa-ngapain. Itu resmi di jadwal. Nggak boleh diganggu."
          },
          {
           "who": "Chevyta",
           "text": "Ibu jaga hari itu seperti Ibu jaga jam tidurmu. Janji."
          }
         ]
        },
        {
         "text": "Menulis di buku catatan soal hari ini",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fokus": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tulisannya panjang malam itu: soal lantai sanggar, tepuk tangan, foto miring, dan rasa berhenti tepat waktu di depan orang. Buku bergambar selendang itu resmi dibuka dengan cerita terbaik."
          },
          {
           "who": "Mikayla",
           "text": "Halaman pertama buku kelas enam isinya hari ini. Awal yang bagus kan, Bu?"
          },
          {
           "who": "Chevyta",
           "text": "Awal yang jujur. Itu lebih bagus dari bagus."
          }
         ]
        },
        {
         "text": "Tidur lebih awal karena lelah yang enak",
         "arah": "sehat",
         "effects": {
          "tidur": 5,
          "fisik": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Lelah malam itu lelah yang bersih: tubuh yang dipakai secukupnya, hati yang penuh secukupnya. Mikayla tidur sebelum jamnya, tanpa disuruh."
          },
          {
           "who": "Chevyta",
           "text": "Selamat tidur, penari Ibu. Hari ini kamu kembali dengan caramu sendiri."
          },
          {
           "who": "narasi",
           "text": "Lampu kecil menyala, selendang terlipat rapi, dan kali ini kerapiannya tidak menyedihkan siapa pun."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di kulkas, dua kertas jadwal berdampingan dalam gelap dapur. Yang lama sudah selesai tugasnya, yang baru menunggu kelas enam. Di antara keduanya ada seorang anak yang belajar bahwa kembali bukan berarti mengulang, melainkan melanjutkan dengan cara yang lebih bijak."
     }
    ]
   },
   {
    "bg": "sanggar-sore",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "pelatih",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Latihan terakhir sebelum masuk kelas enam berjalan seperti sore-sore baik lainnya: kipas berputar, seseorang kehilangan peniti, dan kartu hitungan di dinding dibaca anak-anak yang lebih kecil sebelum musik mulai."
     },
     {
      "who": "narasi",
      "text": "Anak kecil yang dulu bertanya soal pemanasan kini mengingatkan temannya sendiri untuk tidak melewatkannya. Mikayla mendengarnya dari jauh dan tersenyum seperti mendengar gema yang baik.",
      "jika": "y11_jelas_pemanasan"
     },
     {
      "who": "narasi",
      "text": "Surat untuk dirinya di kelas enam masih terlipat di buku catatannya. Sebentar lagi surat itu akan sampai kepada penerimanya.",
      "jika": "y11_surat_kelas6"
     },
     {
      "who": "Kak Lia",
      "text": "Kelas enam, Kayla. Tahun yang padat. Sanggar tetap di sini, batasmu tetap kamu yang pegang, dan Kakak tetap galak soal pemanasan. Ada yang mau kamu tanyakan sebelum mulai?"
     },
     {
      "who": "Mikayla",
      "text": "Nggak ada, Kak. Aku siap. Bukan siap yang nekat ya. Siap yang pakai jadwal, pakai bekal, pakai tidur cukup."
     },
     {
      "who": "Rani",
      "text": "Dan pakai tim gelang benang. Jangan lupa bagian terpentingnya."
     },
     {
      "choice": {
       "prompt": "Musik latihan terakhir liburan akan dimulai. Mikayla di tempatnya dalam formasi.",
       "options": [
        {
         "text": "Menari dengan porsi penuh yang kini diizinkan, dengan napas tenang",
         "arah": "sehat",
         "effects": {
          "fisik": 4,
          "mental": 4,
          "motivasi": 4
         },
         "flag": "y11_siap_kelas6",
         "response": [
          {
           "who": "narasi",
           "text": "Gerakannya bersih, hitungannya tepat, dan ketika musik selesai ia masih punya tenaga untuk tertawa. Dulu ia mengira penari hebat adalah yang habis-habisan. Sekarang ia tahu penari hebat adalah yang bisa menari lagi besok."
          },
          {
           "who": "Kak Lia",
           "text": "Itu dia. Simpan rasa itu, Kayla. Kelas enam akan butuh rasa yang persis seperti itu."
          },
          {
           "who": "narasi",
           "text": "Ia menyimpannya baik-baik, di tempat yang sama dengan gelang benang dan surat kecilnya."
          }
         ]
        },
        {
         "text": "Melihat sekeliling dan mensyukuri ruangan ini",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "kelompok": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Cermin, kipas, kartu hitungan, teman-teman, pelatihnya. Ruangan yang pernah menjadi tempat musik berhenti kini menjadi tempat ia belajar memulai lagi. Mikayla tidak akan menukar pelajaran itu, meski ia tidak akan memilih jalannya."
          },
          {
           "who": "Mikayla",
           "text": "Aku balik, sanggar. Pelan-pelan, tapi balik beneran."
          },
          {
           "who": "narasi",
           "text": "Musik mulai, dan ia bergerak bersama yang lain, tepat pada hitungannya."
          }
         ]
        },
        {
         "text": "Berjanji dalam hati untuk jujur sepanjang kelas enam",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 2,
          "pelatih": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Janjinya sederhana: bilang kalau capek, berhenti kalau waktunya, makan sebelum latihan, dan tidak mencuri start dari diri sendiri. Janji yang tidak heboh, tetapi bisa dipegang."
          },
          {
           "who": "Mikayla",
           "text": "Aku janji sama badanku. Saksi-saksinya banyak, jadi aku nggak bisa kabur."
          },
          {
           "who": "narasi",
           "text": "Rani di sebelahnya mengangguk tanpa tahu persis janjinya. Tim gelang benang memang begitu cara kerjanya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka berjalan pulang di bawah langit sore akhir liburan, anak-anak yang besok jadi kelas enam. Mikayla membawa tas yang isinya diatur, tubuh yang dijaga, dan cerita pemulihan yang selesai bukan karena ia melupakannya, melainkan karena ia membawanya sebagai bekal. Tangga itu masih panjang, dan ia menaikinya satu anak tangga setiap kali, dengan senang hati."
     }
    ]
   }
  ]
 },
 {
  "id": "y12",
  "insertAfterKey": "x09",
  "fase": "Kelas 6 SD",
  "title": "Berlatih untuk Lampu yang Belum Dikenal",
  "subtitle": "Kelas 6 SD — standar naik, persiapan panggung besar, dan gugup yang dilatih seperti gerakan",
  "scenes": [
   {
    "bg": "sanggar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "pelatih",
      "pos": "tengah",
      "expr": "tekad"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Suatu sore Kak Lia mengumpulkan Kelompok Dua sebelum musik dimulai, dan semua anak langsung tahu ada sesuatu. Pelatih yang duduk melingkar sebelum latihan biasanya membawa kabar, dan kabar di sanggar bisa berarti apa saja dari jadwal baru sampai panggung yang lebih besar."
     },
     {
      "who": "Kak Lia",
      "text": "Dengar ya. Musim tampil di depan kita ini padat, dan sanggar kita sering diminta untuk acara-acara resmi. Kakak belum akan menjanjikan panggung mana pun ke siapa pun. Yang Kakak mau: mulai sekarang kita berlatih dengan standar panggung besar, supaya kalau kesempatan datang, kita tidak kaget."
     },
     {
      "who": "Salsa",
      "text": "Standar panggung besar itu maksudnya apa, Kak? Latihannya ditambah?"
     },
     {
      "who": "Kak Lia",
      "text": "Bukan ditambah jamnya. Dinaikkan ketelitiannya. Masuk dan keluar yang rapi, kostum yang siap tanpa panik, menunggu dengan tenang, dan menari sama bagusnya mau penontonnya sepuluh atau seribu. Badan tetap dijaga. Yang naik itu standar, bukan beban."
     },
     {
      "who": "narasi",
      "text": "Mikayla mendengarkan dengan jantung yang berdetak sedikit lebih cepat. Panggung besar. Kata-kata itu dulu akan membuatnya nekat. Sekarang kata-kata itu membuatnya ingin membuka buku catatannya."
     },
     {
      "choice": {
       "prompt": "Standar naik, tanpa janji panggung mana pun. Kelompok Dua saling pandang.",
       "options": [
        {
         "text": "Bertanya apa yang harus ia perbaiki lebih dulu",
         "arah": "sehat",
         "effects": {
          "pelatih": 4,
          "fokus": 4,
          "mental": 3
         },
         "flag": "y12_tanya_dulu",
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, buat aku sendiri, yang paling harus dibenerin apa dulu? Satu aja, biar aku fokus."
          },
          {
           "who": "Kak Lia",
           "text": "Peralihanmu sudah bagus. Yang kita latih sekarang: wajah dan napasmu waktu gugup. Kamu menari dengan badan yang siap, tapi kepalamu kadang lari duluan. Kita latih kepalanya ikut tempo."
          },
          {
           "who": "narasi",
           "text": "Mikayla menulis itu di bukunya: kepala ikut tempo. Tugas yang aneh, tetapi ia mengerti persis maksudnya."
          }
         ]
        },
        {
         "text": "Langsung membayangkan panggung paling besar",
         "arah": "abaikan",
         "effects": {
          "stres": 3,
          "motivasi": 3,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Bayangannya melompat jauh: lampu, penonton, acara resmi yang belum tentu ada. Ketika latihan dimulai, ia justru tertinggal satu hitungan karena kepalanya masih di panggung khayalan."
          },
          {
           "who": "Kak Lia",
           "text": "Kayla, kembali ke ruangan ini dulu. Panggung besar dibangun dari sore-sore kecil yang benar."
          },
          {
           "who": "narasi",
           "text": "Ia kembali ke ruangan itu dengan pipi hangat. Sore kecil yang benar. Ia bisa mengerjakan yang itu."
          }
         ]
        },
        {
         "text": "Takut tubuhnya tidak akan kuat untuk standar baru",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "pelatih": 3,
          "stres": -2
         },
         "flag": "y12_takut_standar",
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, kalau standarnya naik, badanku gimana? Aku baru aja bener. Aku nggak mau ngulang yang dulu."
          },
          {
           "who": "Kak Lia",
           "text": "Justru karena itu standarnya ketelitian, bukan jam tambahan. Batasmu tetap batasmu, Kayla. Penari panggung besar itu yang paling disiplin menjaga diri, bukan yang paling nekat."
          },
          {
           "who": "narasi",
           "text": "Ketakutan yang diucapkan itu berubah jadi rencana. Mikayla mengangguk, dan sore itu ia berlatih dengan tenang."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Latihan sore itu terasa berbeda meski gerakannya sama. Setiap anak berdiri sedikit lebih tegak, menunggu sedikit lebih sabar. Standar ternyata menular, seperti bekal sehat dan gelang benang."
     }
    ]
   },
   {
    "bg": "sanggar-sore",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "tekad"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "pelatih",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Yang pertama dilatih ternyata bukan tarian, melainkan masuk dan keluar. Berjalan ke posisi, berhenti, tersenyum ke penonton yang belum ada, menunggu musik yang sengaja dilamakan Kak Lia sampai anak-anak gelisah."
     },
     {
      "who": "Rani",
      "text": "Kak, musiknya kapan? Aku udah senyum dari tadi, pipiku capek. Ini latihan nari atau latihan jadi patung?"
     },
     {
      "who": "Kak Lia",
      "text": "Di acara resmi, kalian bisa menunggu lebih lama dari ini, di depan orang banyak, dengan lampu di wajah. Yang panik akan kelihatan. Yang berlatih menunggu akan kelihatan tenang. Ayo, napas, bahu turun."
     },
     {
      "who": "Mikayla",
      "text": "Ternyata diam di panggung itu juga gerakan ya, Kak. Gerakan yang paling susah malah."
     },
     {
      "who": "Kak Lia",
      "text": "Betul. Dan kamu, Kayla, sudah latihan diam berbulan-bulan. Pakai itu. Hari-hari pemulihanmu itu bekal, bukan lubang."
     },
     {
      "who": "narasi",
      "text": "Mikayla berdiri di posisinya, bernapas pelan, dan menemukan bahwa Kak Lia benar. Diam yang dulu ia benci kini menjadi kemampuannya yang paling bisa diandalkan di ruangan itu."
     },
     {
      "choice": {
       "prompt": "Musik sengaja belum dimulai. Semua anak menunggu di posisinya.",
       "options": [
        {
         "text": "Bernapas pelan dan menjadi contoh ketenangan",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "kelompok": 3,
          "fokus": 3
         },
         "flag": "y12_diam_tenang",
         "response": [
          {
           "who": "narasi",
           "text": "Rani di sebelahnya melirik, lalu ikut menurunkan bahu dan bernapas. Ketenangan menular lebih cepat daripada panik kalau ada yang memulai."
          },
          {
           "who": "Kak Lia",
           "text": "Lihat itu. Itu yang Kakak maksud. Kayla, kamu baru saja memimpin tanpa bergerak."
          },
          {
           "who": "narasi",
           "text": "Memimpin tanpa bergerak. Mikayla menyimpan kalimat itu di tempat yang sama dengan kalimat-kalimat penting lainnya."
          }
         ]
        },
        {
         "text": "Gelisah dan membetulkan kostum terus-menerus",
         "arah": "abaikan",
         "effects": {
          "stres": 3,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tangannya tidak bisa diam: selendang, rambut, kain. Kak Lia menghentikan latihan dan mengulang dari awal, untuk semua orang, tanpa menyebut nama siapa pun."
          },
          {
           "who": "Kak Lia",
           "text": "Tangan yang gelisah itu wajar. Tugas kita melatihnya punya tempat. Ulangi, pelan-pelan. Tidak ada yang dihukum karena belajar."
          },
          {
           "who": "narasi",
           "text": "Pengulangan kedua lebih baik. Pengulangan ketiga, tangan Mikayla akhirnya tahu tempatnya."
          }
         ]
        },
        {
         "text": "Menghitung napas seperti menghitung ketukan",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Empat hitungan masuk, empat hitungan keluar. Kebiasaan mengetuk jari dari hari-hari cedera berubah bentuk menjadi napas yang teratur di tengah formasi."
          },
          {
           "who": "Mikayla",
           "text": "Kepalaku ikut tempo sekarang, Kak. Kayak yang Kakak bilang."
          },
          {
           "who": "Kak Lia",
           "text": "Persis. Itu tugasmu dan kamu mengerjakannya. Lanjutkan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Ketika musik akhirnya mulai, tarian mereka terasa lebih utuh dari biasanya, seolah menunggu yang benar membuat bergerak pun jadi benar. Mikayla pulang dengan pelajaran baru: panggung besar dimulai jauh sebelum musik."
     }
    ]
   },
   {
    "bg": "ruang-ganti",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "salsa",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Minggu berikutnya giliran urusan di balik layar yang dilatih: kostum, rambut, peniti, dan tas yang isinya bisa ditemukan dalam gelap. Kak Lia menyebutnya keterampilan panggung yang tidak pernah tepuk tangan, tetapi menentukan segalanya."
     },
     {
      "who": "Salsa",
      "text": "Aku bagian peniti. Peniti itu kecil-kecil pengkhianat, selalu hilang pas dibutuhkan. Mulai sekarang peniti punya rumahnya sendiri di tas."
     },
     {
      "who": "Rani",
      "text": "Aku latihan sanggul ya. Rambutku sendiri aja aku masih kalah, tapi kata Kak Lia semua harus bisa dasarnya, nggak boleh tergantung satu orang."
     },
     {
      "who": "Mikayla",
      "text": "Aku mau bisa rapi tanpa panik. Dulu sebelum tampil aku selalu buru-buru, terus gugupnya nambah gara-gara buru-buru itu sendiri."
     },
     {
      "who": "narasi",
      "text": "Ruang ganti sore itu jadi kelas kecil: cermin, sisir, jepit, dan tawa setiap kali sanggul seseorang miring seperti menara yang menyerah. Tidak ada yang diejek, semua sedang belajar hal yang sama."
     },
     {
      "minigame": "sanggul",
      "title": "Sanggul Rapi Tanpa Panik",
      "difficulty": 1
     },
     {
      "choice": {
       "prompt": "Sanggul Mikayla hampir jadi, tetapi satu bagian terus lepas.",
       "options": [
        {
         "text": "Meminta bantuan dan memperhatikan caranya",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "fokus": 3,
          "mental": 3
         },
         "response": [
          {
           "who": "Salsa",
           "text": "Sini, yang ini memang bandel. Lihat ya, jepitnya dari sini. Besok kamu coba sendiri, aku lihatin."
          },
          {
           "who": "Mikayla",
           "text": "Oh, gitu. Aku dari tadi maksa dari arah yang salah. Kayak latihan dulu ya, maksa itu nggak pernah bener."
          },
          {
           "who": "narasi",
           "text": "Sanggul itu jadi, dan pelajarannya lebih besar dari sanggulnya. Meminta bantuan ternyata juga keterampilan panggung."
          }
         ]
        },
        {
         "text": "Mengulang sendiri sampai kesal",
         "arah": "paksa",
         "effects": {
          "stres": 4,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Percobaan kelima berakhir dengan jepit jatuh dan mata panas. Rani duduk di sebelahnya tanpa banyak kata dan menyodorkan minum."
          },
          {
           "who": "Rani",
           "text": "Kayla, ini sanggul, bukan ujian hidup. Istirahat dulu, terus kita kerjain bareng."
          },
          {
           "who": "narasi",
           "text": "Mikayla tertawa kecil di tengah kesalnya. Bareng-bareng, sanggul itu jadi dalam lima menit."
          }
         ]
        },
        {
         "text": "Mencatat urutannya di buku catatan",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mental": 2,
          "motivasi": 2
         },
         "flag": "y12_catatan_sanggul",
         "response": [
          {
           "who": "narasi",
           "text": "Urutan sanggul itu masuk buku bergambar selendang, di sebelah kartu hitungan dan jadwal. Buku itu pelan-pelan menjadi peta seluruh hidup menarinya."
          },
          {
           "who": "Mikayla",
           "text": "Kalau panik, aku baca ini. Panik itu kalah sama daftar, kata Ibu."
          },
          {
           "who": "narasi",
           "text": "Salsa mengangguk setuju sambil menghitung peniti seperti menghitung harta karun."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka pulang dengan rambut yang masih setengah disanggul dan tas yang lebih rapi dari sebelumnya. Standar panggung besar ternyata sebagian besar terdiri dari hal-hal kecil yang dibereskan sebelum panik sempat datang."
     }
    ]
   },
   {
    "bg": "rumah",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Di rumah, Mikayla menunjukkan daftar isi tas tampilnya kepada Ibu, dan Ibu membaca daftar itu dengan keseriusan memeriksa belanjaan. Kostum, selendang cadangan, peniti, jepit, botol minum, bekal, dan satu baris terakhir yang membuat Ibu tersenyum: napas tenang."
     },
     {
      "who": "Chevyta",
      "text": "Napas tenang dimasukkan daftar. Ibu suka. Tapi Ibu tambahkan satu lagi ya: makan sebelum berangkat. Itu tidak boleh jadi baris yang hilang."
     },
     {
      "who": "Mikayla",
      "text": "Tulis, Bu. Pakai spidol sekalian, biar nggak bisa aku hapus pas gugup."
     },
     {
      "who": "narasi",
      "text": "Mereka menyusun tas itu bersama, lalu membongkarnya lagi dan menyusunnya sekali lagi lebih cepat, seperti latihan evakuasi yang gembira. Ibu menjadi penghitung waktu yang tidak galak."
     },
     {
      "who": "Mikayla",
      "text": "Kalau nanti beneran ada panggung besar, Ibu datang kan? Di depan, kayak latihan terbuka itu?"
     },
     {
      "who": "Chevyta",
      "text": "Ibu akan selalu usahakan ada, Kayla. Dan kalau Ibu tidak kelihatan dari panggung, ingat saja: bekalmu Ibu yang siapkan, jadwalmu kita yang buat. Ibu ada di semua persiapannya."
     },
     {
      "choice": {
       "prompt": "Tas tampil siap. Masih ada ruang kecil di kantong depan.",
       "options": [
        {
         "text": "Memasukkan gelang benang cadangan dan catatan kecil",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "kelompok": 2,
          "mood": 3
         },
         "flag": "y12_kantong_kecil",
         "response": [
          {
           "who": "narasi",
           "text": "Catatan kecil itu berisi tiga kata: napas, tempo, cukup. Mikayla menulisnya sendiri, untuk dirinya yang gugup di hari yang belum ia ketahui."
          },
          {
           "who": "Mikayla",
           "text": "Buat aku yang nanti panik. Biar dia tahu aku yang sekarang udah nyiapin dia."
          },
          {
           "who": "Chevyta",
           "text": "Itu hadiah yang baik untuk dirimu sendiri, Kayla. Ibu bangga sama caramu berpikir."
          }
         ]
        },
        {
         "text": "Memasukkan jajan ekstra untuk teman-teman",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "kenyang": 2,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Jajan ekstra itu untuk Rani yang selalu lupa, dan Salsa yang pura-pura tidak butuh. Mikayla tahu timnya, dan tas yang baik adalah tas yang memikirkan timnya."
          },
          {
           "who": "Chevyta",
           "text": "Kamu sudah seperti kakak untuk mereka, tahu tidak?"
          },
          {
           "who": "Mikayla",
           "text": "Aku cuma pencatat yang galak, Bu. Pencatat tahu siapa yang selalu lupa jajan."
          }
         ]
        },
        {
         "text": "Membiarkannya kosong supaya ringan",
         "arah": "sehat",
         "effects": {
          "fisik": 2,
          "mental": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tas yang ringan juga keputusan yang sadar. Mikayla mengangkatnya, mengangguk puas, dan meletakkannya di dekat pintu seperti janji yang siap berangkat kapan pun."
          },
          {
           "who": "Mikayla",
           "text": "Ringan itu juga persiapan. Punggungku setuju."
          },
          {
           "who": "Chevyta",
           "text": "Punggungmu memang anggota tim yang harus didengar. Bagus."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Tas itu tinggal di dekat pintu beberapa hari, lalu pindah ke kamar karena panggung besar belum juga diumumkan. Mikayla tidak kecewa seperti yang ia takuti. Siap ternyata rasanya enak, ada atau tidak ada pengumuman."
     }
    ]
   },
   {
    "bg": "panggung-kecil",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "tekad"
     },
     {
      "id": "pelatih",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Kak Lia meminjam aula kecil untuk satu sore latihan dengan lampu sungguhan. Bukan panggung besar, hanya ruangan dengan lampu yang bisa diarahkan dan lantai yang bunyinya berbeda. Anak-anak masuk dengan mata lebar seperti masuk dunia lain."
     },
     {
      "who": "Kak Lia",
      "text": "Rasakan bedanya. Lampu di wajah itu panas dan silau. Penonton tidak kelihatan jelas. Tugas kalian tetap sama: dengar musik, pegang tempo, percaya latihan kalian."
     },
     {
      "who": "Rani",
      "text": "Kak, aku nggak lihat apa-apa. Ini nari atau uji nyali?"
     },
     {
      "who": "Kak Lia",
      "text": "Kamu lihat temanmu, kamu dengar musiknya. Itu cukup. Di panggung besar nanti juga begitu: yang bisa kamu pegang hanya itu, dan ternyata itu memang cukup."
     },
     {
      "who": "narasi",
      "text": "Mikayla berdiri di bawah lampu itu dan merasakan panasnya di wajah. Gugupnya naik, lalu napas latihannya bekerja: empat hitungan masuk, empat hitungan keluar. Kepalanya ikut tempo."
     },
     {
      "minigame": "lampu",
      "title": "Berkenalan dengan Lampu Panggung",
      "difficulty": 2
     },
     {
      "choice": {
       "prompt": "Lampu menyilaukan. Musik akan mulai, penonton hanya bayangan.",
       "options": [
        {
         "text": "Memegang hal yang bisa dipegang: lantai, selendang, teman",
         "arah": "sehat",
         "effects": {
          "mental": 5,
          "fokus": 4,
          "motivasi": 3
         },
         "flag": "y12_lampu_tenang",
         "response": [
          {
           "who": "narasi",
           "text": "Lantai di bawah kaki, selendang di tangan, Rani di kanan, hitungan di kepala. Dunia yang silau itu menyusut menjadi hal-hal yang ia kenal, dan tariannya berjalan bersih sampai selesai."
          },
          {
           "who": "Kak Lia",
           "text": "Itu dia, Kayla. Kamu baru saja menari di panggung besar, di aula kecil. Bedanya nanti cuma ukuran ruangannya."
          },
          {
           "who": "narasi",
           "text": "Mikayla berdiri sesudah musik selesai dengan jantung berdebar gembira. Lampu itu tidak lagi musuh. Lampu itu kenalan baru."
          }
         ]
        },
        {
         "text": "Mencari-cari wajah penonton sampai tertinggal hitungan",
         "arah": "abaikan",
         "effects": {
          "stres": 3,
          "fokus": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Matanya berburu wajah di kegelapan dan hitungannya lepas satu. Ia mengejarnya kembali dengan susah payah, dan Kak Lia mengulang bagian itu untuk semua orang."
          },
          {
           "who": "Kak Lia",
           "text": "Penonton itu bukan pegangan, Kayla. Musik dan temanmu yang pegangan. Ulangi, kamu bisa."
          },
          {
           "who": "narasi",
           "text": "Pengulangan itu bersih. Pelajaran yang didapat dari kesalahan kecil di aula kecil jauh lebih murah daripada di panggung sungguhan."
          }
         ]
        },
        {
         "text": "Menutup mata sebentar untuk menenangkan diri",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fokus": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Satu napas dengan mata terpejam, lalu terbuka lagi ke lampu yang sama. Ternyata lampu itu tidak berubah, tetapi dirinya yang berubah: lebih siap, lebih pelan."
          },
          {
           "who": "Mikayla",
           "text": "Aku bisa. Silau doang ternyata. Aku kira bakal lebih serem."
          },
          {
           "who": "narasi",
           "text": "Rani di sebelahnya mengangguk keras-keras, setuju dengan seluruh badannya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka membereskan aula kecil itu bersama, mematikan lampu, dan pulang di sore yang biasa saja. Tetapi di kepala Mikayla ada ruangan baru yang sudah ia kenali, dan ruangan itu tidak lagi menakutkan."
     }
    ]
   },
   {
    "bg": "kelas-sd",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "lelah"
     },
     {
      "id": "guru",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Standar sanggar naik, dan sekolah tidak mau kalah. Kelas enam berjalan dengan latihan soal yang makin sering, dan Mikayla menemukan dirinya menjepit dua dunia yang sama-sama meminta yang terbaik darinya di minggu yang sama."
     },
     {
      "who": "Guru",
      "text": "Anak-anak, ujian itu maraton, bukan lari cepat. Belajar dicicil, tidur cukup, dan jangan tinggalkan hal yang kalian cintai, atur saja waktunya. Yang berhenti total biasanya justru lebih cemas."
     },
     {
      "who": "Salsa",
      "text": "Kayla, jadwalmu masih muat? Aku lihat kotak kosongmu mulai diganggu latihan soal tuh."
     },
     {
      "who": "Mikayla",
      "text": "Masih muat, tapi aku harus galak. Kotak kosong itu aku pertahankan kayak Salsa pertahankan peniti."
     },
     {
      "who": "narasi",
      "text": "Ia menunjukkan jadwalnya: sekolah, latihan, belajar dicicil, dan kosong yang tetap kosong. Salsa memeriksanya seperti petugas dan mengangguk lulus."
     },
     {
      "choice": {
       "prompt": "Minggu yang padat: latihan soal dan latihan sanggar berdekatan.",
       "options": [
        {
         "text": "Mencicil belajar dan tetap latihan sesuai porsi",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mental": 3,
          "tidur": 2
         },
         "flag": "y12_dua_dunia",
         "response": [
          {
           "who": "narasi",
           "text": "Minggu itu berjalan tanpa ledakan. Soal-soal selesai dicicil, latihan diikuti secukupnya, dan Mikayla tidur pada jamnya dengan perasaan memegang hidupnya sendiri."
          },
          {
           "who": "Mikayla",
           "text": "Ternyata dua dunia bisa muat, asal nggak ada yang serakah. Termasuk aku."
          },
          {
           "who": "narasi",
           "text": "Salsa mencatat kalimat itu di bukunya, katanya untuk ditempel di kulkas rumahnya."
          }
         ]
        },
        {
         "text": "Mengorbankan tidur untuk belajar lebih lama",
         "arah": "paksa",
         "effects": {
          "tidur": -4,
          "stres": 4,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Malam yang dipanjangkan itu dibayar besoknya: kepala berat di kelas, hitungan meleset di sanggar. Ibu tidak perlu berkata banyak, jadwal berspidol di kulkas sudah berkata semuanya."
          },
          {
           "who": "Chevyta",
           "text": "Otak juga badan, Kayla. Ibu pernah bilang, dan Ibu akan bilang lagi sampai kamu hafal."
          },
          {
           "who": "Mikayla",
           "text": "...Hafal, Bu. Malam ini aku tidur beneran."
          }
         ]
        },
        {
         "text": "Melewatkan latihan sanggar seminggu karena cemas",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "motivasi": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Seminggu tanpa sanggar ternyata tidak membuat belajarnya lebih baik, hanya membuat kepalanya lebih berisik. Kak Lia menyambutnya kembali tanpa teguran, hanya dengan pertanyaan."
          },
          {
           "who": "Kak Lia",
           "text": "Bagaimana rasanya berhenti total? Lebih tenang atau lebih cemas?"
          },
          {
           "who": "Mikayla",
           "text": "Lebih cemas, Kak. Ternyata aku butuh nari juga buat belajar yang bener. Aneh ya, tapi bener."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Kelas enam mengajari Mikayla hal yang tidak ada di buku soal mana pun: hidup yang penuh bukan hidup yang sesak, asal setiap bagian tahu tempatnya dan tidak ada yang mencuri jatah tidur."
     }
    ]
   },
   {
    "bg": "dapur",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Malam-malam persiapan itu punya ritual baru di dapur: bekal besok disiapkan, botol diisi, dan Ibu bertanya satu pertanyaan yang sama, yang jawabannya tidak pernah sama. Hari ini badanmu bilang apa?"
     },
     {
      "who": "Mikayla",
      "text": "Hari ini badanku bilang capek yang enak, Bu. Capek habis kerja bener, bukan capek yang protes."
     },
     {
      "who": "Chevyta",
      "text": "Bagus. Kamu sudah bisa bedakan. Dulu semua capek kamu anggap musuh atau kamu abaikan sekalian."
     },
     {
      "who": "narasi",
      "text": "Mikayla menata kotak bekal dengan ketelitian yang dulu hanya ia pakai untuk formasi. Nasi, lauk, sayur, buah. Persiapan panggung besar ternyata sebagian besar terjadi di dapur, jauh sebelum lampu menyala."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau nanti panggung besarnya beneran datang dan aku gugup banget gimana?"
     },
     {
      "who": "Chevyta",
      "text": "Kamu akan gugup, dan itu normal. Gugup itu tanda kamu peduli. Yang penting kamu sudah punya napasmu, daftar tasmu, teman-temanmu, dan perut yang tidak kosong. Gugup yang disiapkan itu bisa diajak kerja sama."
     },
     {
      "choice": {
       "prompt": "Bekal siap. Pertanyaan soal gugup masih menggantung di dapur.",
       "options": [
        {
         "text": "Mengakui gugup itu dan membiarkannya duduk sebentar",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 4,
          "stres": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mereka minum teh hangat tanpa menyelesaikan gugup itu malam itu juga. Ternyata gugup yang ditemani teh dan ibu jauh lebih kecil daripada gugup yang dihadapi sendirian di kamar gelap."
          },
          {
           "who": "Mikayla",
           "text": "Udah mendingan. Gugupnya masih ada, tapi ukurannya normal sekarang."
          },
          {
           "who": "Chevyta",
           "text": "Itu yang kita mau. Bukan hilang, tapi normal. Tidur sana, penari Ibu."
          }
         ]
        },
        {
         "text": "Berlatih napas empat hitungan bersama Ibu",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "ibu": 3,
          "fokus": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Chevyta mengikuti napas empat hitungan itu dengan serius, dan dapur malam itu jadi ruang latihan paling kecil dan paling hangat yang pernah Mikayla punya."
          },
          {
           "who": "Chevyta",
           "text": "Ibu juga jadi tenang. Teknikmu ini berguna buat ibu-ibu juga ternyata."
          },
          {
           "who": "Mikayla",
           "text": "Itu teknik panggung besar, Bu. Ibu sekarang resmi siap tampil juga."
          }
         ]
        },
        {
         "text": "Mengganti topik dan pura-pura tidak gugup",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ibu membiarkan topik itu berganti, tetapi sebelum Mikayla masuk kamar, ia berkata pelan bahwa pintunya selalu terbuka, termasuk untuk gugup yang belum mau diceritakan."
          },
          {
           "who": "Mikayla",
           "text": "...Besok aku ceritain deh, Bu. Malam ini aku mau tidur dulu."
          },
          {
           "who": "narasi",
           "text": "Besoknya ia benar-benar bercerita. Janji kecil yang ditepati pun bagian dari persiapan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Lampu dapur dimatikan, bekal menunggu di kulkas, dan rumah tidur dengan rapi. Di luar, kota berjalan seperti biasa, belum tahu panggung apa yang sedang disiapkan untuk anak kelas enam di rumah itu."
     }
    ]
   },
   {
    "bg": "belakang-panggung",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "pelatih",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Latihan standar berikutnya adalah simulasi menunggu: anak-anak berkostum, duduk di ruangan sempit, dan tidak boleh berisik, sementara Kak Lia sengaja mengulur waktu seperti acara resmi yang jadwalnya molor."
     },
     {
      "who": "Rani",
      "text": "Ini latihan paling membosankan sedunia, Kak. Kita cuma duduk. Kostum lengkap, duduk doang."
     },
     {
      "who": "Kak Lia",
      "text": "Di acara besar, menunggu itu bisa lebih lama dari menarinya. Yang menghabiskan tenaganya untuk gelisah akan kehabisan waktu tampil. Yang pintar menyimpan tenaga, menang sebelum musik mulai."
     },
     {
      "who": "Mikayla",
      "text": "Aku pernah nunggu berbulan-bulan, Kak. Nunggu segini sih aku bisa sambil merem. Eh, nggak merem deh, nanti sanggulku rusak."
     },
     {
      "who": "narasi",
      "text": "Anak-anak tertawa pelan, tawa yang dijaga volumenya seperti yang dilatih. Mikayla membagikan cara napasnya kepada yang gelisah, dan ruangan sempit itu pelan-pelan menjadi tenang."
     },
     {
      "choice": {
       "prompt": "Menunggu yang disengaja itu sudah lama. Beberapa anak mulai resah.",
       "options": [
        {
         "text": "Memimpin napas tenang untuk ruangan itu",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mental": 4,
          "pelatih": 3
         },
         "flag": "y12_pimpin_napas",
         "response": [
          {
           "who": "narasi",
           "text": "Empat hitungan masuk, empat hitungan keluar, diikuti anak-anak berkostum di ruangan sempit. Kak Lia menonton dari pintu tanpa menyela, pelatih yang tahu kapan muridnya sedang menjadi sesuatu yang lebih."
          },
          {
           "who": "Kak Lia",
           "text": "Kayla, ingat hari ini. Kamu baru saja menjaga satu ruangan tetap tenang. Itu kemampuan yang tidak semua penari punya."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk, pipinya hangat. Menjaga ruangan. Ia akan mengingatnya."
          }
         ]
        },
        {
         "text": "Menjaga ketenangannya sendiri saja",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fokus": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia duduk dengan napas teratur dan catatan kecil di kantong tasnya. Di sekelilingnya keresahan berjalan, tetapi tidak menular kepadanya. Itu pun kemenangan, meski yang sunyi."
          },
          {
           "who": "Mikayla",
           "text": "Napas, tempo, cukup. Aku siap kapan pun dipanggil."
          },
          {
           "who": "narasi",
           "text": "Ketika akhirnya dipanggil, ia berdiri dengan tenaga yang utuh. Simulasi itu membuktikan maksud Kak Lia."
          }
         ]
        },
        {
         "text": "Ikut gelisah dan mengobrol keras-keras",
         "arah": "abaikan",
         "effects": {
          "stres": 3,
          "kelompok": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kak Lia membuka pintu dan hanya menatap. Ruangan itu diam dalam dua detik, dan Mikayla merasa tatapan itu terutama untuknya, anak yang seharusnya tahu lebih baik."
          },
          {
           "who": "Kak Lia",
           "text": "Tenaga kalian itu tabungan. Jangan dihabiskan di ruang tunggu. Ulangi dari awal, pelan-pelan."
          },
          {
           "who": "narasi",
           "text": "Pengulangan itu lebih tenang. Pelajaran yang memalukan sedikit, tetapi melekat."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Simulasi selesai, kostum dilepas, dan anak-anak pulang dengan cerita bahwa latihan tersulit mereka ternyata duduk diam. Mikayla tersenyum sepanjang jalan. Ia dan diam sudah lama berkenalan, dan sekarang diam itu bekerja untuknya."
     }
    ]
   },
   {
    "bg": "teras",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "chevyta",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Suatu malam di teras, sesudah makan dan sebelum jam tidur berspidol itu, Mikayla bertanya hal yang selama ini ia simpan. Bukan soal panggung, melainkan soal dirinya."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau panggung besarnya nggak datang-datang gimana? Kita udah latihan standar segala. Kalau ternyata nggak ada apa-apa?"
     },
     {
      "who": "Chevyta",
      "text": "Maka kamu tetap penari yang lebih teliti, lebih tenang, dan lebih siap dari sebelumnya. Persiapan itu tidak pernah sia-sia, Kayla. Dia mengubah orangnya, ada atau tidak ada panggungnya."
     },
     {
      "who": "narasi",
      "text": "Jalan di depan rumah sepi, lampu tetangga menyala satu-satu. Mikayla memikirkan berbulan-bulan terakhir: kartu hitungan, sanggul, lampu aula kecil, napas empat hitungan. Semuanya sudah mengubahnya, memang."
     },
     {
      "who": "Mikayla",
      "text": "Aku pengin panggungnya datang, Bu. Aku nggak mau pura-pura nggak pengin. Tapi aku juga udah nggak takut kalau belum."
     },
     {
      "who": "Chevyta",
      "text": "Itu kalimat paling dewasa yang Ibu dengar minggu ini. Pengin, tapi tidak dikejar-kejar penginnya. Simpan itu, Kayla."
     },
     {
      "choice": {
       "prompt": "Malam di teras. Jam tidur mendekat, kota mulai sepi.",
       "options": [
        {
         "text": "Masuk dan tidur tepat waktu, siap untuk hari apa pun",
         "arah": "sehat",
         "effects": {
          "tidur": 4,
          "mental": 4,
          "ibu": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia tidur dengan tas tampil rapi di kamar dan jadwal berspidol di kulkas. Besok bisa hari biasa, bisa hari besar. Dua-duanya akan ia hadapi dengan perut terisi dan napas yang terlatih."
          },
          {
           "who": "Chevyta",
           "text": "Selamat tidur, penari Ibu. Apa pun besok, kita siap."
          },
          {
           "who": "narasi",
           "text": "Kita siap. Kata kita itu yang membuat tidurnya nyenyak."
          }
         ]
        },
        {
         "text": "Menulis di buku catatan soal persiapan ini",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fokus": 3,
          "motivasi": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tulisannya malam itu singkat: standar naik, badan dijaga, gugup dilatih, tas siap. Di bawahnya ia menggambar lampu kecil yang tidak lagi menakutkan."
          },
          {
           "who": "Mikayla",
           "text": "Buat aku yang nanti. Biar dia ingat kita nyiapin ini pelan-pelan, nggak dadakan."
          },
          {
           "who": "narasi",
           "text": "Buku itu ditutup dan diletakkan di sebelah selendang. Dua benda yang sama-sama menunggu dengan sabar."
          }
         ]
        },
        {
         "text": "Menatap langit dan membiarkan harapannya besar sebentar",
         "arah": "sehat",
         "effects": {
          "motivasi": 4,
          "mood": 3,
          "mental": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia membiarkan dirinya membayangkan lampu yang sesungguhnya, penonton yang sesungguhnya, hanya sebentar, tanpa membiarkan bayangan itu menyeretnya. Harapan yang dijaga ternyata menghangatkan, bukan membakar."
          },
          {
           "who": "Mikayla",
           "text": "Nanti ya. Aku di sini, lagi siap-siap. Datang aja kalau udah waktunya."
          },
          {
           "who": "narasi",
           "text": "Ibu di sebelahnya tidak bertanya ia bicara kepada siapa. Ibu tahu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Teras ditinggalkan, pintu dikunci, dan rumah kelas enam itu tidur. Persiapan tidak selalu terasa seperti persiapan; kadang ia terasa seperti hidup biasa yang dijalani dengan benar, hari demi hari, sampai suatu hari hidup biasa itu diminta naik ke panggung."
     }
    ]
   },
   {
    "bg": "sanggar-sore",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Latihan berikutnya berjalan seperti sore-sore baik lainnya. Kipas sanggar berputar, seseorang kehilangan peniti dan Salsa menemukannya di rumah peniti yang baru, Rani berdebat soal karet rambut, dan kartu hitungan di dinding dibaca anak-anak yang lebih kecil."
     },
     {
      "who": "narasi",
      "text": "Ketika Kak Lia melamakan musik sekali lagi, tidak ada yang gelisah. Kelompok Dua menunggu di posisinya seperti penari yang sudah pernah ke mana-mana, padahal mereka hanya berlatih menunggu di ruangan yang sama.",
      "jika": "y12_diam_tenang"
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap lampu ruangan sanggar yang biasa saja dan tersenyum. Ia sudah berkenalan dengan lampu yang lebih terang, dan kenalan itu membuatnya tenang di bawah lampu yang mana pun.",
      "jika": "y12_lampu_tenang"
     },
     {
      "who": "Rani",
      "text": "Kita ini udah kayak penari acara resmi ya. Tinggal acaranya aja yang belum tahu kita siap."
     },
     {
      "who": "Salsa",
      "text": "Biarin acaranya yang nyusul. Kita nggak ke mana-mana. Penitiku juga nggak ke mana-mana, akhirnya."
     },
     {
      "who": "Mikayla",
      "text": "Kalau acaranya datang, kita hadapi bareng. Kalau belum, kita latihan bareng. Dua-duanya enak kok sebenernya."
     },
     {
      "choice": {
       "prompt": "Musik latihan akan dimulai. Sore yang biasa saja, standar yang sudah naik.",
       "options": [
        {
         "text": "Menari sore ini sebaik panggung mana pun",
         "arah": "sehat",
         "effects": {
          "fisik": 3,
          "mental": 4,
          "motivasi": 4
         },
         "flag": "y12_siap",
         "response": [
          {
           "who": "narasi",
           "text": "Ia menari untuk ruangan itu, untuk teman-temannya, untuk dirinya yang dulu hanya bisa menonton dari pinggir. Standar panggung besar ternyata bukan soal besar kecilnya panggung, melainkan soal bagaimana ia hadir di mana pun ia berdiri."
          },
          {
           "who": "Kak Lia",
           "text": "Bagus, semuanya. Itu latihan yang Kakak mau lihat. Pulang, makan, tidur yang benar. Besok kita lanjutkan."
          },
          {
           "who": "narasi",
           "text": "Besok. Kata yang sederhana dan penuh kemungkinan, dan Mikayla menyambutnya tanpa takut."
          }
         ]
        },
        {
         "text": "Mensyukuri sore biasa yang berharga ini",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "kelompok": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di tengah formasi, Mikayla sempat berpikir bahwa sore biasa seperti ini adalah hadiah yang dulu ia rindukan dari kamar cedera. Ia tidak akan melewatkannya hanya karena menunggu yang lebih besar."
          },
          {
           "who": "Mikayla",
           "text": "Aku di sini. Aku nari. Ini udah besar sebenernya."
          },
          {
           "who": "narasi",
           "text": "Musik berjalan, dan ia bergerak tepat pada hitungannya, bersama orang-orangnya."
          }
         ]
        },
        {
         "text": "Berjanji dalam hati soal hari besar yang belum dikenal",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 2,
          "pelatih": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Janjinya: kalau hari besar itu datang, ia akan makan sebelum berangkat, bernapas empat hitungan, memegang tempo, dan berhenti kalau tubuhnya bicara. Janji penari yang sudah belajar dengan cara yang mahal."
          },
          {
           "who": "Mikayla",
           "text": "Aku siap, tapi aku juga tetap aku. Itu janjinya."
          },
          {
           "who": "narasi",
           "text": "Rani di sebelahnya mengangguk tanpa tahu persis isinya. Tim gelang benang memang begitu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka berjalan pulang di bawah langit sore yang biasa saja, anak-anak kelas enam dengan tas rapi dan standar yang diam-diam sudah naik. Mikayla belum tahu panggung apa yang menunggu di depan, dan untuk pertama kalinya ketidaktahuan itu tidak menakutkan. Ia sudah berlatih untuk lampu yang belum dikenal, dan ketika lampu itu akhirnya menyala, ia akan mengenal dirinya sendiri di bawahnya."
     }
    ]
   }
  ]
 }
];
