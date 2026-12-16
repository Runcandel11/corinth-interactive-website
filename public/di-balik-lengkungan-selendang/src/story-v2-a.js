window.STORY_V2_A = [
{
 "id": "x01",
 "insertAfter": 1,
 "fase": "Kelas 4 SD",
 "title": "Hari-Hari Sebelum Barisan Pertama",
 "subtitle": "Kelas 4 SD — diterima, lalu menunggu latihan resmi pertama",
 "scenes": [
  {
   "bg": "kamar",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "tengah",
     "expr": "senang"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Pagi sesudah namanya tercatat di Kelompok 1, Mikayla bangun sebelum alarm berbunyi. Ia duduk di tepi tempat tidur, rambut masih berantakan, lalu menatap jadwal sanggar yang ditempel miring di dinding kamar."
    },
    {
     "who": "narasi",
     "text": "Tulisan latihan pertama tampak biasa saja, hanya hari dan jam. Tetapi di mata Mikayla, kertas kecil itu seperti undangan rahasia menuju dunia yang kemarin masih ia intip dari pintu."
    },
    {
     "who": "Mikayla",
     "text": "Aku beneran diterima, ya? Bukan mimpi yang kebetulan punya jadwal?"
    },
    {
     "who": "narasi",
     "text": "Ia mencubit pipinya sendiri pelan-pelan. Sakit sedikit, jadi ini nyata. Ia langsung merasa konyol, untung tidak ada penonton kecuali boneka beruang yang memang tidak pernah berkomentar."
    },
    {
     "who": "narasi",
     "text": "Dari dapur terdengar bunyi wajan dan suara Chevyta mengingatkan bahwa hari sekolah tidak ikut libur hanya karena seseorang menjadi penari baru. Mikayla menghela napas panjang, dramatis, lalu mencari seragam."
    },
    {
     "who": "Mikayla",
     "text": "Bu, penari baru boleh bangun siang sedikit tidak? Sedikit saja, buat merayakan."
    },
    {
     "who": "Chevyta",
     "text": "Boleh merayakan sambil mandi. Airnya tidak akan protes, Ibu juga tidak, asal kamu tidak terlambat sekolah."
    },
    {
     "who": "narasi",
     "text": "Mikayla tertawa sambil mengambil handuk. Kebanggaan semalam masih hangat di dadanya, tetapi pagi tetap meminta hal-hal kecil: mandi, sarapan, buku pelajaran, dan kaus kaki yang pasangannya entah bersembunyi di mana."
    },
    {
     "who": "narasi",
     "text": "Di bawah tempat tidur ia menemukan satu kaus kaki, penghapus berbentuk stroberi, dan pensil yang sudah ia cari tiga hari. Kamarnya ternyata menyimpan lebih banyak misteri daripada sanggar."
    },
    {
     "who": "Mikayla",
     "text": "Kalau aku bisa hafal Sirih Kuning, masa aku kalah sama kaus kaki?"
    },
    {
     "who": "narasi",
     "text": "Ia mengatakannya dengan tekad penuh, padahal kaus kaki kedua baru ketemu tersangkut di tali tas. Kemenangan tetap kemenangan, pikirnya, sambil berlari kecil menuju kamar mandi."
    },
    {
     "choice": {
      "prompt": "Pagi pertama sebagai anggota Kelompok 1 dimulai biasa saja. Mikayla memilih...",
      "options": [
       {
        "text": "Mandi, berpakaian rapi, dan mengecek tas sebelum sarapan",
        "arah": "sehat",
        "effects": {
         "mental": 3,
         "stamina": 3,
         "fokus": 3,
         "mood": 3
        },
        "flag": "x01_pagi_rapi",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla memeriksa jadwal pelajaran satu per satu. Buku matematika, bahasa Indonesia, dan kotak pensil masuk tanpa drama. Ia bahkan memasukkan tisu yang biasanya selalu lupa."
         },
         {
          "who": "Mikayla",
          "text": "Tas beres, kaus kaki beres, rambut... hampir beres. Lumayan juga aku pagi ini."
         },
         {
          "who": "narasi",
          "text": "Rasa bangga itu berubah jadi tenaga yang tenang. Ia turun ke dapur tanpa berlari, karena tangga bukan panggung dan Ibu pasti mengingatkan hal itu."
         }
        ]
       },
       {
        "text": "Terus menatap jadwal sanggar sampai lupa menyiapkan tas",
        "arah": "abaikan",
        "effects": {
         "fokus": -4,
         "stres": 4,
         "mental": -2
        },
        "flag": "x01_pagi_panik",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla membaca jadwal itu lima kali, seolah jam latihannya bisa berubah kalau ditatap cukup lama. Ketika Ibu memanggil lagi, tasnya masih terbuka dan bukunya berserakan."
         },
         {
          "who": "Chevyta",
          "text": "Kayla, jadwalnya tidak akan lari. Buku matematikamu yang bisa ketinggalan kalau kamu terus melamun."
         },
         {
          "who": "narasi",
          "text": "Ia memasukkan buku dengan terburu-buru dan hampir membawa buku gambar dua sekaligus. Pagi yang tadinya istimewa berubah menjadi balapan melawan jam dinding."
         }
        ]
       },
       {
        "text": "Mencoba putaran di kamar sempit sebelum mandi",
        "arah": "paksa",
        "effects": {
         "fisik": -4,
         "stamina": -5,
         "mental": -2,
         "motivasi": 3
        },
        "flag": "x01_putar_kamar",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menggeser kursi dan mencoba berputar di ruang yang jelas terlalu sempit. Sikunya nyaris menyenggol lemari, dan ia berhenti dengan jantung berdebar."
         },
         {
          "who": "Mikayla",
          "text": "Oke, kamar ini bukan sanggar. Lemarinya juga tidak mau minggir."
         },
         {
          "who": "narasi",
          "text": "Ia tidak terluka, hanya kaget dan sedikit malu pada dirinya sendiri. Semangat memang bagus, tetapi tempat dan pemanasan tetap penting."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Bau telur dadar dari dapur akhirnya menang melawan semua lamunan. Perut Mikayla berbunyi cukup keras sampai ia menoleh, takut boneka beruangnya mendengar dan menilai."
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
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Di meja makan sudah ada nasi hangat, telur dadar, tumis buncis, dan segelas air. Chevyta sedang memasukkan bekal ke kotak biru, sementara uap nasi membuat dapur terasa lebih hangat daripada udara pagi."
    },
    {
     "who": "Chevyta",
     "text": "Makan pelan-pelan. Kamu semalam tidur sambil senyum, pagi ini jangan sampai berangkat sambil mengunyah di pintu."
    },
    {
     "who": "Mikayla",
     "text": "Ibu lihat aku senyum waktu tidur? Berarti Ibu ngintip. Itu pelanggaran privasi penari."
    },
    {
     "who": "Chevyta",
     "text": "Ibu cuma mematikan lampu. Senyummu yang terlalu kelihatan. Sekarang makan, nanti di sekolah kamu butuh tenaga buat cerita."
    },
    {
     "who": "narasi",
     "text": "Mikayla mengambil nasi dan telur, lalu memandang buncis seperti sedang bernegosiasi dengan delegasi asing. Ia tidak membencinya, hanya merasa telur jauh lebih ramah pada pagi hari."
    },
    {
     "who": "narasi",
     "text": "Chevyta tidak memaksa dengan ceramah panjang. Ia hanya menggeser piring sayur sedikit lebih dekat dan bercerita bahwa badan yang mau belajar menari juga perlu bahan bakar yang cukup."
    },
    {
     "who": "Mikayla",
     "text": "Kalau aku makan buncis, putaranku jadi lebih bagus?"
    },
    {
     "who": "Chevyta",
     "text": "Tidak langsung. Tapi kamu tidak gampang lemas di kelas. Putaran bagus itu urusan latihan, bukan sulap buncis."
    },
    {
     "who": "narasi",
     "text": "Jawaban jujur itu membuat Mikayla tertawa. Ia suka ketika Ibu tidak mengarang janji ajaib. Sarapan bukan hukuman dan bukan balapan, hanya cara tubuh diajak bekerja sama."
    },
    {
     "who": "narasi",
     "text": "Kotak bekal hari ini berisi nasi, ayam suwir, wortel, dan potongan semangka. Mikayla mengintipnya dua kali, memastikan semangka tidak tertukar dengan sambal yang jelas bukan untuknya."
    },
    {
     "who": "Chevyta",
     "text": "Uang sakumu Ibu taruh di saku tas. Bekal sudah ada, jadi uangnya buat jajan kecil atau ditabung. Kamu yang atur, tapi jangan sampai pulang kehausan."
    },
    {
     "choice": {
      "prompt": "Sarapan dan bekal sudah siap. Apa yang dilakukan Mikayla?",
      "options": [
       {
        "text": "Makan secukupnya, minum, dan berterima kasih untuk bekalnya",
        "arah": "sehat",
        "effects": {
         "kenyang": 7,
         "hidrasi": 5,
         "stamina": 5,
         "ibu": 3
        },
        "flag": "x01_sarapan_cukup",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla makan sampai kenyang nyaman, bukan sampai perutnya penuh. Ia minum air dan membantu menaruh piring kotor ke wastafel tanpa diminta dua kali."
         },
         {
          "who": "Mikayla",
          "text": "Makasih, Bu. Bekalnya ada semangka, berarti hari ini resmi hari bagus."
         },
         {
          "who": "Chevyta",
          "text": "Sama-sama. Semangka memang punya jabatan penting di rumah ini."
         }
        ]
       },
       {
        "text": "Makan sedikit sekali karena ingin cepat bercerita di sekolah",
        "arah": "abaikan",
        "effects": {
         "kenyang": -5,
         "stamina": -4,
         "fokus": -4
        },
        "flag": "x01_sarapan_tergesa",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla hanya menghabiskan beberapa sendok lalu berdiri. Ia merasa terlalu bersemangat untuk duduk, padahal perutnya belum tentu setuju dengan keputusan itu."
         },
         {
          "who": "Chevyta",
          "text": "Kayla, cerita di sekolah tidak akan hilang dalam sepuluh menit. Tapi ya, bekalmu jangan sampai lupa dimakan."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk cepat. Di perjalanan nanti, bunyi perutnya akan mengingatkan bahwa semangat saja tidak bisa dikunyah."
         }
        ]
       },
       {
        "text": "Mengeluh menu pagi itu-itu saja dan membandingkan bekal teman",
        "arah": "konflik",
        "effects": {
         "ibu": -4,
         "mood": -4,
         "stres": 4
        },
                "response": [
         {
          "who": "narasi",
          "text": "Mikayla mendorong piringnya sedikit dan bilang teman-temannya sering membawa makanan yang lebih seru. Wajah Chevyta berubah, bukan marah besar, hanya lelah yang ditahan."
         },
         {
          "who": "Chevyta",
          "text": "Ibu bangun lebih pagi buat masak ini. Kalau kamu bosan, kita bisa bicarakan menu lain, tapi jangan meremehkan makanan di depanmu."
         },
         {
          "who": "narasi",
          "text": "Mikayla menunduk. Ia sebenarnya tidak benci masakan Ibu, ia hanya ingin hari istimewanya terasa berbeda dalam segala hal."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Karena tasnya sudah rapi, Mikayla punya waktu mengikat rambut tanpa terburu-buru. Ia bahkan sempat membantu Ibu menutup kotak bekal dan mengecek botol minumnya.",
     "jika": "x01_pagi_rapi"
    },
    {
     "who": "narasi",
     "text": "Sebelum berangkat, Chevyta mengingatkan jadwal latihan resmi pertama masih beberapa hari lagi. Mikayla mengangguk, walau dalam hati ia ingin hari-hari itu berjalan lebih cepat, seperti video yang bisa dipercepat."
    }
   ]
  },
  {
   "bg": "jalan",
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
     "text": "Jalan menuju sekolah sudah ramai oleh motor, penjual bubur, dan anak-anak berseragam yang berjalan berkelompok. Jakarta pagi itu tidak peduli ada penari baru di trotoar, dan justru itu membuat Mikayla merasa lucu."
    },
    {
     "who": "narasi",
     "text": "Ia berjalan di samping Chevyta sambil memegang tali tas. Setiap melihat poster atau spanduk berwarna cerah, pikirannya kembali ke selendang yang melengkung di cermin sanggar."
    },
    {
     "who": "Mikayla",
     "text": "Bu, nanti kalau aku cerita ke teman, kedengarannya sombong tidak? Aku cuma mau bilang aku diterima Kelompok 1."
    },
    {
     "who": "Chevyta",
     "text": "Kalau kamu cerita karena senang, bukan sombong. Sombong itu kalau kamu merasa lebih hebat dari semua orang."
    },
    {
     "who": "Mikayla",
     "text": "Aku memang belum hebat. Kemarin saja aku telat setengah ketukan. Terus Kak Lia bilang aku memperbaikinya sendiri."
    },
    {
     "who": "Chevyta",
     "text": "Nah, itu cerita yang jujur. Ada gugupnya, ada salahnya, ada senangnya. Teman biasanya suka cerita begitu."
    },
    {
     "who": "narasi",
     "text": "Mereka berhenti di penyeberangan. Seorang petugas membantu anak-anak sekolah menyeberang, dan Mikayla memperhatikan tangannya yang terangkat tegas. Gerakan sederhana pun ternyata punya hitungan dan tujuan."
    },
    {
     "who": "narasi",
     "text": "Chevyta bercerita ia harus mengurus beberapa hal hari ini dan mungkin pulang sedikit lelah. Mikayla mendengarkan, menyadari jadwal baru mereka bukan hanya mengubah harinya, tetapi juga hari Ibu."
    },
    {
     "who": "Mikayla",
     "text": "Nanti latihan, Ibu harus antar terus? Kalau Ibu capek bagaimana?"
    },
    {
     "who": "Chevyta",
     "text": "Kita atur sama-sama. Ada hari Ibu antar, ada hari kita naik transportasi bareng. Yang penting kamu tidak berangkat sendiri tanpa kabar."
    },
    {
     "who": "narasi",
     "text": "Jawaban itu menenangkan sekaligus membuat Mikayla berpikir. Menjadi anggota sanggar ternyata bukan hanya soal dirinya di depan cermin, tetapi juga soal waktu orang lain."
    },
    {
     "choice": {
      "prompt": "Di perjalanan, Mikayla memikirkan jadwal baru keluarganya. Ia...",
      "options": [
       {
        "text": "Menanyakan apa yang bisa ia siapkan sendiri agar Ibu tidak repot",
        "arah": "sehat",
        "effects": {
         "ibu": 4,
         "mental": 3,
         "mood": 3
        },
        "flag": "x01_pikirkan_ibu",
        "response": [
         {
          "who": "Mikayla",
          "text": "Aku bisa siapin botol sama pakaian sendiri, Bu. Terus aku ingetin jadwalnya, jadi Ibu tidak harus ingat semua."
         },
         {
          "who": "Chevyta",
          "text": "Itu membantu sekali. Ibu tetap akan cek, tapi tanggung jawabnya kita bagi."
         },
         {
          "who": "narasi",
          "text": "Mikayla merasa lebih dewasa, walau hanya sedikit. Tanggung jawab ternyata bisa dimulai dari botol minum yang tidak lupa diisi."
         }
        ]
       },
       {
        "text": "Menganggap semua urusan antar-jemput pasti beres sendiri",
        "arah": "abaikan",
        "effects": {
         "ibu": -3,
         "fokus": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mengangguk tanpa benar-benar mendengarkan. Di kepalanya hanya ada musik sanggar dan bayangan barisan pertama, bukan jam berangkat atau barang bawaan."
         },
         {
          "who": "Chevyta",
          "text": "Kayla, kamu dengar Ibu barusan?"
         },
         {
          "who": "Mikayla",
          "text": "Dengar. Yang bagian... jadwal. Pokoknya jadwal."
         }
        ]
       },
       {
        "text": "Berjanji tidak akan pernah capek, lupa, atau mengeluh",
        "arah": "paksa",
        "effects": {
         "stres": 5,
         "mental": -3,
         "motivasi": 2
        },
        "flag": "x01_janji_terlalu_besar",
        "response": [
         {
          "who": "Mikayla",
          "text": "Aku janji bakal selalu siap, Bu. Tidak akan lupa, tidak akan capek, tidak akan mengeluh sama sekali."
         },
         {
          "who": "Chevyta",
          "text": "Jangan janji jadi robot. Janji saja mau jujur kalau capek dan mau belajar mengatur waktu."
         },
         {
          "who": "narasi",
          "text": "Mikayla mengangguk pelan. Janji yang lebih kecil itu ternyata terasa lebih mungkin ditepati oleh manusia kelas empat."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Gerbang sekolah terlihat dari ujung jalan. Mikayla mempercepat langkah, lalu melambat lagi karena tiba-tiba gugup membayangkan wajah teman-temannya saat mendengar kabar itu."
    }
   ]
  },
  {
   "bg": "kelas-sd",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
     "expr": "senang"
    },
    {
     "id": "guru",
     "pos": "kanan",
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Di kelas, kabar Mikayla menyebar lebih cepat daripada pengumuman piket. Awalnya ia hanya bercerita kepada teman sebangku, lima menit kemudian tiga anak sudah mengerumuni mejanya dengan pertanyaan bertubi-tubi."
    },
    {
     "who": "Teman sebangku",
     "text": "Serius kamu tes mendadak? Datang cuma mau lihat terus disuruh hafal tarian? Itu kayak ulangan tapi pakai musik."
    },
    {
     "who": "Mikayla",
     "text": "Iya! Aku juga kaget. Tanganku dingin, terus aku telat sedikit di awal. Tapi aku selesai sampai akhir."
    },
    {
     "who": "Teman sebangku",
     "text": "Terus kamu langsung jadi penari terkenal?"
    },
    {
     "who": "Mikayla",
     "text": "Belum. Aku Kelompok 1. Latihan resmi pertama saja belum mulai. Jadi terkenalnya ditunda dulu."
    },
    {
     "who": "narasi",
     "text": "Teman-temannya tertawa. Ada yang meminta Mikayla mencontohkan gerakan di depan kelas, ada yang bertanya apakah kostumnya nanti berkilau, dan ada yang lebih tertarik pada jajanan dekat sanggar."
    },
    {
     "who": "narasi",
     "text": "Mikayla senang diperhatikan, tetapi juga risih. Ia belum belajar dasar apa pun secara resmi, jadi menari di antara meja kelas terasa seperti berpura-pura tahu lebih banyak daripada yang sebenarnya."
    },
    {
     "who": "Guru",
     "text": "Anak-anak, sebentar lagi pelajaran mulai. Mikayla, selamat ya. Nanti kalau sudah belajar dan mau berbagi cerita, Ibu guru senang mendengarnya."
    },
    {
     "who": "Mikayla",
     "text": "Terima kasih, Bu. Saya masih pemula, jadi ceritanya sekarang baru bagian gugupnya saja."
    },
    {
     "who": "narasi",
     "text": "Guru tersenyum dan meminta semua kembali ke tempat duduk. Mikayla membuka buku, tetapi senyumnya belum hilang. Kabar baik yang dibagikan ternyata terasa dua kali lebih ringan."
    },
    {
     "who": "narasi",
     "text": "Namun bisik-bisik masih terdengar dari belakang. Seseorang bilang tari tradisional pasti membosankan, yang lain membela karena pernah melihat pertunjukan Betawi di acara kelurahan."
    },
    {
     "choice": {
      "prompt": "Teman-teman meminta Mikayla menari di kelas sekarang juga. Ia menjawab...",
      "options": [
       {
        "text": "Jujur bahwa ia belum latihan resmi dan akan cerita setelah belajar",
        "arah": "sehat",
        "effects": {
         "mental": 4,
         "kelompok": 2,
         "mood": 3
        },
        "flag": "x01_jujur_pemula",
        "response": [
         {
          "who": "Mikayla",
          "text": "Aku belum latihan resmi, jadi kalau nari sekarang nanti gerakannya karangan semua. Nanti kalau sudah belajar, aku ceritain yang benar."
         },
         {
          "who": "Teman sebangku",
          "text": "Ya sudah, tapi jangan lupa. Aku mau tahu selendangnya bisa melengkung sendiri atau tidak."
         },
         {
          "who": "narasi",
          "text": "Mikayla lega. Mengaku pemula tidak membuat kabar baiknya mengecil, malah membuat teman-temannya makin penasaran dengan cara yang ramah."
         }
        ]
       },
       {
        "text": "Mencoba menari di antara meja demi membuktikan diri",
        "arah": "paksa",
        "effects": {
         "fisik": -3,
         "stres": 5,
         "mental": -3
        },
        "flag": "x01_nari_kelas",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla berdiri dan mencoba mengingat urutan tes kemarin. Ruang antar meja sempit, tas seseorang menghalangi kaki, dan ia berhenti di tengah dengan wajah panas."
         },
         {
          "who": "Teman sebangku",
          "text": "Eh, hati-hati. Kamu hampir nari sama tas aku."
         },
         {
          "who": "narasi",
          "text": "Tidak ada yang mengejek keras-keras, tetapi Mikayla sadar membuktikan diri di tempat yang salah hanya membuat dirinya tidak nyaman."
         }
        ]
       },
       {
        "text": "Tersinggung pada komentar membosankan dan membalas ketus",
        "arah": "konflik",
        "effects": {
         "mental": -4,
         "mood": -4,
         "kelompok": -3
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Kalau tidak tahu, tidak usah bilang membosankan. Kamu saja belum pernah lihat dari dekat."
         },
         {
          "who": "narasi",
          "text": "Suasana meja itu mendadak canggung. Mikayla memang membela hal yang ia sukai, tetapi nada ketusnya membuat teman yang lain ikut diam."
         },
         {
          "who": "Guru",
          "text": "Sudah, kita dengarkan pendapat dengan sopan. Mikayla, kamu juga jawabnya pelan-pelan ya."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Menjelang istirahat, perut Mikayla berbunyi lagi di tengah pelajaran yang sunyi. Teman sebangkunya menahan tawa, dan Mikayla pura-pura sibuk menulis agar tidak ikut tertawa.",
     "jika": "x01_sarapan_tergesa"
    },
    {
     "who": "narasi",
     "text": "Pelajaran berjalan seperti biasa: soal cerita matematika, penghapus yang berpindah tangan, dan kipas kelas yang berderit. Dunia sekolah tidak berhenti, dan Mikayla mulai menyukai kenyataan itu."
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
     "id": "penjual",
     "pos": "kanan",
     "expr": "senang"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Saat istirahat, kantin sekolah penuh suara sendok, plastik es, dan anak-anak yang menyebut pesanan seperti juru lelang. Mikayla membawa kotak bekal birunya dan mencari tempat duduk yang tidak terlalu panas."
    },
    {
     "who": "Teman sebangku",
     "text": "Bekalmu apa hari ini? Punyaku nasi sama telur. Telurnya bentuknya agak mirip peta Indonesia, tapi enak."
    },
    {
     "who": "Mikayla",
     "text": "Ayam suwir sama semangka. Semangkanya jabatan penting, kata Ibuku."
    },
    {
     "who": "narasi",
     "text": "Mereka makan sambil bertukar cerita. Mikayla menikmati semangka dingin itu pelan-pelan, lalu melihat uang saku di saku tas. Bekal sudah cukup, tetapi jajanan kantin tetap memanggil dengan sangat sopan dan menggoda."
    },
    {
     "who": "narasi",
     "text": "Ada es teh, roti cokelat, kerupuk, buah potong, dan kue cubit yang wanginya sampai ke meja. Mikayla menghitung uangnya dua kali, seperti bendahara kecil yang baru dilantik."
    },
    {
     "who": "Ibu kantin",
     "text": "Mau jajan apa, Nak? Kue cubitnya baru matang. Kalau mau yang segar, buah potong juga ada."
    },
    {
     "who": "Mikayla",
     "text": "Aku lagi mikir, Bu. Uangku cukup, tapi aku juga mau nabung buat botol minum baru. Botol lamaku tutupnya sudah agak drama."
    },
    {
     "who": "Teman sebangku",
     "text": "Tutup botol bisa drama?"
    },
    {
     "who": "Mikayla",
     "text": "Bisa. Kadang rapat banget, kadang bocor di tas. Dia tidak konsisten."
    },
    {
     "who": "narasi",
     "text": "Temannya tertawa sampai harus minum. Mikayla menatap etalase lagi. Jajan bukan musuh, tabungan juga bukan kewajiban yang menyiksa; ia hanya perlu memilih dengan sadar."
    },
    {
     "who": "narasi",
     "text": "Ia teringat pesan Ibu pagi tadi: uang saku boleh untuk jajan kecil atau ditabung, asal tidak pulang kehausan. Pesan sederhana itu sekarang terasa seperti soal matematika yang bisa dimakan."
    },
    {
     "choice": {
      "prompt": "Uang saku di tangan, bekal sudah dimakan. Mikayla memutuskan...",
      "options": [
       {
        "text": "Membeli jajan kecil yang ia suka dan menyisihkan sisanya",
        "arah": "sehat",
        "effects": {
         "mood": 5,
         "kenyang": 3,
         "fokus": 3
        },
        "flag": "x01_jajan_bijak",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla membeli kue cubit porsi kecil dan menyisihkan sisa uangnya di saku khusus. Kue hangat itu manis, lembut, dan terasa lebih enak karena ia memilihnya tanpa panik."
         },
         {
          "who": "Mikayla",
          "text": "Jajan dapat, tabungan tetap hidup. Aku hebat juga mengatur negara kecil ini."
         },
         {
          "who": "Teman sebangku",
          "text": "Negara kue cubit. Ibu kotanya kantin."
         }
        ]
       },
       {
        "text": "Menghabiskan semua uang saku untuk banyak jajan sekaligus",
        "arah": "abaikan",
        "effects": {
         "kenyang": 5,
         "stres": 4,
         "mood": -2
        },
        "flag": "x01_uang_habis",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla kembali ke meja membawa roti, kerupuk, dan es sekaligus. Semuanya enak, tetapi perutnya cepat penuh dan uang sakunya habis sebelum tengah hari."
         },
         {
          "who": "Teman sebangku",
          "text": "Kamu mau buka warung di meja ini?"
         },
         {
          "who": "Mikayla",
          "text": "Tidak. Aku cuma... terlalu semangat merayakan. Besok aku hitung dulu deh."
         }
        ]
       },
       {
        "text": "Membeli buah potong dan berbagi dengan teman sebangku",
        "arah": "sehat",
        "effects": {
         "mood": 3,
         "mental": 3,
         "kelompok": 3
        },
        "flag": "x01_berbagi_jajan",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla memilih buah potong dan menawarkannya kepada temannya. Mereka bergantian mengambil pepaya dan melon sambil membahas apakah biji semangka bisa ditanam di pot kelas."
         },
         {
          "who": "Teman sebangku",
          "text": "Kalau tumbuh, kita kasih nama Semangka Kelompok 1."
         },
         {
          "who": "Mikayla",
          "text": "Jangan. Nanti dia merasa tertekan harus latihan juga."
         }
        ]
       }
      ]
     }
    },
    {
     "minigame": "jajan",
     "title": "Uang Saku dan Jajanan Kantin",
     "difficulty": 1
    },
    {
     "who": "narasi",
     "text": "Bel masuk berbunyi ketika Mikayla baru saja membuang bungkus jajanan ke tempat sampah. Ia berlari kecil kembali ke kelas, kenyang dan sedikit bangga karena hari biasa pun ternyata penuh keputusan."
    }
   ]
  },
  {
   "bg": "kelas-sd",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "tengah",
     "expr": "netral"
    },
    {
     "id": "guru",
     "pos": "kanan",
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Sore pelajaran terasa lebih panjang. Kipas kelas berputar malas, tulisan di papan bertambah, dan Mikayla harus melawan kantuk yang datang sesudah makan siang."
    },
    {
     "who": "Guru",
     "text": "Tugas di rumah halaman tiga puluh dua, nomor satu sampai lima. Kerjakan sendiri dulu, kalau sulit baru tanya orang tua."
    },
    {
     "who": "narasi",
     "text": "Mikayla mencatat tugas itu di buku penghubung. Dulu ia kadang hanya mengandalkan ingatan, lalu panik di rumah. Sekarang ada jadwal sanggar yang menunggu, jadi ia ingin urusan sekolah tidak menumpuk."
    },
    {
     "who": "Teman sebangku",
     "text": "Nanti kalau kamu sudah latihan tari, PR tetap dikerjakan?"
    },
    {
     "who": "Mikayla",
     "text": "Tetap. Kak Lia belum bilang apa-apa, tapi Ibuku pasti bilang tari bukan alasan lupa PR. Aku sudah bisa dengar suaranya dari sekarang."
    },
    {
     "who": "narasi",
     "text": "Temannya menirukan suara orang dewasa yang bijak, dan mereka tertawa pelan sampai guru menoleh. Mikayla cepat-cepat menunduk ke buku, pura-pura sangat tertarik pada soal nomor tiga."
    },
    {
     "who": "narasi",
     "text": "Soal itu tentang keranjang jeruk. Mikayla membayangkan jeruk-jeruknya berbaris seperti kelompok tari, lalu menyadari bayangan itu tidak membantu menghitung. Ia kembali membaca soal dari awal."
    },
    {
     "who": "narasi",
     "text": "Ada rasa bangga kecil ketika ia berhasil menjawab tanpa melamun terlalu lama. Menjadi penari baru tidak membuatnya otomatis rajin, tetapi ia ingin membuktikan jadwal baru bisa dijalani."
    },
    {
     "who": "Guru",
     "text": "Mikayla, tulisanmu hari ini rapi. Pertahankan ya, jangan hanya rapi waktu lagi senang."
    },
    {
     "who": "Mikayla",
     "text": "Siap, Bu. Saya usahakan rapi juga waktu ngantuk. Walaupun ngantuknya suka menang."
    },
    {
     "who": "narasi",
     "text": "Kelas tertawa kecil. Mikayla ikut tersenyum, lalu menguap tepat pada saat yang salah. Bahkan guru pun harus menahan senyum melihat kejujuran tubuhnya."
    },
    {
     "choice": {
      "prompt": "PR dicatat, kantuk datang. Di sisa pelajaran Mikayla...",
      "options": [
       {
        "text": "Minum air, duduk tegak, dan menyelesaikan catatan pelajaran",
        "arah": "sehat",
        "effects": {
         "fokus": 5,
         "mental": 3,
         "stamina": 2
        },
        "flag": "x01_catat_pr",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla minum beberapa teguk dan membetulkan duduknya. Kantuknya tidak hilang ajaib, tetapi ia bisa mengikuti penjelasan sampai bel pulang."
         },
         {
          "who": "Mikayla",
          "text": "Air putih memang tidak seru, tapi dia bekerja dengan baik."
         },
         {
          "who": "narasi",
          "text": "Ia menandai halaman PR dengan pembatas kertas. Hal kecil itu akan menyelamatkannya dari acara mencari-cari di rumah nanti."
         }
        ]
       },
       {
        "text": "Melamun tentang sanggar dan melewatkan penjelasan guru",
        "arah": "abaikan",
        "effects": {
         "fokus": -5,
         "stres": 4
        },
        "flag": "x01_lupa_detail_pr",
        "response": [
         {
          "who": "narasi",
          "text": "Di kepala Mikayla, cermin sanggar jauh lebih menarik daripada keranjang jeruk. Ketika sadar, guru sudah pindah ke soal berikutnya dan ia kehilangan satu langkah penting."
         },
         {
          "who": "Teman sebangku",
          "text": "Kamu melamun ya? Wajahmu kayak lagi dengar musik yang kami tidak dengar."
         },
         {
          "who": "Mikayla",
          "text": "Iya. Musiknya bagus, tapi PR-nya jadi misteri."
         }
        ]
       },
       {
        "text": "Memaksa diri mengerjakan PR di kelas sekaligus mendengarkan guru",
        "arah": "paksa",
        "effects": {
         "stres": 6,
         "stamina": -4,
         "mental": -2
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mencoba dua hal sekaligus dan tidak menyelesaikan keduanya dengan baik. Catatannya berantakan, PR-nya baru setengah, kepalanya terasa penuh."
         },
         {
          "who": "Guru",
          "text": "Satu-satu, Mikayla. Cepat itu bagus kalau kamu tahu sedang mengerjakan apa."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk malu. Pelajaran tentang satu-satu itu sepertinya akan sering ia dengar, di sekolah maupun di sanggar."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Bel pulang akhirnya berbunyi. Anak-anak berhamburan keluar seperti air dari botol yang tutupnya dibuka, dan Mikayla berjalan menuju gerbang sambil memeluk kabar baiknya seharian."
    }
   ]
  },
  {
   "bg": "warung",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
     "expr": "netral"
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
     "text": "Beberapa hari kemudian, sepulang sekolah, Chevyta mengajak Mikayla mampir ke warung dekat rumah. Mereka butuh ikat rambut, tisu, dan mungkin botol minum yang tutupnya tidak lagi suka membuat kejutan."
    },
    {
     "who": "Bapak warung",
     "text": "Wah, ini penari baru yang diceritakan ibumu? Katanya datang cuma mau lihat, pulang-pulang diterima."
    },
    {
     "who": "Mikayla",
     "text": "Iya, Pak. Tapi saya belum latihan resmi. Jadi sekarang saya masih penari edisi menunggu."
    },
    {
     "who": "narasi",
     "text": "Bapak warung tertawa dan menunjukkan beberapa botol. Ada yang bergambar bintang, ada yang polos biru, ada pula yang terlalu besar sampai Mikayla merasa seperti membawa galon mini."
    },
    {
     "who": "Chevyta",
     "text": "Pilih yang nyaman dibawa dan gampang dicuci. Bukan yang paling ramai gambarnya lalu bocor di tas."
    },
    {
     "who": "Mikayla",
     "text": "Tapi bintang-bintangnya bagus, Bu. Kalau aku minum, rasanya kayak lagi di panggung."
    },
    {
     "who": "Chevyta",
     "text": "Panggung yang bocor tetap bocor, Kayla."
    },
    {
     "who": "narasi",
     "text": "Mereka menguji tutup botol satu per satu. Mikayla membuka dan menutup dengan serius, seolah sedang mengikuti tes kedua dalam hidupnya, kali ini tes peralatan."
    },
    {
     "who": "narasi",
     "text": "Di rak jajanan ada biskuit dan susu kotak. Perut Mikayla belum lapar berat, tetapi jalan pulang terasa panjang dan sore Jakarta panas. Chevyta membiarkannya memilih satu camilan kecil."
    },
    {
     "who": "narasi",
     "text": "Mikayla teringat uang sakunya yang habis di kantin tempo hari. Kali ini ia menghitung dulu sebelum menunjuk jajanan, dan Ibu pura-pura tidak memperhatikan kemajuannya.",
     "jika": "x01_uang_habis"
    },
    {
     "who": "narasi",
     "text": "Ikat rambut hitam dan cokelat masuk ke kantong belanja. Hal-hal kecil itu membuat latihan pertama terasa makin nyata, seperti potongan gambar yang perlahan lengkap."
    },
    {
     "choice": {
      "prompt": "Di warung, Mikayla harus memilih botol dan camilan. Ia...",
      "options": [
       {
        "text": "Memilih botol yang rapat dan nyaman, lalu camilan secukupnya",
        "arah": "sehat",
        "effects": {
         "hidrasi": 5,
         "ibu": 3,
         "mood": 4
        },
        "flag": "x01_botol_baru",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla memilih botol biru dengan bintang kecil dan tutup yang rapat. Ia mengambil susu kotak satu, bukan tiga, lalu tersenyum puas pada keputusannya sendiri."
         },
         {
          "who": "Mikayla",
          "text": "Bintangnya ada, bocornya tidak. Ini namanya kompromi, Bu."
         },
         {
          "who": "Chevyta",
          "text": "Kamu belajar kata itu dari mana? Bagus, pertahankan komprominya."
         }
        ]
       },
       {
        "text": "Merajuk ingin botol paling mahal dan banyak jajanan",
        "arah": "konflik",
        "effects": {
         "ibu": -4,
         "stres": 5,
         "mood": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menunjuk botol paling besar dan beberapa jajanan sekaligus. Ketika Ibu menolak dengan tenang, bibirnya langsung maju beberapa sentimeter."
         },
         {
          "who": "Chevyta",
          "text": "Kita beli yang kamu butuhkan. Kalau semua keinginan dituruti hari ini, besok kamu bingung sendiri membawanya."
         },
         {
          "who": "narasi",
          "text": "Ia tahu Ibu benar, tetapi rasa kecewa tetap menempel sampai mereka keluar warung. Hari istimewa ternyata tidak menghapus aturan belanja."
         }
        ]
       },
       {
        "text": "Mengambil botol pertama tanpa mengecek tutupnya",
        "arah": "abaikan",
        "effects": {
         "hidrasi": -4,
         "fokus": -3
        },
        "flag": "x01_botol_asal",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla memilih karena warnanya saja dan tidak mencoba tutupnya. Di rumah nanti, tutup itu ternyata keras sekali sampai ia harus minta bantuan Ibu."
         },
         {
          "who": "Mikayla",
          "text": "Botol ini menjaga airnya terlalu semangat."
         },
         {
          "who": "Chevyta",
          "text": "Makanya tadi Ibu bilang cek dulu. Besok kita latih membuka tanpa drama."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Mereka pulang melewati jalan yang mulai teduh. Mikayla memeluk kantong belanja seperti membawa perlengkapan ekspedisi, padahal isinya hanya botol, ikat rambut, tisu, dan camilan."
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
     "text": "Malam itu meja ruang keluarga berubah menjadi markas perencanaan. Ada kalender, jadwal sekolah, jadwal sanggar, dan kertas kosong yang oleh Chevyta diberi judul jadwal kita, bukan jadwal Mikayla saja."
    },
    {
     "who": "Chevyta",
     "text": "Kita lihat sama-sama. Sekolah pagi, PR sore atau malam, latihan di hari ini, istirahat juga harus ada. Istirahat bukan sisa waktu, dia bagian jadwal."
    },
    {
     "who": "Mikayla",
     "text": "Istirahat dapat kotak sendiri? Keren. Biasanya dia cuma nyempil kalau aku sudah capek."
    },
    {
     "who": "narasi",
     "text": "Chevyta menulis dengan spidol warna-warni. Mikayla bertugas menempel stiker kecil pada hari latihan, tugas yang ia jalani dengan keseriusan pejabat negara."
    },
    {
     "who": "narasi",
     "text": "Mereka membahas jam berangkat, makan sebelum latihan, dan kapan pakaian disiapkan. Mikayla baru sadar satu kegiatan baru bisa menggeser banyak hal kecil di rumah."
    },
    {
     "who": "Mikayla",
     "text": "Kalau ada ulangan besoknya latihan, bagaimana?"
    },
    {
     "who": "Chevyta",
     "text": "Kita belajar lebih awal, tidur cukup, dan kalau memang terlalu capek kita bicara baik-baik dengan Kak Lia. Bukan menghilang tanpa kabar."
    },
    {
     "who": "Mikayla",
     "text": "Kalau aku mau main sama teman?"
    },
    {
     "who": "Chevyta",
     "text": "Boleh. Hidupmu bukan cuma sekolah dan sanggar. Kita atur supaya tidak semuanya ditumpuk di satu hari."
    },
    {
     "who": "narasi",
     "text": "Jawaban itu melegakan. Mikayla sempat takut menjadi penari berarti tidak boleh lagi jadi anak biasa yang tertawa, jajan, dan bermain. Ternyata jadwal yang baik justru menjaga semuanya."
    },
    {
     "who": "narasi",
     "text": "Chevyta juga menulis waktu untuk dirinya sendiri mengurus pekerjaan dan beristirahat. Mikayla menatap kotak itu lama, baru paham Ibu pun bisa lelah dan butuh jeda."
    },
    {
     "who": "narasi",
     "text": "Karena Mikayla sudah menawarkan menyiapkan barang sendiri, Ibu menulis tugas kecil itu di jadwal. Melihat namanya tercantum sebagai penanggung jawab botol membuatnya tersenyum bangga.",
     "jika": "x01_pikirkan_ibu"
    },
    {
     "choice": {
      "prompt": "Jadwal keluarga disusun di meja. Mikayla ikut dengan cara...",
      "options": [
       {
        "text": "Mengusulkan jam PR dan istirahat yang realistis untuk dirinya",
        "arah": "sehat",
        "effects": {
         "ibu": 4,
         "mental": 4,
         "fokus": 4
        },
        "flag": "x01_jadwal_bersama",
        "response": [
         {
          "who": "Mikayla",
          "text": "PR jangan terlalu malam, Bu. Aku kalau sudah ngantuk tulisannya miring semua. Sore sesudah mandi saja, terus malam bisa santai."
         },
         {
          "who": "Chevyta",
          "text": "Setuju. Kamu tahu badanmu sendiri, itu bagus."
         },
         {
          "who": "narasi",
          "text": "Jadwal itu terasa seperti milik mereka berdua, bukan perintah yang jatuh dari langit. Mikayla menempel stiker terakhir dengan hati-hati."
         }
        ]
       },
       {
        "text": "Ingin mengisi semua hari kosong dengan latihan sendiri",
        "arah": "paksa",
        "effects": {
         "stres": 6,
         "stamina": -4,
         "motivasi": 3
        },
        "flag": "x01_jadwal_penuh",
        "response": [
         {
          "who": "Mikayla",
          "text": "Hari kosongnya isi latihan di rumah saja, Bu. Biar aku cepat bisa. Setiap hari juga tidak apa-apa."
         },
         {
          "who": "Chevyta",
          "text": "Tidak. Kamu belum latihan resmi, badanmu juga butuh main dan istirahat. Cepat bukan berarti setiap menit diisi."
         },
         {
          "who": "narasi",
          "text": "Mikayla cemberut sedikit, tetapi kotak istirahat di kalender tetap tidak dihapus Ibu. Kelak ia akan berterima kasih, walau tidak malam itu."
         }
        ]
       },
       {
        "text": "Hanya menempel stiker dan tidak mendengarkan penjelasan jadwal",
        "arah": "abaikan",
        "effects": {
         "fokus": -4,
         "ibu": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla sibuk memilih stiker paling lucu sampai melewatkan pembahasan jam berangkat. Kalendernya cantik, tetapi kepalanya belum tentu hafal isinya."
         },
         {
          "who": "Chevyta",
          "text": "Stikernya bagus. Sekarang coba sebutkan kita berangkat jam berapa?"
         },
         {
          "who": "Mikayla",
          "text": "Jam... yang ada stiker bintangnya?"
         }
        ]
       }
      ]
     }
    },
    {
     "minigame": "jadwal",
     "title": "Menyusun Jadwal Kita",
     "difficulty": 1
    },
    {
     "who": "narasi",
     "text": "Kalender baru ditempel di dekat pintu kamar. Mikayla memandangnya sebelum tidur, merasa hari-hari menunggu latihan pertama kini punya bentuk, bukan hanya rasa tidak sabar."
    }
   ]
  },
  {
   "bg": "kamar",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "tengah",
     "expr": "tekad"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Sehari sebelum latihan resmi pertama, kamar Mikayla menjadi tempat persiapan yang sangat serius. Pakaian latihan dilipat, dibuka lagi, dilipat lagi, sampai lipatannya mungkin hafal jalan pulang sendiri."
    },
    {
     "who": "narasi",
     "text": "Ia menyiapkan kaus yang nyaman, celana panjang yang tidak mengganggu gerak, handuk kecil, ikat rambut cadangan, dan botol minum. Semuanya ditaruh berderet seperti pasukan kecil yang menunggu perintah."
    },
    {
     "who": "Mikayla",
     "text": "Pakaian, ada. Botol, ada. Handuk, ada. Keberanian... lagi dicari."
    },
    {
     "who": "narasi",
     "text": "Ia tertawa sendiri, lalu duduk di lantai. Gugupnya datang bergelombang: sebentar bangga, sebentar takut salah, sebentar membayangkan Kak Lia mengoreksi bahunya di depan semua orang."
    },
    {
     "who": "narasi",
     "text": "Rani dan Salsa belum ia kenal dekat. Ia hanya tahu Rani lucu dan sanggar punya cermin besar yang tidak bisa diajak berbohong. Besok ia akan berdiri di barisan sungguhan, bukan lagi menonton dari pinggir."
    },
    {
     "who": "Chevyta",
     "text": "Barangmu sudah siap? Ibu lihat kamarmu seperti toko peralatan tari yang baru buka."
    },
    {
     "who": "Mikayla",
     "text": "Siap, Bu. Tapi kalau besok aku salah terus bagaimana? Kalau Kak Lia menyesal menerimaku?"
    },
    {
     "who": "Chevyta",
     "text": "Kak Lia menerimamu karena melihat kamu mau mencoba dan memperbaiki diri. Salah di latihan pertama itu bukan berita besar, itu memang gunanya latihan."
    },
    {
     "who": "narasi",
     "text": "Chevyta duduk di tepi tempat tidur. Ia tidak bilang semua akan mudah, dan Mikayla menghargai itu. Ibu hanya bilang mereka akan menjalaninya satu hari pada satu waktu."
    },
    {
     "who": "narasi",
     "text": "Di luar, suara motor lewat dan tetangga menyiram tanaman. Sore biasa itu terasa penting hanya bagi satu anak di kamar kecil, dan itu sudah cukup."
    },
    {
     "who": "Mikayla",
     "text": "Bu, aku senang. Takut juga. Bisa dua-duanya sekaligus ya?"
    },
    {
     "who": "Chevyta",
     "text": "Bisa. Orang sering begitu sebelum mulai hal yang penting."
    },
    {
     "choice": {
      "prompt": "Malam persiapan membuat Mikayla gelisah. Ia memilih...",
      "options": [
       {
        "text": "Mengecek barang sekali lagi lalu mandi dan bersantai",
        "arah": "sehat",
        "effects": {
         "mental": 4,
         "mood": 4,
         "tidur": 4
        },
        "flag": "x01_siap_tenang",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mengecek daftarnya satu kali, bukan sepuluh kali, lalu menutup tas latihan. Ia mandi, makan malam, dan membiarkan kepalanya beristirahat dari bayangan besok."
         },
         {
          "who": "Mikayla",
          "text": "Tasnya sudah siap. Kalau aku buka lagi, nanti dia yang gugup."
         },
         {
          "who": "narasi",
          "text": "Chevyta tertawa dari pintu. Ketenangan kecil itu menular, dan sore berjalan lebih lembut."
         }
        ]
       },
       {
        "text": "Mengulang gerakan tes berkali-kali di kamar sampai lelah",
        "arah": "paksa",
        "effects": {
         "stamina": -6,
         "stres": 6,
         "tidur": -4
        },
        "flag": "x01_latihan_malam_sendiri",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mengulang urutan yang ia ingat sampai napasnya cepat dan kakinya pegal. Bukannya yakin, ia malah makin ragu pada bagian tengah."
         },
         {
          "who": "Chevyta",
          "text": "Kayla, berhenti. Besok kamu belajar dengan pelatih. Malam ini badanmu butuh istirahat, bukan ujian tambahan."
         },
         {
          "who": "narasi",
          "text": "Ia berhenti dengan enggan. Keinginan membuktikan diri itu kuat, tetapi tubuhnya jelas sudah meminta jeda."
         }
        ]
       },
       {
        "text": "Menunda persiapan dan bermain sampai Ibu mengingatkan berkali-kali",
        "arah": "abaikan",
        "effects": {
         "stres": 5,
         "fokus": -4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla bilang sebentar lagi sampai sebentar itu menjadi satu jam. Ketika akhirnya menyiapkan tas, ia terburu-buru dan hampir lupa handuk kecil."
         },
         {
          "who": "Chevyta",
          "text": "Ini yang Ibu maksud jadwal. Bukan buat mengekang kamu, tapi supaya malam tidak jadi panik."
         },
         {
          "who": "narasi",
          "text": "Mikayla mengangguk sambil menguap. Pelajaran itu masuk, walau lewat jalan yang melelahkan."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Botol biru berbintang kecil berdiri di samping tas, sudah dicuci dan siap diisi besok. Mikayla menyentuh tutupnya sekali lagi, memastikan kompromi mereka tetap rapat.",
     "jika": "x01_botol_baru"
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
     "text": "Makan malam hari itu sederhana: nasi, sop ayam, wortel, kentang, dan kerupuk. Mikayla makan lebih pelan dari biasanya karena pikirannya terus melompat ke besok sore."
    },
    {
     "who": "Chevyta",
     "text": "Sopnya jangan cuma ditatap. Dia tidak akan memberi tahu gerakan tari, tapi dia bisa bikin kamu kenyang."
    },
    {
     "who": "Mikayla",
     "text": "Aku lagi mikir, Bu. Besok aku harus datang lebih awal tidak? Kalau terlalu awal, aku kelihatan terlalu semangat. Kalau pas, takut terlambat."
    },
    {
     "who": "Chevyta",
     "text": "Kita datang cukup awal buat bernapas dan siap-siap. Terlalu semangat itu bukan pelanggaran."
    },
    {
     "who": "narasi",
     "text": "Mikayla mengangguk dan menyendok sopnya. Hangat kuah itu menenangkan perut yang sejak sore terasa penuh kupu-kupu. Ia bahkan mengambil wortel tanpa negosiasi panjang."
    },
    {
     "who": "narasi",
     "text": "Chevyta bercerita tentang hari pertamanya bekerja dulu, bagaimana ia juga gugup dan salah menyebut nama orang. Mikayla mendengarkan dengan mata lebar, senang mengetahui Ibu pun pernah jadi pemula."
    },
    {
     "who": "Mikayla",
     "text": "Ibu pernah salah juga?"
    },
    {
     "who": "Chevyta",
     "text": "Sering. Bedanya orang dewasa kadang lebih pandai pura-pura tenang. Tapi belajar tetap belajar, umur berapa pun."
    },
    {
     "who": "narasi",
     "text": "Kalimat itu tinggal di kepala Mikayla. Besok ia tidak harus terlihat sudah bisa; ia hanya harus datang, mendengarkan, dan mau mencoba lagi kalau salah."
    },
    {
     "who": "narasi",
     "text": "Sesudah makan, ia membantu membereskan meja. Gerakan membawa piring ke wastafel ia lakukan hati-hati sekali, seolah sedang melatih keseimbangan versi dapur."
    },
    {
     "who": "Chevyta",
     "text": "Jangan menari sambil bawa piring, Kayla."
    },
    {
     "who": "Mikayla",
     "text": "Ini bukan nari, Bu. Ini jalan anggun menuju wastafel."
    },
    {
     "choice": {
      "prompt": "Di meja makan, gugup Mikayla muncul lagi. Ia...",
      "options": [
       {
        "text": "Mengaku gugup dan mendengarkan cerita Ibu jadi pemula",
        "arah": "sehat",
        "effects": {
         "ibu": 4,
         "mental": 4,
         "kenyang": 5
        },
        "flag": "x01_cerita_gugup",
        "response": [
         {
          "who": "Mikayla",
          "text": "Aku gugup, Bu. Tapi dengar Ibu pernah salah juga bikin aku agak tenang. Sedikit. Lumayan."
         },
         {
          "who": "Chevyta",
          "text": "Gugup boleh ikut, asal tidak menyetir. Besok kita berangkat sama-sama."
         },
         {
          "who": "narasi",
          "text": "Mikayla tersenyum. Kupu-kupu di perutnya tidak hilang, tetapi sekarang mereka terbang lebih teratur."
         }
        ]
       },
       {
        "text": "Menjawab pendek-pendek karena kesal ditanya terus",
        "arah": "konflik",
        "effects": {
         "ibu": -4,
         "mood": -4,
         "stres": 4
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Iya. Tahu. Besok. Sudah, Bu, aku tahu."
         },
         {
          "who": "narasi",
          "text": "Chevyta berhenti bertanya dan melanjutkan makan dalam diam. Mikayla langsung merasa tidak enak, karena Ibu sebenarnya hanya ingin membantu."
         },
         {
          "who": "Chevyta",
          "text": "Kalau kamu butuh diam, bilang saja. Ibu bisa diam tanpa kamu harus ketus."
         }
        ]
       },
       {
        "text": "Hampir tidak makan karena terus membayangkan besok",
        "arah": "abaikan",
        "effects": {
         "kenyang": -4,
         "tidur": -3,
         "stres": 4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mengaduk sopnya sampai dingin. Ia bilang sudah kenyang, padahal perutnya kosong dan kepalanya penuh."
         },
         {
          "who": "Chevyta",
          "text": "Makan sedikit lagi ya. Besok sekolah tetap jalan, latihan juga. Badanmu tidak bisa berangkat pakai lamunan."
         },
         {
          "who": "narasi",
          "text": "Ia akhirnya menghabiskan setengah porsi. Tidak ideal, tetapi lebih baik daripada tidak sama sekali."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Malam makin larut. Tas latihan menunggu di dekat pintu kamar, kalender menempel rapi, dan rumah perlahan sunyi seperti panggung sebelum lampu dinyalakan."
    }
   ]
  },
  {
   "bg": "kamar",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "tengah",
     "expr": "senang"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Sebelum tidur, Mikayla membuka buku kecil dan menulis tanggal besok dengan huruf besar. Di bawahnya ia menulis tiga kata: datang, dengarkan, coba. Ia menatapnya, lalu menambahkan satu kata lagi: minum."
    },
    {
     "who": "Mikayla",
     "text": "Minum penting. Kak Lia pasti setuju. Rani juga, mungkin sambil menyalahkan lantai."
    },
    {
     "who": "narasi",
     "text": "Ia tertawa pelan sendirian. Membayangkan Rani membuat sanggar terasa tidak terlalu menakutkan. Di sana ada anak-anak yang bercanda, haus, dan salah putar, bukan patung penari sempurna."
    },
    {
     "who": "narasi",
     "text": "Jadwal yang ia susun bersama Ibu tergantung di dekat pintu. Kotak istirahat, PR, dan latihan berdampingan dengan rapi, seperti janji bahwa hidupnya tidak harus memilih satu hal saja.",
     "jika": "x01_jadwal_bersama"
    },
    {
     "who": "narasi",
     "text": "Kakinya masih sedikit pegal karena mengulang gerakan di kamar. Mikayla meluruskan selimut dan berjanji dalam hati untuk mendengarkan tubuhnya lebih cepat lain kali.",
     "jika": "x01_latihan_malam_sendiri"
    },
    {
     "who": "narasi",
     "text": "Chevyta masuk sebentar untuk mengucapkan selamat malam. Ia tidak memberi pidato besar, hanya membetulkan selimut dan mengingatkan alarm sudah dipasang."
    },
    {
     "who": "Chevyta",
     "text": "Besok sekolah dulu, baru latihan. Tidur yang cukup ya, penari baru."
    },
    {
     "who": "Mikayla",
     "text": "Bu, kalau besok aku senang banget sampai tidak bisa berhenti senyum bagaimana?"
    },
    {
     "who": "Chevyta",
     "text": "Tidak apa-apa. Senyum tidak dilarang di sanggar. Asal tetap dengarkan Kak Lia."
    },
    {
     "who": "narasi",
     "text": "Lampu dimatikan. Dalam gelap, Mikayla membayangkan cermin besar, lantai kayu, dan barisan Kelompok 1 yang belum ia kenal. Bayangan itu tidak lagi hanya menakutkan; ada rasa ingin tahu yang hangat di dalamnya."
    },
    {
     "who": "narasi",
     "text": "Ia belum menjalani latihan resmi pertama. Ia belum tahu berdiri saja bisa dikoreksi, pemanasan bisa membosankan, dan teman baru bisa membawa jepit cadangan seperti petugas darurat."
    },
    {
     "who": "narasi",
     "text": "Malam itu yang ia punya adalah tas yang siap, perut yang cukup kenyang, jadwal keluarga, dan keberanian kecil yang terus tumbuh. Mikayla memejamkan mata, menunggu besok dengan senyum yang tidak bisa ia sembunyikan."
    },
    {
     "choice": {
      "prompt": "Lampu kamar sudah mati. Terakhir sebelum tidur, Mikayla...",
      "options": [
       {
        "text": "Bernapas pelan dan membiarkan dirinya tidur",
        "arah": "sehat",
        "effects": {
         "tidur": 7,
         "mental": 4,
         "mood": 4
        },
        "flag": "x01_tidur_nyenyak",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menarik napas pelan, menghembuskannya, dan membiarkan bayangan sanggar memudar. Tidurnya nyenyak, tanpa mimpi yang menuntutnya sempurna."
         },
         {
          "who": "Mikayla",
          "text": "Besok mulai. Pelan-pelan saja."
         },
         {
          "who": "narasi",
          "text": "Di luar jendela Jakarta tetap berbunyi pelan. Di dalam kamar, seorang anak kelas empat tidur dengan jadwal baru dan hati yang penuh."
         }
        ]
       },
       {
        "text": "Mengulang urutan gerakan di kepala sampai larut",
        "arah": "paksa",
        "effects": {
         "tidur": -6,
         "stres": 5,
         "stamina": -4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mengulang urutan tes itu berkali-kali dalam gelap sampai kepalanya lelah. Ia baru tertidur ketika malam sudah jauh, dengan bahu yang masih tegang."
         },
         {
          "who": "Mikayla",
          "text": "Sekali lagi saja. Terus tidur. Mungkin dua kali lagi."
         },
         {
          "who": "narasi",
          "text": "Besok ia akan tetap berangkat, tetapi kantuk akan ikut sebagai anggota kelompok yang tidak diundang."
         }
        ]
       },
       {
        "text": "Bermain diam-diam di tempat tidur sampai mengantuk berat",
        "arah": "abaikan",
        "effects": {
         "tidur": -4,
         "mood": -2
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla membuka buku cerita dengan senter kecil dan membaca lebih lama dari rencana. Ceritanya seru, tetapi jam tidur tidak bisa ditawar seperti harga di pasar."
         },
         {
          "who": "Mikayla",
          "text": "Satu halaman lagi tidak akan ketahuan."
         },
         {
          "who": "narasi",
          "text": "Yang ketahuan adalah matanya sendiri besok pagi. Untung alarm dan Ibu sama-sama tidak mudah menyerah."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Hari-hari menunggu itu akhirnya selesai. Besok, untuk pertama kalinya, Mikayla akan masuk sanggar bukan sebagai anak yang hanya melihat, melainkan sebagai anggota Kelompok 1 yang siap belajar dari dasar."
    }
   ]
  }
 ]
},
{
 "id": "x02",
 "insertAfter": 2,
 "fase": "Kelas 4 SD",
 "title": "Barisan yang Lebih Cepat",
 "subtitle": "Kelompok 2 Mahir — pantas atau hanya kebetulan?",
 "scenes": [
  {
   "bg": "kamar",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "tengah",
     "expr": "senang"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Pagi sesudah naik Kelompok 2 Mahir, Mikayla membuka buku koreksinya sebelum berangkat sekolah. Tulisan huruf besar di halaman baru itu masih ada, lengkap dengan pengingat kecil: pemanasan, napas, dengarkan koreksi, jangan sombong."
    },
    {
     "who": "Mikayla",
     "text": "Kelompok 2 Mahir. Kedengarannya seperti aku sudah bisa semua. Padahal kemarin aku masih bingung bahu sendiri."
    },
    {
     "who": "narasi",
     "text": "Ia membaca pengingat itu dua kali. Rasa bangga dan rasa tidak pantas datang bersamaan, seperti dua tamu yang berebut duduk di kursi yang sama."
    },
    {
     "who": "narasi",
     "text": "Tiga bulan di Kelompok 1 terasa panjang sekaligus sebentar. Ia ingat berdiri saja dikoreksi, pemanasan yang membosankan, dan hari ketika gerakan tengah akhirnya tidak lagi seperti teka-teki."
    },
    {
     "who": "Chevyta",
     "text": "Kayla, sarapan. Buku koreksi tidak bisa dimakan, walau tulisannya bagus."
    },
    {
     "who": "Mikayla",
     "text": "Bu, kalau Kak Lia salah menilai bagaimana? Kalau di Kelompok 2 aku paling lambat?"
    },
    {
     "who": "Chevyta",
     "text": "Mungkin awalnya kamu memang perlu menyesuaikan diri. Itu bukan bukti Kak Lia salah, itu namanya pindah tingkat."
    },
    {
     "who": "narasi",
     "text": "Mikayla mengangguk, walau perutnya tetap bergejolak kecil. Ibu tidak bilang ia pasti paling hebat. Ibu bilang menyesuaikan diri itu wajar, dan itu jauh lebih bisa dipercaya."
    },
    {
     "who": "narasi",
     "text": "Ia memasukkan buku koreksi ke tas latihan, bukan tas sekolah. Hari ini sekolah dulu, latihan mahir pertama nanti sore. Dua dunia itu harus tetap rapi di tas masing-masing."
    },
    {
     "who": "Mikayla",
     "text": "Aku siap. Maksudku, aku siap untuk sarapan dulu. Yang lain menyusul."
    },
    {
     "who": "narasi",
     "text": "Ia turun ke dapur dengan langkah yang sengaja dibuat tegak. Di tangga terakhir ia hampir tersandung sandalnya sendiri, lalu pura-pura itu bagian dari latihan keseimbangan."
    },
    {
     "choice": {
      "prompt": "Hari pertama sebagai Kelompok 2 dimulai dengan rasa campur aduk. Mikayla...",
      "options": [
       {
        "text": "Mengakui gugup dan mengingat proses tiga bulannya",
        "arah": "sehat",
        "effects": {
         "mental": 4,
         "mood": 3,
         "fokus": 3
        },
        "flag": "x02_terima_proses",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mengingat koreksi yang pernah ia terima dan bagaimana ia memperbaikinya sedikit demi sedikit. Kenaikan ini bukan hadiah jatuh dari langit."
         },
         {
          "who": "Mikayla",
          "text": "Aku gugup, tapi aku memang latihan tiga bulan. Itu nyata."
         },
         {
          "who": "narasi",
          "text": "Kalimat itu tidak menghapus takutnya, tetapi memberi takut itu tempat duduk yang lebih kecil."
         }
        ]
       },
       {
        "text": "Berjanji harus langsung sebaik anak mahir paling lama",
        "arah": "paksa",
        "effects": {
         "stres": 6,
         "mental": -3,
         "motivasi": 3
        },
        "flag": "x02_harus_buktikan",
        "response": [
         {
          "who": "Mikayla",
          "text": "Pokoknya sore ini aku tidak boleh kelihatan baru. Aku harus langsung bisa mengikuti semua."
         },
         {
          "who": "Chevyta",
          "text": "Kayla, kamu memang baru di kelompok itu. Pura-pura tidak baru cuma bikin kamu capek sendiri."
         },
         {
          "who": "narasi",
          "text": "Mikayla diam, tetapi janji keras itu masih menempel di kepalanya seperti stiker yang sulit dilepas."
         }
        ]
       },
       {
        "text": "Menghindari pikiran soal latihan sampai lupa mengecek tas",
        "arah": "abaikan",
        "effects": {
         "fokus": -4,
         "stres": 4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla sibuk mengalihkan perhatian sampai tas sekolahnya belum dicek. Untung buku-bukunya sudah disiapkan semalam, walau kotak pensilnya tertinggal di meja."
         },
         {
          "who": "Chevyta",
          "text": "Kotak pensilmu mau ikut sekolah atau jaga rumah?"
         },
         {
          "who": "Mikayla",
          "text": "Ikut. Dia cuma tadi lagi merenung."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Bau nasi goreng dari dapur memanggil lebih keras daripada keraguan. Mikayla memutuskan perut kenyang mungkin tidak menyelesaikan semua, tetapi jelas membantu."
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
     "text": "Sarapan pagi itu nasi goreng telur, irisan timun, dan kerupuk. Chevyta membuatkan teh hangat tawar untuk dirinya dan air putih untuk Mikayla, lalu duduk sebentar sebelum hari mereka benar-benar mulai."
    },
    {
     "who": "Chevyta",
     "text": "Nanti sebelum latihan makan camilan dulu ya. Jangan berangkat dengan perut kosong lalu bilang pusing di tengah barisan."
    },
    {
     "who": "Mikayla",
     "text": "Aku bawa bekal sekolah, terus sore jajan di warung dekat sanggar boleh?"
    },
    {
     "who": "Chevyta",
     "text": "Boleh, yang wajar. Uang sakumu atur sendiri, tapi air minum jangan kalah sama jajanan."
    },
    {
     "who": "narasi",
     "text": "Mikayla mengangguk sambil mengunyah. Ia membayangkan warung dekat sanggar: roti, susu kotak, pisang, dan es teh yang selalu terlihat lebih menggoda saat badan panas."
    },
    {
     "who": "narasi",
     "text": "Chevyta menanyakan PR dan ulangan minggu ini. Jadwal keluarga mereka kini harus digeser sedikit karena jam latihan Kelompok 2 berbeda dari Kelompok 1."
    },
    {
     "who": "Mikayla",
     "text": "PR matematika ada, tapi sedikit. Aku kerjakan sepulang sekolah sebelum latihan. Kalau sesudah latihan, otakku biasanya sudah ikut berputar."
    },
    {
     "who": "Chevyta",
     "text": "Bagus. Kalau tidak selesai, bilang. Jangan ditumpuk sampai malam lalu menangis di depan buku."
    },
    {
     "who": "Mikayla",
     "text": "Aku tidak menangis di depan buku. Aku cuma menatapnya dengan kecewa."
    },
    {
     "who": "narasi",
     "text": "Ibu tertawa. Percakapan biasa itu membuat pagi terasa normal lagi. Mikayla bukan hanya anak yang naik kelompok; ia juga anak yang punya PR, bekal, dan kerupuk yang harus dijaga agar tidak melempem."
    },
    {
     "who": "narasi",
     "text": "Ia menghabiskan sarapan dan mencuci piringnya. Gerakan tangannya di wastafel tanpa sadar mengikuti irama kecil, lalu ia berhenti karena sadar Ibu memperhatikan sambil tersenyum."
    },
    {
     "choice": {
      "prompt": "Jadwal baru dibahas sambil sarapan. Mikayla memilih...",
      "options": [
       {
        "text": "Makan cukup dan merencanakan PR sebelum latihan",
        "arah": "sehat",
        "effects": {
         "kenyang": 7,
         "stamina": 5,
         "ibu": 3,
         "fokus": 3
        },
        "flag": "x02_rencana_hari",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menulis urutan hari ini di buku kecil: sekolah, makan, PR, camilan, latihan, mandi, tidur. Melihatnya tertulis membuat hari terasa bisa dijalani."
         },
         {
          "who": "Mikayla",
          "text": "Ternyata hariku tidak sebesar yang aku takutkan. Cuma banyak kotak kecil."
         },
         {
          "who": "Chevyta",
          "text": "Kotak kecil memang lebih gampang daripada satu kotak raksasa bernama panik."
         }
        ]
       },
       {
        "text": "Makan terburu-buru dan bilang PR bisa kapan saja",
        "arah": "abaikan",
        "effects": {
         "kenyang": -4,
         "fokus": -4,
         "stres": 4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menghabiskan sarapan terlalu cepat dan mengabaikan pembahasan PR. Di kepalanya hanya ada sore nanti, seolah pagi dan siang hanya iklan."
         },
         {
          "who": "Chevyta",
          "text": "PR tidak bisa kapan saja kalau kapan sajanya selalu malam."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk asal. Kalimat Ibu itu akan teringat lagi nanti, tepat ketika buku matematikanya terbuka dan jam latihan mendekat."
         }
        ]
       },
       {
        "text": "Ingin melewatkan camilan agar merasa lebih disiplin",
        "arah": "paksa",
        "effects": {
         "stres": 5,
         "stamina": -3,
         "mental": -2
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Nanti aku tidak usah camilan, Bu. Biar ringan waktu latihan."
         },
         {
          "who": "Chevyta",
          "text": "Tidak. Disiplin itu makan dan minum cukup, bukan menyiksa perut sendiri."
         },
         {
          "who": "narasi",
          "text": "Mikayla cemberut sedikit, tetapi ia tahu Ibu benar. Badan yang lemas tidak pernah terlihat mahir."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Tas sekolah di punggung, botol minum di saku samping, Mikayla berangkat. Sore nanti terasa jauh dan dekat sekaligus, seperti lagu yang sudah ia tahu akan diputar."
    }
   ]
  },
  {
   "bg": "kelas-sd",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
     "expr": "senang"
    },
    {
     "id": "guru",
     "pos": "kanan",
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Di sekolah, kabar kenaikan Mikayla disambut teman sebangkunya dengan tepuk tangan kecil yang langsung dihentikan karena pelajaran belum mulai dan guru sudah masuk."
    },
    {
     "who": "Teman sebangku",
     "text": "Kelompok 2 Mahir tanpa ujian? Berarti pelatihmu melihat kamu tiga bulan terus bilang, ya sudah, naik."
    },
    {
     "who": "Mikayla",
     "text": "Kurang lebih. Kak Lia bilang penilaiannya dari proses. Aku juga kaget, aku kira harus tes lagi sendirian."
    },
    {
     "who": "Teman sebangku",
     "text": "Enak dong, tidak ada ulangan tari."
    },
    {
     "who": "Mikayla",
     "text": "Ulangannya setiap latihan, cuma tidak diumumkan. Itu malah lebih menegangkan kalau dipikir-pikir."
    },
    {
     "who": "narasi",
     "text": "Temannya mengangguk sok paham. Di papan tulis guru menulis soal baru, dan Mikayla harus mengembalikan kepalanya ke kelas, bukan ke cermin sanggar."
    },
    {
     "who": "narasi",
     "text": "Pelajaran hari itu berjalan dengan gangguan kecil yang biasa: pensil patah, penghapus hilang lalu ketemu, dan anak di belakang yang batuk setiap guru selesai menjelaskan."
    },
    {
     "who": "Guru",
     "text": "Mikayla, kamu bisa kerjakan nomor dua di papan?"
    },
    {
     "who": "narasi",
     "text": "Mikayla maju dengan jantung berdebar, tetapi soal itu sudah ia pahami. Ia menulis jawabannya pelan-pelan, memeriksa sekali lagi, lalu kembali ke tempat duduk dengan lega."
    },
    {
     "who": "Mikayla",
     "text": "Ternyata maju ke papan juga butuh napas. Sama seperti tari, cuma kapurnya lebih berdebu."
    },
    {
     "who": "narasi",
     "text": "Guru tersenyum mendengar gumaman itu. Mikayla mulai melihat kesamaan antara sekolah dan sanggar: dua-duanya meminta perhatian, latihan, dan keberanian mengakui belum paham."
    },
    {
     "who": "narasi",
     "text": "Saat istirahat, ia makan bekal bersama teman-temannya. Cerita sanggar hanya sebentar, lalu obrolan pindah ke kucing sekolah yang tidur di dekat perpustakaan seperti penjaga resmi."
    },
    {
     "choice": {
      "prompt": "Di kelas, pikiran Mikayla terus melompat ke latihan sore. Ia...",
      "options": [
       {
        "text": "Mencatat pelajaran dan menunda lamunan sampai istirahat",
        "arah": "sehat",
        "effects": {
         "fokus": 5,
         "mental": 3,
         "mood": 3
        },
        "flag": "x02_fokus_kelas",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menulis catatan dengan rapi dan memberi tanda pada bagian yang belum jelas. Lamunan sanggar ia simpan untuk jam istirahat, seperti camilan yang tidak dimakan di kelas."
         },
         {
          "who": "Teman sebangku",
          "text": "Kamu serius banget hari ini."
         },
         {
          "who": "Mikayla",
          "text": "Aku lagi latihan fokus. Ini juga gerakan, cuma tidak kelihatan."
         }
        ]
       },
       {
        "text": "Melamun tentang barisan mahir sampai ketinggalan penjelasan",
        "arah": "abaikan",
        "effects": {
         "fokus": -5,
         "stres": 4
        },
        "flag": "x02_melamun_kelas",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla membayangkan dirinya salah arah di depan anak-anak mahir sampai suara guru terasa jauh. Ketika ditanya, ia hanya bisa menatap papan dengan kosong."
         },
         {
          "who": "Guru",
          "text": "Kamu di sini, Mikayla? Badanmu di kelas, pikiranmu sepertinya sudah berangkat duluan."
         },
         {
          "who": "Mikayla",
          "text": "Maaf, Bu. Pikiran saya memang agak tidak sabar hari ini."
         }
        ]
       },
       {
        "text": "Membanggakan kenaikan sampai teman merasa direndahkan",
        "arah": "konflik",
        "effects": {
         "kelompok": -3,
         "mood": -3,
         "mental": -2
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Aku sekarang mahir, jadi latihanku lebih sulit dari yang kalian bayangkan."
         },
         {
          "who": "Teman sebangku",
          "text": "Iya deh, yang mahir. Kami yang biasa-biasa saja ini minggir."
         },
         {
          "who": "narasi",
          "text": "Mikayla langsung menyesal. Ia hanya ingin kabar itu terasa penting, tetapi kata-katanya membuat jarak yang tidak ia maksudkan."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Bel pulang berbunyi akhirnya. Mikayla membereskan tas lebih cepat dari biasanya, lalu teringat PR yang harus ia kerjakan sebelum sore berubah menjadi sanggar."
    }
   ]
  },
  {
   "bg": "rumah",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "tengah",
     "expr": "tekad"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Sepulang sekolah, rumah terasa panas dan sunyi. Mikayla ganti baju, makan siang, lalu duduk di meja dengan buku matematika yang menatapnya tanpa belas kasihan."
    },
    {
     "who": "Mikayla",
     "text": "Oke, PR. Kita selesaikan baik-baik. Kamu tidak usah jadi sulit, aku tidak usah melamun."
    },
    {
     "who": "narasi",
     "text": "Soal pertama selesai cepat. Soal kedua membuat ia menggigit ujung pensil, lalu berhenti karena teringat Ibu selalu melarang kebiasaan itu."
    },
    {
     "who": "narasi",
     "text": "Karena tadi melamun di kelas, satu langkah soal terasa asing. Mikayla membaca catatannya lagi dan menemukan bagian yang kosong, bukti kecil bahwa lamunan punya harga.",
     "jika": "x02_melamun_kelas"
    },
    {
     "who": "narasi",
     "text": "Di luar, suara penjual es lewat dengan bunyi lonceng. Mikayla menoleh, menimbang, lalu kembali ke buku. Camilan sebelum latihan sudah direncanakan, dan ia ingin menepati rencananya sendiri."
    },
    {
     "who": "Chevyta",
     "text": "Bagaimana PR-nya? Butuh bantuan atau masih bisa sendiri?"
    },
    {
     "who": "Mikayla",
     "text": "Masih bisa, Bu. Nomor tiga agak licik, tapi aku sudah tahu dia maunya apa."
    },
    {
     "who": "Chevyta",
     "text": "Bagus. Kalau sudah selesai, istirahat sebentar. Jangan langsung lari-lari di rumah."
    },
    {
     "who": "narasi",
     "text": "Mikayla menyelesaikan soal terakhir dan menutup buku dengan bunyi puas. Ada waktu untuk berbaring sebentar, minum, dan membiarkan badannya tidak membawa lelah sekolah ke sanggar."
    },
    {
     "who": "narasi",
     "text": "Ia menatap langit-langit kamar. Rasa tidak pantas itu masih ada, tetapi sekarang berdampingan dengan PR yang selesai dan perut yang kenyang. Hidup ternyata tidak berhenti untuk satu rasa takut."
    },
    {
     "who": "Mikayla",
     "text": "Sore ini aku datang, dengarkan, coba. Sama seperti dulu. Cuma barisannya lebih cepat."
    },
    {
     "choice": {
      "prompt": "Waktu sebelum latihan mahir pertama tinggal sedikit. Mikayla...",
      "options": [
       {
        "text": "Beristirahat sebentar dan minum sebelum berangkat",
        "arah": "sehat",
        "effects": {
         "stamina": 6,
         "mental": 4,
         "tidur": 3
        },
        "flag": "x02_istirahat_siang",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla berbaring tanpa tidur pulas, hanya memejamkan mata dan bernapas pelan. Ketika bangun, kepalanya terasa lebih ringan dan badannya tidak seberat tadi."
         },
         {
          "who": "Mikayla",
          "text": "Istirahat ternyata bukan malas. Dia seperti mengisi baterai, cuma tanpa kabel."
         },
         {
          "who": "narasi",
          "text": "Ia menyiapkan tas latihan dengan tenang. Botol, handuk, ikat rambut, semuanya ada di tempatnya."
         }
        ]
       },
       {
        "text": "Mengulang semua gerakan sendiri sampai berkeringat",
        "arah": "paksa",
        "effects": {
         "stamina": -6,
         "stres": 6,
         "fisik": -3
        },
        "flag": "x02_latihan_sendiri_siang",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla berlatih di ruang keluarga sampai napasnya cepat. Ia ingin datang sebagai anak yang sudah siap segalanya, tetapi yang datang nanti justru badan yang sudah lelah."
         },
         {
          "who": "Chevyta",
          "text": "Kayla, kamu mau latihan dua kali hari ini? Yang di sanggar belum mulai."
         },
         {
          "who": "narasi",
          "text": "Ia berhenti dengan enggan. Semangatnya besar, tetapi tenaganya tidak tak terbatas."
         }
        ]
       },
       {
        "text": "Menunda menyiapkan tas sampai Ibu memanggil berkali-kali",
        "arah": "abaikan",
        "effects": {
         "stres": 5,
         "fokus": -4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla asyik membaca buku cerita sampai jam berangkat mendekat. Tas latihan baru disiapkan dengan terburu-buru, dan handuk kecilnya hampir tertinggal."
         },
         {
          "who": "Chevyta",
          "text": "Jadwal kita bukan hiasan dinding, Kayla."
         },
         {
          "who": "Mikayla",
          "text": "Iya, Bu. Aku tahu. Bukunya saja yang terlalu seru di bagian penting."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Sore mulai turun. Tas latihan di bahu, Mikayla berangkat bersama Ibu menuju sanggar yang sama, tetapi dengan barisan yang berbeda menunggunya."
    }
   ]
  },
  {
   "bg": "warung",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
     "expr": "netral"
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
     "text": "Mereka mampir sebentar ke warung dekat sanggar. Raknya penuh roti, biskuit, susu kotak, dan pisang yang digantung rapi. Bau kopi dan gorengan bercampur dengan udara sore."
    },
    {
     "who": "Bapak warung",
     "text": "Ini dia anak Kelompok 2. Ibumu cerita kemarin. Mau camilan apa sebelum latihan?"
    },
    {
     "who": "Mikayla",
     "text": "Yang bikin kenyang tapi tidak berat, Pak. Ada rekomendasi resmi warung?"
    },
    {
     "who": "Bapak warung",
     "text": "Pisang sama roti kecil. Airnya dari botolmu saja, biar tidak kehausan."
    },
    {
     "who": "narasi",
     "text": "Mikayla memilih dengan serius, seolah camilan itu bagian dari strategi besar. Chevyta membiarkannya membayar sendiri dengan uang saku yang sudah ia atur."
    },
    {
     "who": "narasi",
     "text": "Di bangku kecil depan warung, mereka duduk sebentar. Anak-anak sanggar lain lewat dengan tas masing-masing, sebagian tertawa, sebagian masih mengikat rambut sambil berjalan."
    },
    {
     "who": "Mikayla",
     "text": "Bu, anak Kelompok 2 kelihatan lebih besar semua. Aku paling kecil tidak ya?"
    },
    {
     "who": "Chevyta",
     "text": "Mungkin ada yang lebih tua. Ukuran badan bukan ukuran kemampuan. Kamu dengarkan saja pelatihmu."
    },
    {
     "who": "Mikayla",
     "text": "Kalau mereka sudah hafal semua dan aku belum?"
    },
    {
     "who": "Chevyta",
     "text": "Kamu tanya, kamu perhatikan, kamu latihan. Semua orang pernah jadi yang paling baru."
    },
    {
     "who": "narasi",
     "text": "Mikayla mengunyah roti pelan-pelan. Camilan sederhana itu menenangkan perutnya, dan kata-kata Ibu menenangkan bagian lain yang tidak bisa diberi roti."
    },
    {
     "who": "narasi",
     "text": "Bapak warung menyelipkan permen kecil sebagai bonus, lalu cepat-cepat bilang itu untuk sesudah latihan. Mikayla menyimpannya di saku tas seperti harta karun yang harus menunggu."
    },
    {
     "choice": {
      "prompt": "Sebelum masuk sanggar, Mikayla mengatur camilan dan tenaganya. Ia...",
      "options": [
       {
        "text": "Makan camilan secukupnya dan minum air",
        "arah": "sehat",
        "effects": {
         "kenyang": 5,
         "hidrasi": 5,
         "stamina": 4
        },
        "flag": "x02_camilan_tepat",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menghabiskan pisang dan roti kecil, lalu minum beberapa teguk. Badannya terasa siap, tidak kekenyangan dan tidak kosong."
         },
         {
          "who": "Mikayla",
          "text": "Perut aman, botol aman, gugupnya masih ada tapi sudah makan."
         },
         {
          "who": "Chevyta",
          "text": "Gugup yang sudah makan biasanya lebih sopan."
         }
        ]
       },
       {
        "text": "Jajan terlalu banyak karena gugup",
        "arah": "abaikan",
        "effects": {
         "kenyang": 6,
         "stamina": -3,
         "stres": 3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla membeli gorengan tambahan dan memakannya cepat. Enak, tetapi perutnya terasa penuh tepat ketika ia harus bergerak banyak."
         },
         {
          "who": "Mikayla",
          "text": "Kenapa gorengan selalu terlihat kecil sebelum dimakan?"
         },
         {
          "who": "Chevyta",
          "text": "Karena gugup membuat mata lebih lapar daripada perut."
         }
        ]
       },
       {
        "text": "Menolak camilan agar terlihat disiplin di depan anak lain",
        "arah": "paksa",
        "effects": {
         "kenyang": -5,
         "stamina": -5,
         "mental": -2
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla hanya minum air dan pura-pura sudah kenyang. Di dalam hati ia tahu itu keputusan yang dibuat untuk penonton yang sebenarnya tidak memperhatikan."
         },
         {
          "who": "Chevyta",
          "text": "Kayla, tidak ada yang menilai kamu dari roti."
         },
         {
          "who": "narasi",
          "text": "Ia menunduk. Rasa tidak pantas kadang menyamar jadi disiplin, dan Ibu bisa melihat bedanya."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Pintu sanggar terlihat dari warung. Mikayla menarik napas, membetulkan tas, dan berjalan masuk sebagai anggota Kelompok 2 untuk pertama kalinya."
    }
   ]
  },
  {
   "bg": "sanggar",
   "chars": [
    {
     "id": "mikayla-tari-sd",
     "pos": "kiri",
     "expr": "tekad"
    },
    {
     "id": "pelatih",
     "pos": "tengah",
     "expr": "netral"
    },
    {
     "id": "anggota1",
     "pos": "kanan",
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Barisan Kelompok 2 Mahir terasa berbeda sejak pemanasan. Gerakannya sama-sama dasar, tetapi tempo lebih cepat, koreksi lebih detail, dan tidak ada yang bercanda terlalu lama."
    },
    {
     "who": "Kak Lia",
     "text": "Mikayla, selamat datang di Kelompok 2. Kamu di barisan tengah dulu, supaya bisa melihat teman di depan dan samping."
    },
    {
     "who": "Mikayla",
     "text": "Baik, Kak. Kalau aku ketinggalan, aku boleh tanya?"
    },
    {
     "who": "Kak Lia",
     "text": "Boleh. Bertanya itu bagian latihan, bukan tanda kamu tidak pantas di sini."
    },
    {
     "who": "narasi",
     "text": "Kalimat itu membuat bahu Mikayla turun sedikit. Di sampingnya, seorang kakak Kelompok 2 menggeser posisi agar Mikayla punya ruang cukup di depan cermin."
    },
    {
     "who": "Kakak Kelompok 2",
     "text": "Aku dulu juga baru dan sering salah arah. Ikuti hitungannya saja, jangan panik lihat cermin."
    },
    {
     "who": "Mikayla",
     "text": "Cerminnya galak, Kak. Dia menunjukkan semua."
    },
    {
     "who": "Kakak Kelompok 2",
     "text": "Iya, tapi dia juga menunjukkan kalau kita membaik. Itu enaknya."
    },
    {
     "who": "narasi",
     "text": "Musik dimulai. Mikayla mengikuti langkah pertama dengan benar, lalu terlambat pada putaran karena terlalu sibuk melihat teman di sampingnya."
    },
    {
     "who": "narasi",
     "text": "Kak Lia tidak menghentikan seluruh barisan hanya untuknya. Ia memberi tanda kecil dengan tangan, dan Mikayla masuk lagi ke hitungan berikutnya, seperti dulu saat tes mendadak."
    },
    {
     "who": "narasi",
     "text": "Janji untuk langsung sebaik yang paling lama membuat setiap kesalahan terasa besar. Mikayla harus mengingatkan dirinya bahwa tidak ada yang menuntutnya sempurna sore itu kecuali dirinya sendiri.",
     "jika": "x02_harus_buktikan"
    },
    {
     "who": "narasi",
     "text": "Keringat mulai terasa di dahi. Tempo mahir memang lebih cepat, tetapi tubuhnya perlahan menemukan pola. Ia belum rapi, namun ia tidak lagi merasa seperti tamu yang salah ruangan."
    },
    {
     "choice": {
      "prompt": "Di barisan mahir, Mikayla ketinggalan satu putaran. Ia...",
      "options": [
       {
        "text": "Masuk lagi ke hitungan berikutnya dan bertanya saat jeda",
        "arah": "sehat",
        "effects": {
         "pelatih": 4,
         "mental": 4,
         "kelompok": 3
        },
        "flag": "x02_masuk_lagi",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla tidak berhenti di tengah. Ia mencari ketukan berikutnya, menyelesaikan rangkaian, lalu bertanya pada Kak Lia saat musik berhenti."
         },
         {
          "who": "Kak Lia",
          "text": "Bagus. Kamu tidak panik. Putarannya kita perbaiki pelan-pelan, tumpuan kakimu yang perlu diubah."
         },
         {
          "who": "narasi",
          "text": "Koreksi itu terasa seperti peta, bukan hukuman. Mikayla mengangguk dan mencoba lagi dengan lebih tenang."
         }
        ]
       },
       {
        "text": "Memaksa mengejar tempo tanpa memperhatikan tumpuan kaki",
        "arah": "paksa",
        "effects": {
         "fisik": -5,
         "stamina": -6,
         "stres": 6
        },
        "flag": "x02_kejar_tempo",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mempercepat semua gerakan sampai napasnya berantakan. Ia memang tidak ketinggalan, tetapi gerakannya kasar dan kakinya mulai pegal."
         },
         {
          "who": "Kak Lia",
          "text": "Mikayla, cepat tanpa dasar itu bukan mahir. Pelan dulu, benar dulu."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk dengan wajah panas. Pelajaran lama itu kembali, kali ini di barisan yang lebih cepat."
         }
        ]
       },
       {
        "text": "Mengecilkan gerakan agar kesalahan tidak terlihat",
        "arah": "abaikan",
        "effects": {
         "kelompok": -4,
         "mental": -4,
         "stres": 4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menari setengah tenaga, berharap cermin tidak memperhatikannya. Tentu saja Kak Lia tetap melihat, karena pelatih memang bekerja untuk melihat."
         },
         {
          "who": "Kak Lia",
          "text": "Jangan sembunyi di barisan, Mikayla. Kamu di sini untuk belajar, bukan untuk tidak terlihat."
         },
         {
          "who": "narasi",
          "text": "Ia membesarkan gerakannya lagi pelan-pelan. Terlihat salah ternyata lebih baik daripada tidak belajar apa-apa."
         }
        ]
       }
      ]
     }
    },
    {
     "minigame": "langkah",
     "title": "Langkah di Barisan Mahir",
     "difficulty": 2
    },
    {
     "who": "narasi",
     "text": "Latihan berlanjut dengan rangkaian yang lebih panjang. Mikayla salah dua kali, benar lebih banyak, dan untuk pertama kalinya sore itu ia tersenyum tanpa memaksa."
    }
   ]
  },
  {
   "bg": "sanggar",
   "chars": [
    {
     "id": "mikayla-tari-sd",
     "pos": "kiri",
     "expr": "lelah"
    },
    {
     "id": "pelatih",
     "pos": "tengah",
     "expr": "netral"
    },
    {
     "id": "anggota2",
     "pos": "kanan",
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Bagian teknik hari itu membahas tenaga tangan dan arah pandangan. Kak Lia menunjukkan perbedaan antara tangan yang sekadar terangkat dan tangan yang hidup mengikuti rasa musik."
    },
    {
     "who": "Kak Lia",
     "text": "Tari Betawi itu ceria, terbuka, tapi tetap rapi. Senyum boleh, tenaga harus diarahkan. Jangan asal besar, jangan juga lemas."
    },
    {
     "who": "narasi",
     "text": "Mikayla memperhatikan selendang di tangan Kak Lia. Lengkungannya halus karena pergelangan tangannya tahu kapan menahan dan kapan melepas."
    },
    {
     "who": "Mikayla",
     "text": "Kak, tanganku sering kaku kalau aku mikir terlalu keras."
    },
    {
     "who": "Kak Lia",
     "text": "Karena kamu menahan napas. Coba lagi, buang napas saat tangan membuka. Badanmu akan ikut percaya."
    },
    {
     "who": "narasi",
     "text": "Ia mencoba. Gerakan pertamanya masih kaku, yang kedua lebih lembut, yang ketiga membuat kakak di sampingnya mengangguk kecil."
    },
    {
     "who": "Kakak Kelompok 2",
     "text": "Nah, itu lebih hidup. Kamu cepat nangkap, tahu tidak?"
    },
    {
     "who": "Mikayla",
     "text": "Aku cuma... bernapas. Ternyata bernapas itu teknik juga ya."
    },
    {
     "who": "narasi",
     "text": "Barisan kecil itu tertawa. Mikayla ikut tertawa, dan rasa tidak pantas di dadanya mengecil lagi. Ia belum sebaik yang lain, tetapi ia belajar di tempat yang benar."
    },
    {
     "who": "narasi",
     "text": "Kak Lia berkeliling membetulkan dagu, bahu, dan arah jari. Koreksi untuk Mikayla tidak lebih banyak daripada untuk yang lain, dan kenyataan sederhana itu sangat melegakan."
    },
    {
     "who": "narasi",
     "text": "Di cermin, ia melihat dirinya berkeringat, rambut sedikit lepas dari ikatan, tetapi berdiri di barisan mahir dengan sungguhan. Bukan mimpi, bukan kebetulan yang akan dicabut."
    },
    {
     "choice": {
      "prompt": "Teknik tangan dan napas dilatih berulang-ulang. Mikayla...",
      "options": [
       {
        "text": "Fokus pada napas dan menerima koreksi satu per satu",
        "arah": "sehat",
        "effects": {
         "pelatih": 3,
         "mental": 4,
         "stamina": 2,
         "fokus": 4
        },
        "flag": "x02_napas_teknik",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla tidak mencoba memperbaiki semuanya sekaligus. Ia memilih napas dulu, lalu pergelangan, lalu pandangan. Gerakannya membaik dengan cara yang bisa ia rasakan."
         },
         {
          "who": "Kak Lia",
          "text": "Itu dia. Satu-satu, tapi sampai."
         },
         {
          "who": "narasi",
          "text": "Ia menulis koreksi itu di kepala untuk buku catatannya nanti: napas bukan hiasan."
         }
        ]
       },
       {
        "text": "Mengulang gerakan tanpa jeda sampai lengan pegal",
        "arah": "paksa",
        "effects": {
         "fisik": -4,
         "stamina": -5,
         "stres": 5
        },
        "response": [
         {
          "who": "narasi",
          "text": "Saat yang lain minum, Mikayla terus mengulang gerakan tangan. Lengannya pegal dan gerakannya justru makin kaku, berlawanan dengan yang ia inginkan."
         },
         {
          "who": "Kak Lia",
          "text": "Istirahat juga instruksi, Mikayla. Minum dulu."
         },
         {
          "who": "narasi",
          "text": "Ia menurunkan tangan dengan enggan. Botol minumnya terasa lebih bijak daripada ambisinya sore itu."
         }
        ]
       },
       {
        "text": "Kesal dikoreksi di depan barisan dan menjawab pendek",
        "arah": "konflik",
        "effects": {
         "pelatih": -3,
         "mental": -3,
         "stres": 4
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Iya, Kak. Tahu."
         },
         {
          "who": "narasi",
          "text": "Nada itu keluar lebih ketus dari maksudnya. Kak Lia menatapnya sebentar, tidak marah, tetapi jelas menunggu Mikayla menyadari sendiri."
         },
         {
          "who": "Kak Lia",
          "text": "Koreksi bukan serangan. Kalau kamu lelah, bilang. Kita tetap sopan di ruangan ini."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Musik diputar sekali lagi untuk rangkaian penutup. Mikayla menyelesaikan dengan napas yang lebih teratur, dan posisi terakhirnya ditahan tanpa goyang besar."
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
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Sesudah latihan, Rani dan Salsa menunggu di dekat pintu karena jadwal mereka baru selesai sebelumnya. Rani langsung mengangkat tangan seperti wartawan yang menemukan berita besar."
    },
    {
     "who": "Rani",
     "text": "Bagaimana rasanya jadi mahir? Cerminnya lebih galak? Lantainya masih suka pindah?"
    },
    {
     "who": "Mikayla",
     "text": "Temponya cepat. Aku ketinggalan satu putaran, terus masuk lagi. Terus aku belajar bernapas itu teknik."
    },
    {
     "who": "Salsa",
     "text": "Bernapas memang teknik. Aku sudah lama curiga."
    },
    {
     "who": "narasi",
     "text": "Salsa menyerahkan jepit cadangan tanpa diminta, karena rambut Mikayla memang sudah berantakan. Gestur kecil itu membuat Mikayla tersenyum lebar."
    },
    {
     "who": "narasi",
     "text": "Ada jeda canggung sesudahnya. Mikayla kini berlatih di jam dan barisan berbeda, dan mereka bertiga tahu kebersamaan mereka harus dicari waktunya, tidak lagi otomatis."
    },
    {
     "who": "Rani",
     "text": "Kamu jangan hilang ya. Kami tetap butuh orang yang bisa disalahkan kalau lantai pindah."
    },
    {
     "who": "Mikayla",
     "text": "Aku tidak hilang. Kita masih bisa jajan bareng, cerita bareng. Aku cuma barisannya pindah, bukan rumahnya."
    },
    {
     "who": "Salsa",
     "text": "Bagus. Soalnya jepit cadanganku sudah terlanjur banyak."
    },
    {
     "who": "narasi",
     "text": "Mereka duduk di teras sanggar sambil minum. Sore Jakarta mulai oranye, suara musik dari ruangan lain terdengar sayup, dan lelah latihan terasa enak karena dibagi cerita."
    },
    {
     "who": "narasi",
     "text": "Mikayla bercerita tentang kakak Kelompok 2 yang ramah dan koreksi napas. Rani menirukan gerakan tangan kaku sampai Salsa harus menahan tawa agar airnya tidak tumpah."
    },
    {
     "choice": {
      "prompt": "Persahabatan mereka berubah jadwal. Mikayla memilih...",
      "options": [
       {
        "text": "Mengajak mereka jajan dan bercerita seperti biasa",
        "arah": "sehat",
        "effects": {
         "kelompok": 4,
         "mood": 5,
         "mental": 3
        },
        "flag": "x02_jaga_teman",
        "response": [
         {
          "who": "narasi",
          "text": "Mereka mampir ke warung dekat sanggar dan berbagi cerita sambil makan camilan kecil. Tidak ada yang jadi lebih tinggi hanya karena barisannya berbeda."
         },
         {
          "who": "Rani",
          "text": "Ini baru mahir yang benar. Mahir jajan dan mahir cerita."
         },
         {
          "who": "narasi",
          "text": "Mikayla tertawa sampai bahunya berguncang. Lelah sore itu terasa ringan."
         }
        ]
       },
       {
        "text": "Pulang cepat tanpa ngobrol karena merasa jadwalnya beda",
        "arah": "abaikan",
        "effects": {
         "kelompok": -5,
         "mood": -3
        },
        "flag": "x02_jauh_teman",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla bilang ia capek dan langsung pulang, padahal ia sebenarnya ingin bercerita. Rani dan Salsa saling pandang, lalu melambai dengan senyum yang lebih kecil."
         },
         {
          "who": "Salsa",
          "text": "Ya sudah. Hati-hati ya."
         },
         {
          "who": "narasi",
          "text": "Di jalan pulang, Mikayla merasa ada yang kurang. Kenaikan kelompok tidak seharusnya membuat teman terasa jauh."
         }
        ]
       },
       {
        "text": "Bercanda merendahkan Kelompok 1 tanpa sadar",
        "arah": "konflik",
        "effects": {
         "kelompok": -4,
         "mood": -4
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Di Kelompok 2 temponya beda banget. Yang dulu terasa gampang sekarang."
         },
         {
          "who": "narasi",
          "text": "Salsa diam. Rani tertawa sebentar lalu berhenti, karena candaan itu menyentuh tempat mereka masih berlatih setiap minggu."
         },
         {
          "who": "Rani",
          "text": "Gampang buat kamu sekarang. Buat kami masih latihan beneran."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Permen bonus dari bapak warung akhirnya dimakan Mikayla sesudah latihan, sesuai janji. Rasanya manis, tetapi cerita bersama teman terasa lebih manis lagi.",
     "jika": "x02_jaga_teman"
    },
    {
     "who": "narasi",
     "text": "Chevyta datang menjemput dan menemukan anaknya lelah, berkeringat, tetapi tersenyum. Itu pemandangan yang cukup untuk membuat Ibu tidak bertanya terlalu banyak di pintu."
    }
   ]
  },
  {
   "bg": "jalan",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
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
     "text": "Perjalanan pulang ditemani lampu jalan yang mulai menyala dan bau makanan dari warung-warung kecil. Mikayla bercerita tanpa berhenti selama lima menit, lalu tiba-tiba menguap besar."
    },
    {
     "who": "Chevyta",
     "text": "Jadi, Kak Lia salah menilai tidak?"
    },
    {
     "who": "Mikayla",
     "text": "Sepertinya tidak. Aku memang paling baru, tapi aku bisa mengikuti. Salah-salah sedikit, terus diperbaiki."
    },
    {
     "who": "Chevyta",
     "text": "Itu namanya belajar. Bukan kebetulan."
    },
    {
     "who": "narasi",
     "text": "Mikayla mengangguk. Kakinya pegal dengan cara yang wajar, bukan sakit yang mengkhawatirkan. Ia minum lagi dari botolnya dan merasakan badannya perlahan tenang."
    },
    {
     "who": "narasi",
     "text": "Mereka melewati penjual sate yang asapnya wangi sekali. Perut Mikayla berbunyi, dan Chevyta tertawa karena suara itu lebih jujur daripada jawaban apa pun."
    },
    {
     "who": "Mikayla",
     "text": "Bu, makan malam di rumah apa? Aku tanya buat perencanaan, bukan karena sate itu memanggil aku."
    },
    {
     "who": "Chevyta",
     "text": "Di rumah ada sop dan ayam. Sate bisa lain hari. Perencanaanmu bagus, tapi hidungmu yang menyusunnya."
    },
    {
     "who": "narasi",
     "text": "Mikayla tertawa. Ia suka perjalanan pulang seperti ini, ketika cerita latihan bercampur dengan urusan makan, PR, dan siapa yang harus mandi duluan."
    },
    {
     "who": "narasi",
     "text": "Di persimpangan, mereka menunggu lampu hijau bersama orang-orang yang pulang kerja. Mikayla merasa menjadi bagian dari kota yang lelah dan bergerak, kecil tetapi punya tempat."
    },
    {
     "who": "Mikayla",
     "text": "Besok aku sekolah biasa lagi. Aneh ya, Bu. Sore ini aku mahir, besok pagi aku piket kelas."
    },
    {
     "who": "Chevyta",
     "text": "Dua-duanya kamu. Piket kelas juga butuh orang yang bertanggung jawab."
    },
    {
     "choice": {
      "prompt": "Di perjalanan pulang, lelah dan bangga bercampur. Mikayla...",
      "options": [
       {
        "text": "Bercerita jujur soal salah dan kemajuannya",
        "arah": "sehat",
        "effects": {
         "ibu": 4,
         "mental": 4,
         "mood": 4
        },
        "flag": "x02_cerita_pulang",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla tidak hanya menceritakan bagian bagusnya. Ia juga bilang soal putaran yang ketinggalan dan rasa tidak pantas yang datang di awal."
         },
         {
          "who": "Chevyta",
          "text": "Terima kasih sudah cerita lengkap. Ibu lebih suka yang lengkap daripada yang kelihatan sempurna."
         },
         {
          "who": "narasi",
          "text": "Jalan pulang terasa lebih pendek sesudahnya, seperti beban di tasnya ikut berkurang."
         }
        ]
       },
       {
        "text": "Hanya memikirkan kesalahan dan mengabaikan kemajuan",
        "arah": "paksa",
        "effects": {
         "stres": 5,
         "mental": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mengulang kesalahan putarannya berkali-kali sampai Ibu harus mengingatkan bahwa ia juga menyelesaikan seluruh latihan."
         },
         {
          "who": "Chevyta",
          "text": "Satu putaran bukan seluruh sore, Kayla."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk pelan. Menghitung kemajuan ternyata juga harus dilatih, sama seperti langkah."
         }
        ]
       },
       {
        "text": "Diam saja dan bilang tidak ada apa-apa",
        "arah": "abaikan",
        "effects": {
         "ibu": -3,
         "mood": -2
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Biasa saja, Bu. Tidak ada apa-apa."
         },
         {
          "who": "narasi",
          "text": "Chevyta tidak memaksa, tetapi perjalanan pulang jadi sunyi. Mikayla sebenarnya punya banyak cerita, hanya lelah membuatnya malas memulai."
         },
         {
          "who": "Chevyta",
          "text": "Kalau nanti mau cerita, Ibu di rumah. Tidak ke mana-mana."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Rumah terlihat dari ujung jalan. Lampu dapur menyala, dan Mikayla mempercepat langkah sedikit, sejauh kaki lelahnya mengizinkan."
    }
   ]
  },
  {
   "bg": "sanggar",
   "chars": [
    {
     "id": "mikayla-tari-sd",
     "pos": "kiri",
     "expr": "tekad"
    },
    {
     "id": "pelatih",
     "pos": "tengah",
     "expr": "netral"
    },
    {
     "id": "anggota1",
     "pos": "kanan",
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Latihan-latihan berikutnya di Kelompok 2 tidak selalu mulus. Ada hari ketika Mikayla cepat menangkap rangkaian, ada hari ketika formasi berubah dan ia selalu setengah langkah terlambat."
    },
    {
     "who": "Kak Lia",
     "text": "Formasi itu bukan lari ke tempat kosong. Lihat temanmu, dengar hitungan, baru pindah. Kelompok yang bagus bergerak seperti satu gambar."
    },
    {
     "who": "narasi",
     "text": "Mikayla memperhatikan tanda di lantai dan posisi teman-temannya. Di Kelompok 1 ia lebih sering fokus pada gerakannya sendiri; di sini ia harus melihat seluruh ruangan."
    },
    {
     "who": "Kakak Kelompok 2",
     "text": "Kalau aku pindah ke kiri, kamu isi tempatku ya. Jangan tunggu aku sampai, nanti tabrakan."
    },
    {
     "who": "Mikayla",
     "text": "Oke. Kalau aku salah, teriak pelan saja. Jangan teriak kencang, aku kagetan."
    },
    {
     "who": "Kakak Kelompok 2",
     "text": "Siap. Teriak versi sopan."
    },
    {
     "who": "narasi",
     "text": "Mereka mencoba perpindahan itu beberapa kali. Sekali Mikayla terlalu cepat, sekali terlalu lambat, lalu akhirnya pas pada hitungan yang sama dengan musik."
    },
    {
     "who": "narasi",
     "text": "Rasa puasnya berbeda dari berhasil sendiri. Ini puas karena gambar besarnya utuh, dan ia adalah bagian kecil yang tidak merusaknya, malah melengkapinya."
    },
    {
     "who": "Kak Lia",
     "text": "Nah, itu Kelompok 2. Bukan siapa paling menonjol, tapi siapa bisa dipercaya di posisinya."
    },
    {
     "who": "narasi",
     "text": "Mikayla menyimpan kalimat itu. Dipercaya di posisinya kedengaran lebih penting daripada terlihat paling hebat di cermin."
    },
    {
     "who": "narasi",
     "text": "Ia teringat hari ia memaksa tempo sampai gerakannya kasar. Kali ini ia menunggu hitungan, dan menunggu ternyata juga keterampilan.",
     "jika": "x02_kejar_tempo"
    },
    {
     "choice": {
      "prompt": "Formasi Kelompok 2 menuntut melihat teman, bukan hanya cermin. Mikayla...",
      "options": [
       {
        "text": "Memperhatikan hitungan dan posisi teman sebelum pindah",
        "arah": "sehat",
        "effects": {
         "kelompok": 4,
         "pelatih": 3,
         "fokus": 5
        },
        "flag": "x02_formasi_paham",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mulai membaca ruangan: siapa bergerak, siapa menahan, di mana ruang kosong akan muncul. Perpindahannya jadi bersih dan tepat waktu."
         },
         {
          "who": "Kak Lia",
          "text": "Bagus, Mikayla. Kamu mulai menari bersama kelompok, bukan di dekat kelompok."
         },
         {
          "who": "narasi",
          "text": "Pujian itu ia simpan baik-baik. Bersama dan di dekat ternyata beda jauh."
         }
        ]
       },
       {
        "text": "Berlari ke posisi agar selalu paling cepat sampai",
        "arah": "paksa",
        "effects": {
         "fisik": -4,
         "stamina": -5,
         "stres": 5
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla sampai duluan tetapi napasnya berantakan dan posisinya miring. Teman di belakangnya harus menghindar agar tidak bertabrakan."
         },
         {
          "who": "Kakak Kelompok 2",
          "text": "Kayla, ini formasi, bukan balapan lari karung."
         },
         {
          "who": "narasi",
          "text": "Ia tertawa malu. Cepat sendiri ternyata bisa membuat kelompok lambat."
         }
        ]
       },
       {
        "text": "Hanya melihat cermin dan lupa posisi teman",
        "arah": "abaikan",
        "effects": {
         "kelompok": -4,
         "fokus": -4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla terlalu sibuk membetulkan tangannya di cermin sampai lupa berpindah. Ruangan bergerak, ia tertinggal seperti tanda baca yang salah tempat."
         },
         {
          "who": "Kak Lia",
          "text": "Cermin itu alat, bukan penonton. Lihat kelompokmu juga."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk dan mencoba lagi dengan pandangan lebih luas."
         }
        ]
       }
      ]
     }
    },
    {
     "minigame": "formasi",
     "title": "Formasi Satu Gambar",
     "difficulty": 2
    },
    {
     "who": "narasi",
     "text": "Sesudah latihan, Mikayla menulis di buku koreksinya: dipercaya di posisi. Ia menggarisbawahinya dua kali, lalu menambahkan pengingat untuk minum sebelum haus berat."
    }
   ]
  },
  {
   "bg": "kamar",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "tengah",
     "expr": "senang"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Beberapa minggu di Kelompok 2 mengubah cara Mikayla memandang dirinya. Ia masih anak kelas empat yang bisa lupa penghapus dan mengantuk di kelas, tetapi ia juga penari yang belajar tempo mahir."
    },
    {
     "who": "narasi",
     "text": "Di kamar, jadwal keluarga di dinding kini penuh coretan kecil: PR selesai, latihan, istirahat, jajan bareng Rani dan Salsa. Hidupnya ramai, tetapi tidak lagi terasa menakutkan."
    },
    {
     "who": "narasi",
     "text": "Ia masih teringat sore ia pulang cepat tanpa ngobrol. Sejak itu ia berusaha menyapa Rani dan Salsa setiap jadwal mereka bertemu, walau hanya sebentar.",
     "jika": "x02_jauh_teman"
    },
    {
     "who": "narasi",
     "text": "Stiker kecil dari Rani menempel di buku koreksinya, hadiah karena mereka tetap jajan bareng. Salsa bilang itu stiker resmi persahabatan antarbarisan.",
     "jika": "x02_jaga_teman"
    },
    {
     "who": "Chevyta",
     "text": "Besok tidak ada latihan. Kamu mau pakai sore buat apa?"
    },
    {
     "who": "Mikayla",
     "text": "Main sebentar, baca buku, terus tidur tidak terlalu malam. Aku mau jadi anak biasa yang sangat berkualitas."
    },
    {
     "who": "Chevyta",
     "text": "Rencana bagus. Anak biasa berkualitas juga butuh mandi."
    },
    {
     "who": "narasi",
     "text": "Mikayla tertawa dan menyiapkan pakaian besok. Tidak ada kabar besar yang menunggu, tidak ada panggung yang diumumkan. Hanya minggu-minggu biasa yang ternyata penuh hal penting."
    },
    {
     "who": "narasi",
     "text": "Ia membuka buku koreksi sekali lagi. Halaman Kelompok 2 kini berisi napas, tumpuan, formasi, dan nama-nama teman baru yang mulai ia kenal."
    },
    {
     "who": "Mikayla",
     "text": "Aku pantas di sini. Bukan karena aku sudah bisa semua, tapi karena aku mau belajar semuanya pelan-pelan."
    },
    {
     "who": "narasi",
     "text": "Kalimat itu ia ucapkan pelan, untuk dirinya sendiri. Di luar, Jakarta malam berbunyi seperti biasa, dan Mikayla tidur dengan rasa lelah yang baik."
    },
    {
     "choice": {
      "prompt": "Malam itu, sebelum tidur, Mikayla menutup harinya dengan...",
      "options": [
       {
        "text": "Menulis kemajuan kecilnya lalu tidur cukup",
        "arah": "sehat",
        "effects": {
         "tidur": 7,
         "mental": 4,
         "mood": 4
        },
        "flag": "x02_tidur_tenang",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menulis tiga hal yang membaik minggu ini dan satu hal yang masih sulit. Daftar itu jujur dan tidak menakutkan."
         },
         {
          "who": "Mikayla",
          "text": "Sulit satu, membaik tiga. Lumayan, aku menang tipis."
         },
         {
          "who": "narasi",
          "text": "Ia mematikan lampu dan tidur nyenyak, siap untuk sekolah dan minggu biasa berikutnya."
         }
        ]
       },
       {
        "text": "Mengulang semua koreksi di kepala sampai larut",
        "arah": "paksa",
        "effects": {
         "tidur": -6,
         "stres": 5,
         "stamina": -4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla memutar ulang setiap kesalahan sampai kepalanya penuh. Ia baru tidur ketika malam sudah jauh, dan besok pagi kantuk akan menagihnya."
         },
         {
          "who": "Mikayla",
          "text": "Sekali lagi formasi tadi. Terus tidur. Janji."
         },
         {
          "who": "narasi",
          "text": "Janji itu kalah oleh kebiasaan lama. Belajar berhenti ternyata sama pentingnya dengan belajar mulai."
         }
        ]
       },
       {
        "text": "Membiarkan tas dan PR berantakan untuk besok",
        "arah": "abaikan",
        "effects": {
         "tidur": -4,
         "fokus": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla langsung tidur tanpa mengecek tas. Besok pagi akan ada acara mencari buku yang sebenarnya bisa dihindari."
         },
         {
          "who": "Chevyta",
          "text": "Kayla, tasmu sudah?"
         },
         {
          "who": "Mikayla",
          "text": "Sudah, Bu. Mungkin. Sebagian besar."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Kelompok 2 Mahir bukan garis akhir dan bukan mahkota. Itu barisan baru tempat Mikayla belajar tempo, teman, dan kepercayaan, satu latihan biasa pada satu waktu."
    }
   ]
  }
 ]
},
{
 "id": "x03",
 "insertAfter": 2,
 "fase": "Kelas 4 SD",
 "title": "Minggu-Minggu Biasa",
 "subtitle": "Kelompok 2 Mahir — hujan, PR, dan minta maaf",
 "scenes": [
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
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Hujan turun sejak subuh pada suatu Senin yang sangat biasa. Atap rumah berbunyi seperti kendang yang tidak sabar, dan Mikayla bangun dengan rambut berantakan serta keinginan besar untuk menarik selimut lagi."
    },
    {
     "who": "Chevyta",
     "text": "Kayla, bangun. Hujan bukan hari libur, kecuali sekolahmu mengumumkan sesuatu dan Ibu belum dengar."
    },
    {
     "who": "Mikayla",
     "text": "Lima menit lagi, Bu. Selimutku lagi latihan formasi, dia tidak mau pindah."
    },
    {
     "who": "Chevyta",
     "text": "Selimutmu akan Ibu koreksi kalau kamu tidak bangun juga."
    },
    {
     "who": "narasi",
     "text": "Ancaman itu cukup efektif. Mikayla duduk, menguap, dan menatap jendela yang penuh titik air. Minggu-minggu di Kelompok 2 ternyata tidak selalu berisi kemajuan besar; kadang hanya Senin basah dan kaus kaki yang harus tetap kering."
    },
    {
     "who": "narasi",
     "text": "Di dapur, Chevyta menyiapkan sarapan sambil mendengarkan kabar jalanan. Beberapa ruas Jakarta macet, genangan di sana-sini, dan semua orang seolah berangkat pada jam yang sama."
    },
    {
     "who": "Mikayla",
     "text": "Nanti kita berangkat lebih awal?"
    },
    {
     "who": "Chevyta",
     "text": "Iya. Payung, jas hujan, tas dibungkus plastik dulu. Buku PR-mu jangan sampai ikut berenang."
    },
    {
     "who": "narasi",
     "text": "Mikayla memasukkan buku ke kantong plastik dengan serius. Ia sudah mengerjakan PR itu semalam, jadi tidak rela kalau hujan yang mengumpulkan hasilnya."
    },
    {
     "who": "narasi",
     "text": "Sarapan bubur ayam hangat membuat pagi terasa lebih bersahabat. Ia makan pelan-pelan, meniup sendoknya, dan merasakan badannya bangun sedikit demi sedikit."
    },
    {
     "who": "Mikayla",
     "text": "Bubur waktu hujan itu seperti pelukan yang bisa dimakan."
    },
    {
     "who": "Chevyta",
     "text": "Kamu memang anak Ibu. Perumpamaanmu selalu urusan makanan."
    },
    {
     "choice": {
      "prompt": "Senin hujan dimulai dengan kantuk. Mikayla memilih...",
      "options": [
       {
        "text": "Sarapan hangat dan menyiapkan payung serta tas anti basah",
        "arah": "sehat",
        "effects": {
         "stamina": 5,
         "kenyang": 6,
         "fokus": 3
        },
        "flag": "x03_siap_hujan",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mengecek payung, tisu, dan kaus kaki cadangan. Persiapan kecil itu membuatnya merasa tidak sepenuhnya dikalahkan cuaca."
         },
         {
          "who": "Mikayla",
          "text": "Hujan boleh turun, buku PR tetap kering. Itu kemenangan pertama hari ini."
         },
         {
          "who": "narasi",
          "text": "Chevyta mengangguk setuju sambil mengunci pintu. Mereka berangkat lebih awal dari biasanya."
         }
        ]
       },
       {
        "text": "Berangkat terburu-buru tanpa mengecek tas dan payung",
        "arah": "abaikan",
        "effects": {
         "stres": 5,
         "fokus": -4,
         "mood": -3
        },
        "flag": "x03_basah_panik",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla baru sadar payungnya tertinggal ketika sudah di ujung gang. Mereka harus kembali, dan sepatunya sudah terlanjur basah di bagian depan."
         },
         {
          "who": "Chevyta",
          "text": "Ini sebabnya Ibu bilang cek dulu, bukan lari dulu."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk dengan wajah cemberut. Senin hujan memang tidak butuh bantuan untuk jadi menyebalkan."
         }
        ]
       },
       {
        "text": "Mengeluh terus dan menyalahkan Ibu karena harus sekolah",
        "arah": "konflik",
        "effects": {
         "ibu": -4,
         "mood": -4,
         "stres": 4
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Kenapa sih harus sekolah waktu hujan? Ibu enak, tidak pakai seragam basah."
         },
         {
          "who": "Chevyta",
          "text": "Ibu juga harus keluar dan mengurus banyak hal, Kayla. Hujan tidak memilih siapa yang dia basahi."
         },
         {
          "who": "narasi",
          "text": "Mikayla diam. Ia tahu keluhannya tidak adil, tetapi kantuk membuat kata maaf terasa jauh."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Di luar, air mengalir di selokan dan motor lewat pelan-pelan. Mikayla menggenggam payungnya, siap menjalani hari biasa yang basah dari awal sampai akhir."
    }
   ]
  },
  {
   "bg": "transportasi",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
     "expr": "netral"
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
     "text": "Perjalanan ke sekolah hari itu seperti pelajaran kesabaran yang tidak ada di jadwal. Kendaraan merayap, kaca berembun, dan pengemudi di depan mereka menyalakan lampu hazard tanpa alasan yang jelas."
    },
    {
     "who": "Mikayla",
     "text": "Bu, Jakarta kalau hujan kenapa semua orang mendadak punya urusan penting?"
    },
    {
     "who": "Chevyta",
     "text": "Urusannya sama saja, jalannya yang jadi lebih sempit karena air dan orang hati-hati. Kita juga harus hati-hati."
    },
    {
     "who": "narasi",
     "text": "Mikayla menggambar lingkaran kecil di kaca berembun, lalu menghapusnya. Ia menghitung payung warna-warni di trotoar: merah, biru, kuning, dan satu payung besar yang menaungi tiga anak sekaligus."
    },
    {
     "who": "narasi",
     "text": "Chevyta menatap jam beberapa kali. Ia juga punya urusan sesudah mengantar, dan macet tidak peduli pada jadwal siapa pun di kota ini."
    },
    {
     "who": "Mikayla",
     "text": "Ibu nanti terlambat tidak?"
    },
    {
     "who": "Chevyta",
     "text": "Mungkin sedikit. Tidak apa-apa, Ibu sudah kabari. Yang penting kita sampai dengan aman."
    },
    {
     "who": "narasi",
     "text": "Jawaban itu menenangkan. Mikayla belajar bahwa terlambat karena hujan bukan akhir dunia, asal ada kabar dan tidak panik di jalan."
    },
    {
     "who": "narasi",
     "text": "Di persimpangan, seorang petugas mengatur kendaraan dengan jas hujan oranye. Mikayla melambai kecil, dan petugas itu mengangguk sambil tetap bekerja."
    },
    {
     "who": "Mikayla",
     "text": "Dia kayak pelatih formasi, Bu. Semua disuruh pindah pada hitungan yang benar."
    },
    {
     "who": "Chevyta",
     "text": "Bedanya, kelompoknya motor dan mobil. Jauh lebih susah diatur daripada penari."
    },
    {
     "who": "narasi",
     "text": "Mereka tertawa di tengah macet. Hujan tetap turun, tetapi suasana di dalam kendaraan tidak lagi seberat tadi pagi."
    },
    {
     "choice": {
      "prompt": "Macet hujan membuat perjalanan lama. Mikayla...",
      "options": [
       {
        "text": "Mengobrol dan memperhatikan kota tanpa mengeluh terus",
        "arah": "sehat",
        "effects": {
         "mental": 4,
         "mood": 4,
         "ibu": 3
        },
        "flag": "x03_sabar_macet",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla bercerita tentang kucing perpustakaan sekolah dan bertanya apakah kucing juga kesal pada hujan. Perjalanan lama terasa seperti waktu ngobrol tambahan."
         },
         {
          "who": "Chevyta",
          "text": "Kucing mungkin lebih pintar dari kita. Dia tidur saja sampai hujan selesai."
         },
         {
          "who": "narasi",
          "text": "Mikayla mengangguk iri. Tetapi ia sampai di sekolah dengan hati yang tidak terlalu kusut."
         }
        ]
       },
       {
        "text": "Terus menatap jam dan panik akan terlambat",
        "arah": "paksa",
        "effects": {
         "stres": 6,
         "mental": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Setiap menit terasa seperti tuduhan. Mikayla menggerakkan kaki gelisah sampai Ibu memintanya bernapas pelan."
         },
         {
          "who": "Chevyta",
          "text": "Panik tidak membuat jalan kosong, Kayla. Kita sudah berangkat lebih awal."
         },
         {
          "who": "narasi",
          "text": "Ia mencoba tenang, walau jam di tangannya tetap ia lirik berkali-kali."
         }
        ]
       },
       {
        "text": "Tertidur tanpa menyiapkan diri lalu bangun kaget",
        "arah": "abaikan",
        "effects": {
         "fokus": -3,
         "mood": -2
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla tertidur sebentar dan bangun ketika kendaraan berhenti mendadak. Rambutnya miring, tasnya belum dirapikan, dan sekolah sudah dekat."
         },
         {
          "who": "Mikayla",
          "text": "Aku tidur berapa lama? Rasanya seperti seminggu tapi juga lima detik."
         },
         {
          "who": "Chevyta",
          "text": "Cukup lama buat rambutmu bikin formasi sendiri."
         }
        ]
       }
      ]
     }
    },
    {
     "minigame": "perjalanan",
     "title": "Perjalanan Hujan Jakarta",
     "difficulty": 1
    },
    {
     "who": "narasi",
     "text": "Gerbang sekolah akhirnya terlihat di balik tirai hujan. Anak-anak berlari kecil dari kendaraan ke selasar, payung-payung terbuka dan tertutup seperti bunga yang bingung."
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
     "id": "penjual",
     "pos": "kanan",
     "expr": "senang"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Istirahat hari hujan, kantin sekolah terasa seperti tempat paling hangat di dunia. Bau mi, gorengan, dan teh manis bercampur dengan suara anak-anak yang sepatunya berdecit di lantai basah."
    },
    {
     "who": "Teman sebangku",
     "text": "Sepatuku bunyi setiap langkah. Aku seperti bawa musik sendiri, tapi musiknya jelek."
    },
    {
     "who": "Mikayla",
     "text": "Punyaku juga. Kita kelompok tari sepatu basah. Kak Lia pasti menolak kami."
    },
    {
     "who": "narasi",
     "text": "Mereka tertawa sambil membawa bekal ke meja yang jauh dari tampias. Mikayla membuka kotak nasinya dan menemukan ayam, sayur, dan telur puyuh yang ia lupa pernah diminta."
    },
    {
     "who": "narasi",
     "text": "Uang saku hari ini ia pakai untuk teh hangat. Bukan karena harus, tetapi karena tangan dingin dan hari hujan memang cocok dengan gelas hangat."
    },
    {
     "who": "Ibu kantin",
     "text": "Teh hangat satu. Hati-hati, masih panas. Jangan diminum sambil lari, nanti Ibu kantin yang panik."
    },
    {
     "who": "Mikayla",
     "text": "Siap, Bu. Saya minum sambil duduk seperti orang bertanggung jawab."
    },
    {
     "who": "narasi",
     "text": "Teman sebangkunya bercerita PR-nya hampir basah karena tasnya bocor. Mikayla menunjukkan kantong plastik bukunya dengan bangga yang tidak bisa ia sembunyikan."
    },
    {
     "who": "narasi",
     "text": "Sepatunya yang basah sejak pagi membuat kakinya dingin. Mikayla mengganti kaus kaki cadangan di ruang ganti sekolah dan berjanji tidak lagi berangkat tanpa mengecek payung.",
     "jika": "x03_basah_panik"
    },
    {
     "who": "narasi",
     "text": "Obrolan kantin berpindah dari hujan ke ulangan, lalu ke kucing perpustakaan yang hari ini tidur di atas keset seperti raja kecil. Tidak ada yang besar, dan justru itu enaknya."
    },
    {
     "who": "Mikayla",
     "text": "Hari biasa juga seru ya, kalau ada teh hangat."
    },
    {
     "who": "Teman sebangku",
     "text": "Dan gorengan. Jangan lupakan gorengan dalam sejarah."
    },
    {
     "choice": {
      "prompt": "Di kantin hari hujan, Mikayla mengatur jajan dan tenaganya. Ia...",
      "options": [
       {
        "text": "Makan bekal, minum teh hangat, dan menyisihkan uang saku",
        "arah": "sehat",
        "effects": {
         "kenyang": 6,
         "hidrasi": 4,
         "mood": 5
        },
        "flag": "x03_teh_hangat",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla kenyang nyaman dan tangannya hangat lagi. Sisa uang sakunya masuk saku khusus, bukan hilang jadi jajanan yang tidak ia inginkan."
         },
         {
          "who": "Mikayla",
          "text": "Perut aman, tangan hangat, sepatu masih bunyi. Dua dari tiga, lumayan."
         },
         {
          "who": "narasi",
          "text": "Temannya mengangkat gelas teh seperti bersulang untuk kemenangan kecil itu."
         }
        ]
       },
       {
        "text": "Jajan gorengan terlalu banyak sampai mengantuk di kelas",
        "arah": "abaikan",
        "effects": {
         "kenyang": 5,
         "stamina": -3,
         "mood": -2
        },
        "response": [
         {
          "who": "narasi",
          "text": "Gorengan hangat memang sulit ditolak, dan Mikayla mengambil lebih dari rencananya. Sesudahnya kantuk datang seperti tamu yang sudah tahu alamat."
         },
         {
          "who": "Teman sebangku",
          "text": "Kamu mau tidur di meja kantin?"
         },
         {
          "who": "Mikayla",
          "text": "Tidak. Aku cuma berkedip lama. Sangat lama."
         }
        ]
       },
       {
        "text": "Berbagi telur puyuh dengan teman yang bekalnya kurang",
        "arah": "sehat",
        "effects": {
         "kelompok": 3,
         "mood": 4,
         "kenyang": 4
        },
        "flag": "x03_berbagi_bekal",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menaruh dua telur puyuh di tutup kotak temannya. Hal kecil itu membuat makan siang mereka terasa seperti piknik di tengah hujan."
         },
         {
          "who": "Teman sebangku",
          "text": "Makasih. Besok gantian aku bawa kerupuk lebih."
         },
         {
          "who": "narasi",
          "text": "Persahabatan di sekolah sering bekerja seperti itu: kecil, bergantian, dan tidak perlu diumumkan."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Bel masuk berbunyi. Mikayla kembali ke kelas dengan sepatu yang masih berdecit, tetapi perut kenyang dan kepala lebih siap mengikuti pelajaran."
    }
   ]
  },
  {
   "bg": "rumah",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
     "expr": "lelah"
    },
    {
     "id": "chevyta",
     "pos": "kanan",
     "expr": "tekad"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Sore itu di rumah, kesalahpahaman kecil terjadi. Chevyta mengira hari ini ada latihan dan sudah menyiapkan tas Mikayla di dekat pintu, padahal jadwal Kelompok 2 minggu ini bergeser satu hari."
    },
    {
     "who": "Chevyta",
     "text": "Kayla, cepat mandi. Nanti terlambat latihan. Ibu sudah siapkan tasmu dari tadi."
    },
    {
     "who": "Mikayla",
     "text": "Bu, hari ini tidak ada latihan. Kak Lia bilang digeser besok. Aku sudah tulis di buku koreksi."
    },
    {
     "who": "Chevyta",
     "text": "Masa? Ibu ingatnya hari ini. Kamu yakin tidak salah dengar?"
    },
    {
     "who": "narasi",
     "text": "Nada Ibu bukan marah, tetapi yakin sekali. Mikayla merasa dadanya panas. Ia lelah dari sekolah hujan, dan dituduh salah dengar terasa tidak enak."
    },
    {
     "who": "narasi",
     "text": "Ia mengambil buku koreksinya dan menunjukkan catatan itu. Tulisan tangannya jelas: latihan digeser, besok, jam sama. Chevyta membaca dua kali, lalu diam sebentar."
    },
    {
     "who": "Chevyta",
     "text": "Ibu yang salah. Maaf ya, Ibu tadi terlalu yakin dan tidak cek dulu."
    },
    {
     "who": "narasi",
     "text": "Mikayla berkedip. Mendengar Ibu minta maaf dengan jelas ternyata terasa penting. Orang dewasa pun bisa keliru, dan mengakuinya tidak membuat Ibu jadi kurang hebat."
    },
    {
     "who": "Mikayla",
     "text": "Tidak apa-apa, Bu. Aku juga pernah salah jadwal. Kita impas."
    },
    {
     "who": "Chevyta",
     "text": "Bukan soal impas. Ibu harus dengarkan kamu dulu sebelum menyimpulkan. Terima kasih sudah menunjukkan catatannya dengan tenang."
    },
    {
     "who": "narasi",
     "text": "Tas latihan dikembalikan ke kamar. Sore yang tadinya tegang berubah jadi sore kosong yang langka, dan Mikayla hampir tidak tahu harus mengisinya dengan apa."
    },
    {
     "who": "narasi",
     "text": "Chevyta membuatkan cokelat hangat sebagai tanda damai, bukan sogokan, katanya. Mikayla menerimanya dengan senyum yang sudah kembali."
    },
    {
     "choice": {
      "prompt": "Ibu ternyata salah jadwal dan minta maaf. Mikayla menanggapi...",
      "options": [
       {
        "text": "Menerima maaf Ibu dan mengusulkan mengecek jadwal bersama",
        "arah": "sehat",
        "effects": {
         "ibu": 5,
         "mental": 4,
         "mood": 4
        },
        "flag": "x03_ibu_minta_maaf",
        "response": [
         {
          "who": "Mikayla",
          "text": "Besok-besok kita cek kalender bareng saja, Bu. Biar yang salah bukan kita, tapi kalendernya kalau dia berani."
         },
         {
          "who": "Chevyta",
          "text": "Setuju. Kalendernya kita awasi bersama."
         },
         {
          "who": "narasi",
          "text": "Mereka tertawa. Pelajaran sore itu sederhana dan besar: minta maaf itu kekuatan, bukan kekalahan."
         }
        ]
       },
       {
        "text": "Mengungkit kesalahan Ibu terus-menerus",
        "arah": "konflik",
        "effects": {
         "ibu": -4,
         "mood": -3,
         "stres": 4
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Tuh kan, Ibu salah. Aku bilang juga apa. Ibu sih tidak percaya."
         },
         {
          "who": "narasi",
          "text": "Chevyta sudah minta maaf, tetapi Mikayla terus mengulanginya sampai suasana jadi tidak enak lagi. Menang debat ternyata tidak selalu terasa menang."
         },
         {
          "who": "Chevyta",
          "text": "Ibu sudah akui salah, Kayla. Sekarang kita mau sore yang baik atau sore yang penuh ungkitan?"
         }
        ]
       },
       {
        "text": "Tetap ingin latihan sendiri agar sore tidak terbuang",
        "arah": "paksa",
        "effects": {
         "stamina": -5,
         "stres": 4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla merasa sore kosong harus diisi latihan sendiri, padahal badannya lelah dari hari hujan. Ibu mengingatkannya bahwa istirahat juga bagian jadwal."
         },
         {
          "who": "Chevyta",
          "text": "Hari tanpa latihan bukan hari terbuang. Badanmu sedang bekerja memulihkan diri."
         },
         {
          "who": "narasi",
          "text": "Ia akhirnya duduk dengan cokelat hangatnya, walau kakinya masih ingin bergerak."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Sore kosong itu mereka pakai untuk membaca, membereskan meja, dan menonton hujan yang mulai reda. Tidak ada musik sanggar, hanya suara tetes air dari atap."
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
     "text": "Akhir pekan, Chevyta mengajak Mikayla ke pasar. Daftar belanja mereka panjang: sayur, ayam, buah, bumbu, dan ikat rambut lagi karena ikat rambut di rumah ini punya bakat menghilang."
    },
    {
     "who": "Mikayla",
     "text": "Bu, ikat rambutku itu sebenarnya pergi ke mana? Aku beli banyak, yang ada selalu dua."
    },
    {
     "who": "Chevyta",
     "text": "Mungkin mereka punya sanggar sendiri. Latihannya rahasia, pulangnya tidak pernah."
    },
    {
     "who": "narasi",
     "text": "Pasar ramai dengan warna dan suara. Cabai merah menumpuk seperti gunung kecil, kangkung hijau segar, dan penjual buah menyusun mangga dengan rapi seperti formasi tari."
    },
    {
     "who": "Penjual",
     "text": "Mangganya manis, Bu. Buat anaknya yang penari itu cocok, biar tenaganya penuh."
    },
    {
     "who": "Mikayla",
     "text": "Bapak tahu saya penari?"
    },
    {
     "who": "Penjual",
     "text": "Ibumu cerita tiap belanja. Bangga dia, cuma pura-pura biasa saja."
    },
    {
     "who": "narasi",
     "text": "Chevyta pura-pura sibuk memilih tomat, tetapi telinganya merah sedikit. Mikayla tersenyum lebar. Ternyata Ibu bercerita tentang dirinya di pasar, di warung, mungkin di mana-mana."
    },
    {
     "who": "narasi",
     "text": "Mikayla bertugas memegang daftar dan mencoret yang sudah dibeli. Tugas itu ia jalani serius, walau godaan jajanan pasar datang dari segala arah: kue lapis, onde-onde, es dawet."
    },
    {
     "who": "Chevyta",
     "text": "Boleh pilih satu jajanan. Satu yang benar-benar kamu mau, bukan semua yang terlihat lucu."
    },
    {
     "who": "Mikayla",
     "text": "Itu sulit, Bu. Semuanya terlihat lucu dan enak. Pasar ini tidak adil."
    },
    {
     "who": "narasi",
     "text": "Mereka berjalan pelan di antara lapak. Mikayla belajar bahwa belanja keluarga juga soal mengatur uang, memilih yang segar, dan tidak membeli hanya karena lapar mata."
    },
    {
     "choice": {
      "prompt": "Di pasar, Mikayla membantu belanja keluarga. Ia...",
      "options": [
       {
        "text": "Menjaga daftar belanja dan memilih satu jajanan dengan sadar",
        "arah": "sehat",
        "effects": {
         "ibu": 4,
         "fokus": 4,
         "mood": 4
        },
        "flag": "x03_daftar_belanja",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mencoret daftar satu per satu dan akhirnya memilih kue lapis. Ia memakannya lapis demi lapis dengan puas, seperti membuka hadiah kecil."
         },
         {
          "who": "Mikayla",
          "text": "Daftar beres, jajanan dapat, ikat rambut baru juga. Pasar hari ini kalah sama kita."
         },
         {
          "who": "Chevyta",
          "text": "Kita tidak melawan pasar, Kayla. Kita cuma belanja dengan akal sehat."
         }
        ]
       },
       {
        "text": "Sibuk melihat jajanan sampai daftar belanja tertinggal",
        "arah": "abaikan",
        "effects": {
         "stres": 4,
         "fokus": -4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Daftar itu terselip di lapak buah dan mereka harus kembali mengambilnya. Untung penjual mangga menyimpannya sambil tertawa."
         },
         {
          "who": "Penjual",
          "text": "Daftarnya mau ikut jualan mangga katanya."
         },
         {
          "who": "narasi",
          "text": "Mikayla malu, tetapi sesudah itu ia memegang daftar itu lebih erat."
         }
        ]
       },
       {
        "text": "Merajuk ingin semua jajanan yang terlihat",
        "arah": "konflik",
        "effects": {
         "ibu": -3,
         "mood": -3,
         "stres": 3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menunjuk kue, es, dan onde-onde sekaligus. Ketika Ibu mengingatkan aturan satu jajanan, wajahnya langsung mendung seperti cuaca minggu itu."
         },
         {
          "who": "Chevyta",
          "text": "Kamu boleh kecewa, tapi aturannya tidak berubah karena wajah mendung."
         },
         {
          "who": "narasi",
          "text": "Ia akhirnya memilih satu dengan enggan. Kue itu tetap enak, walau gengsinya butuh waktu untuk mengakuinya."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Pulang dari pasar, tas belanja mereka penuh dan dapur akan wangi sore nanti. Mikayla membawa kantong buah dengan hati-hati, merasa ikut menjaga rumah dengan caranya sendiri."
    }
   ]
  },
  {
   "bg": "sanggar",
   "chars": [
    {
     "id": "mikayla-tari-sd",
     "pos": "kiri",
     "expr": "lelah"
    },
    {
     "id": "pelatih",
     "pos": "tengah",
     "expr": "netral"
    },
    {
     "id": "anggota1",
     "pos": "kanan",
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Latihan minggu itu terasa berat tanpa alasan besar. Mikayla tidak sakit, tidak cedera, hanya lelah yang menumpuk dari sekolah, hujan, dan hari-hari yang penuh."
    },
    {
     "who": "Kak Lia",
     "text": "Hari ini kita rapikan rangkaian tengah. Tidak perlu tenaga besar terus, yang penting bersih dan kompak."
    },
    {
     "who": "narasi",
     "text": "Mikayla mengikuti, tetapi gerakannya setengah detik lebih lambat dari biasanya. Cermin menunjukkan itu dengan jujur, dan ia harus menahan diri untuk tidak kesal pada tubuhnya sendiri."
    },
    {
     "who": "Kakak Kelompok 2",
     "text": "Kamu capek ya? Wajahmu kayak Senin."
    },
    {
     "who": "Mikayla",
     "text": "Hari ini memang rasanya Senin terus, padahal sudah bukan."
    },
    {
     "who": "Kakak Kelompok 2",
     "text": "Minum yang cukup waktu jeda. Aku juga pernah begitu, nanti juga lewat."
    },
    {
     "who": "narasi",
     "text": "Kak Lia memperhatikan dan tidak memaksa tempo naik. Ia memberi jeda minum lebih panjang dan mengingatkan semua anak bahwa lelah harus dikatakan, bukan disembunyikan."
    },
    {
     "who": "Kak Lia",
     "text": "Penari yang baik tahu keadaan badannya. Kalau capek, kita atur. Kalau sakit, kita berhenti dan cerita ke orang tua."
    },
    {
     "who": "narasi",
     "text": "Mikayla mengangguk. Di Kelompok 2 ia belajar bahwa mahir bukan berarti selalu kuat; mahir juga berarti jujur soal tenaga."
    },
    {
     "who": "narasi",
     "text": "Ia teringat Ibu yang minta maaf soal jadwal. Kejujuran kecil seperti itu ternyata bisa dilakukan di mana saja, termasuk di sanggar saat badan lelah.",
     "jika": "x03_ibu_minta_maaf"
    },
    {
     "who": "narasi",
     "text": "Rangkaian tengah akhirnya lebih bersih di pengulangan terakhir. Bukan yang terbaik yang pernah ia lakukan, tetapi cukup baik untuk hari yang lelah."
    },
    {
     "choice": {
      "prompt": "Badan Mikayla lelah di latihan biasa. Ia memilih...",
      "options": [
       {
        "text": "Mengaku lelah dan mengikuti tempo yang diatur pelatih",
        "arah": "sehat",
        "effects": {
         "fisik": 3,
         "pelatih": 4,
         "stamina": 4,
         "mental": 4
        },
        "flag": "x03_jujur_lelah",
        "response": [
         {
          "who": "Mikayla",
          "text": "Kak, aku agak capek hari ini. Aku tetap latihan, tapi mungkin tidak secepat biasanya."
         },
         {
          "who": "Kak Lia",
          "text": "Terima kasih sudah bilang. Kita jaga tekniknya, tenaganya tidak usah dipaksa."
         },
         {
          "who": "narasi",
          "text": "Latihan selesai tanpa drama. Mikayla pulang lelah, tetapi tidak hancur, dan itu perbedaan yang penting."
         }
        ]
       },
       {
        "text": "Menyembunyikan lelah dan memaksa tenaga penuh terus",
        "arah": "paksa",
        "effects": {
         "fisik": -6,
         "stamina": -7,
         "stres": 6
        },
        "flag": "x03_paksa_lelah",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla memaksa senyum dan tenaga besar sampai kakinya gemetar di rangkaian terakhir. Gerakannya justru berantakan, dan Kak Lia harus menghentikannya."
         },
         {
          "who": "Kak Lia",
          "text": "Mikayla, duduk. Minum. Kita tidak latihan untuk membuktikan kamu tidak bisa capek."
         },
         {
          "who": "narasi",
          "text": "Ia duduk dengan wajah panas. Tubuhnya sudah bicara dari tadi, ia saja yang tidak mau dengar."
         }
        ]
       },
       {
        "text": "Menari asal-asalan karena merasa hari ini tidak penting",
        "arah": "abaikan",
        "effects": {
         "kelompok": -4,
         "fokus": -4,
         "stres": 3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla membiarkan gerakannya kendor dan pandangannya kosong. Teman di sampingnya harus menyesuaikan diri agar formasi tidak rusak."
         },
         {
          "who": "Kak Lia",
          "text": "Hari biasa juga latihan, Mikayla. Kelompokmu mengandalkan kamu di posisimu."
         },
         {
          "who": "narasi",
          "text": "Ia membetulkan sikapnya. Lelah boleh, asal-asalan lain cerita."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Sesudah latihan, Mikayla duduk lebih lama dari biasanya sambil minum. Keringatnya mengering pelan-pelan, dan sore sanggar terasa tenang."
    }
   ]
  },
  {
   "bg": "sanggar-sore",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
     "expr": "netral"
    },
    {
     "id": "rani",
     "pos": "tengah",
     "expr": "tekad"
    },
    {
     "id": "salsa",
     "pos": "kanan",
     "expr": "sedih"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Di teras sanggar, Rani dan Salsa menunggu dengan wajah yang tidak biasa. Tidak ada candaan soal lantai. Salsa memegang tasnya erat-erat, Rani melipat tangan seperti orang yang sudah menyiapkan pidato."
    },
    {
     "who": "Rani",
     "text": "Kayla, kamu lupa ya? Kemarin kita janji jajan bareng sesudah jadwal kami. Kami tunggu, kamu tidak datang."
    },
    {
     "who": "Mikayla",
     "text": "Kemarin? Kemarin jadwalku digeser. Aku di rumah, hujan, terus Ibu salah jadwal juga. Aku kira kalian tahu."
    },
    {
     "who": "Salsa",
     "text": "Kami tidak tahu. Kamu tidak kabari. Aku sudah bawa jepit cadangan buat kamu, padahal."
    },
    {
     "who": "narasi",
     "text": "Suara Salsa pelan, dan justru itu yang membuat Mikayla merasa bersalah. Janji kecil ternyata tetap janji, apalagi bagi teman yang menunggu di teras sanggar."
    },
    {
     "who": "narasi",
     "text": "Mikayla ingin membela diri: hujan, jadwal geser, lelah, semuanya benar. Tetapi benar saja tidak menghapus rasa kecewa teman-temannya."
    },
    {
     "who": "Mikayla",
     "text": "Aku memang tidak kabari. Itu salahku. Aku pikir karena jadwalku berubah, semuanya otomatis berubah juga."
    },
    {
     "who": "Rani",
     "text": "Kami bukan kalender yang bisa berubah sendiri, Kayla."
    },
    {
     "who": "narasi",
     "text": "Kalimat Rani tajam tetapi adil. Mikayla menunduk, menatap sepatunya, dan mencari kata yang tidak terdengar seperti alasan."
    },
    {
     "who": "narasi",
     "text": "Di sekitar mereka anak-anak lain pulang sambil tertawa. Teras sanggar yang biasanya hangat terasa canggung, dan Mikayla sadar persahabatan juga butuh dirawat, bukan hanya diingat waktu senang."
    },
    {
     "who": "Salsa",
     "text": "Aku tidak marah besar. Aku cuma sedih. Kita sudah jarang bareng sejak kamu pindah barisan."
    },
    {
     "who": "narasi",
     "text": "Itu inti masalahnya. Bukan jajan yang batal, tetapi takut kehilangan teman pelan-pelan. Mikayla merasakannya juga, hanya belum pernah mengatakannya."
    },
    {
     "choice": {
      "prompt": "Rani dan Salsa kecewa karena janji yang terlupa. Mikayla...",
      "options": [
       {
        "text": "Minta maaf dengan jelas dan mengusulkan waktu baru yang pasti",
        "arah": "sehat",
        "effects": {
         "kelompok": 5,
         "mental": 4,
         "mood": 3
        },
        "flag": "x03_minta_maaf_teman",
        "response": [
         {
          "who": "Mikayla",
          "text": "Maaf ya. Aku salah tidak kabari. Minggu ini kita tentukan harinya sekarang, aku tulis di buku koreksi biar tidak lupa lagi."
         },
         {
          "who": "Salsa",
          "text": "Ditulis beneran ya. Bukan ditulis di ingatan yang suka hujan."
         },
         {
          "who": "narasi",
          "text": "Mereka menentukan hari dan Mikayla menulisnya di depan mereka. Canggungnya belum hilang semua, tetapi pintunya terbuka lagi."
         }
        ]
       },
       {
        "text": "Membela diri terus sampai teman makin kecewa",
        "arah": "konflik",
        "effects": {
         "kelompok": -5,
         "mood": -5,
         "stres": 5
        },
        "flag": "x03_bela_diri",
        "response": [
         {
          "who": "Mikayla",
          "text": "Kan aku sudah bilang jadwalku digeser. Bukan salahku sepenuhnya. Kalian juga bisa tanya dulu."
         },
         {
          "who": "Rani",
          "text": "Ya sudah. Kalau begitu tidak usah janji-janji lagi."
         },
         {
          "who": "narasi",
          "text": "Rani berjalan duluan, Salsa menyusul pelan. Mikayla berdiri sendiri di teras, menang alasan tetapi kehilangan sore yang baik."
         }
        ]
       },
       {
        "text": "Mengalihkan pembicaraan dan berharap masalah hilang sendiri",
        "arah": "abaikan",
        "effects": {
         "kelompok": -4,
         "mood": -4
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Eh, kalian sudah lihat ikat rambut baruku belum? Yang ini semoga tidak hilang."
         },
         {
          "who": "narasi",
          "text": "Tidak ada yang tertawa. Candaan di waktu yang salah terasa seperti menutup pintu pelan-pelan."
         },
         {
          "who": "Salsa",
          "text": "Kayla, kami lagi serius."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Chevyta datang menjemput dan membaca suasana dalam sekali lihat. Ia tidak ikut campur di teras, hanya menunggu Mikayla selesai dengan teman-temannya sendiri."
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
     "text": "Malam itu Mikayla duduk di kamar dengan buku koreksi terbuka. Halaman tekniknya rapi, tetapi halaman hidupnya terasa berantakan oleh satu janji kecil yang terlupa."
    },
    {
     "who": "Chevyta",
     "text": "Mau cerita soal tadi di teras? Ibu tidak akan langsung memberi nasihat, janji."
    },
    {
     "who": "Mikayla",
     "text": "Rani sama Salsa kecewa. Aku lupa kabari janji jajan. Terus Salsa bilang kita sudah jarang bareng."
    },
    {
     "who": "Chevyta",
     "text": "Itu memang bisa terasa sedih. Kamu juga merasa begitu?"
    },
    {
     "who": "Mikayla",
     "text": "Iya. Aku senang di Kelompok 2, tapi aku kangen bareng mereka terus. Bisa dua-duanya ya, Bu?"
    },
    {
     "who": "Chevyta",
     "text": "Bisa. Kamu sudah tahu itu dari dulu. Senang dan kangen bisa duduk bareng."
    },
    {
     "who": "narasi",
     "text": "Mikayla tersenyum kecil. Ibu tidak menyelesaikan masalahnya untuknya, dan ia bersyukur. Ini teman-temannya, janjinya, dan minta maafnya sendiri."
    },
    {
     "who": "narasi",
     "text": "Tanggal jajan baru sudah tertulis di buku koreksinya, di antara catatan formasi dan pengingat minum. Mikayla melingkari tanggal itu dua kali.",
     "jika": "x03_minta_maaf_teman"
    },
    {
     "who": "narasi",
     "text": "Kata-kata pembelaannya tadi terngiang lagi. Mikayla tahu ia harus minta maaf sungguhan, bukan menunggu teman-temannya lupa sendiri.",
     "jika": "x03_bela_diri"
    },
    {
     "who": "narasi",
     "text": "Ia menyiapkan pakaian sekolah besok dan mengecek PR. Hidup biasa tetap berjalan, bahkan ketika hati sedang tidak rapi."
    },
    {
     "who": "Mikayla",
     "text": "Besok aku sekolah, terus belajar, terus... jadi teman yang lebih baik. Itu juga latihan ya, Bu?"
    },
    {
     "who": "Chevyta",
     "text": "Latihan seumur hidup. Untungnya kamu sudah mulai."
    },
    {
     "choice": {
      "prompt": "Malam sesudah konflik kecil, Mikayla menata perasaannya dengan...",
      "options": [
       {
        "text": "Menulis perasaannya dan rencana memperbaikinya",
        "arah": "sehat",
        "effects": {
         "mental": 4,
         "mood": 3,
         "tidur": 4
        },
        "flag": "x03_tulis_jurnal",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla menulis apa yang terjadi tanpa menghias dirinya jadi pahlawan. Di bawahnya ia menulis rencana: kabari, tepati, dengarkan."
         },
         {
          "who": "Mikayla",
          "text": "Tiga kata lagi. Hidupku penuh tiga kata."
         },
         {
          "who": "narasi",
          "text": "Ia menutup buku dan merasa sedikit lebih ringan. Masalahnya belum selesai, tetapi arahnya jelas."
         }
        ]
       },
       {
        "text": "Mengulang percakapan teras di kepala sampai larut",
        "arah": "paksa",
        "effects": {
         "tidur": -5,
         "stres": 5,
         "mental": -2
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla memutar ulang setiap kalimat sampai kepalanya lelah. Ia membayangkan jawaban yang lebih baik, tetapi malam tidak bisa mengulang sore."
         },
         {
          "who": "Mikayla",
          "text": "Kalau tadi aku bilang begitu saja..."
         },
         {
          "who": "narasi",
          "text": "Ia baru tidur ketika sudah sangat mengantuk. Besok ia harus memperbaiki dengan tindakan, bukan lamunan."
         }
        ]
       },
       {
        "text": "Berpura-pura tidak peduli dan tidur dengan hati kusut",
        "arah": "abaikan",
        "effects": {
         "mood": -3,
         "stres": 3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla bilang pada dirinya itu masalah kecil, tetapi dadanya tetap sesak. Pura-pura tidak peduli ternyata pekerjaan yang melelahkan."
         },
         {
          "who": "Chevyta",
          "text": "Kalau besok mau cerita lagi, Ibu ada."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk dalam gelap. Kadang itu cukup untuk satu malam."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Hujan turun lagi pelan di luar jendela. Mikayla mendengarkannya sampai tertidur, dengan buku koreksi dan janji baru di meja samping tempat tidur."
    }
   ]
  },
  {
   "bg": "perpustakaan",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "kiri",
     "expr": "netral"
    },
    {
     "id": "guru",
     "pos": "kanan",
     "expr": "netral"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Beberapa hari kemudian, kelas Mikayla mendapat tugas membaca di perpustakaan sekolah. Ruangan itu bau kertas dan kayu, kipasnya pelan, dan kucing penjaga tidur di dekat pintu seperti biasa."
    },
    {
     "who": "Guru",
     "text": "Pilih satu buku cerita atau pengetahuan, baca dua puluh menit, lalu tulis tiga hal yang kamu pelajari."
    },
    {
     "who": "narasi",
     "text": "Mikayla menemukan buku tentang tarian tradisional Indonesia. Halamannya penuh foto kostum warna-warni, dan ia mencari Betawi dengan jari yang tidak sabar."
    },
    {
     "who": "Mikayla",
     "text": "Ada Sirih Kuning. Bu, ini tarian yang aku tes dulu. Ternyata ceritanya tentang penyambutan dan kegembiraan."
    },
    {
     "who": "Guru",
     "text": "Bagus. Tulis yang kamu pelajari, bukan hanya yang sudah kamu tahu."
    },
    {
     "who": "narasi",
     "text": "Mikayla membaca pelan-pelan. Ia belajar bahwa tari yang ia latih punya sejarah, makna, dan orang-orang yang menjaganya jauh sebelum ia lahir."
    },
    {
     "who": "narasi",
     "text": "Rasa bangganya berubah bentuk. Bukan hanya bangga karena bisa, tetapi bangga karena ikut menjaga sesuatu yang lebih besar dari dirinya."
    },
    {
     "who": "Teman sebangku",
     "text": "Kamu serius banget. Bukuku tentang dinosaurus, mereka tidak bisa menari."
    },
    {
     "who": "Mikayla",
     "text": "Dinosaurus menari pasti formasinya berantakan. Ekornya saja sudah masalah."
    },
    {
     "who": "narasi",
     "text": "Mereka menahan tawa di perpustakaan sampai bahu berguncang. Guru menoleh, dan mereka cepat-cepat kembali membaca dengan wajah paling rajin sedunia."
    },
    {
     "who": "narasi",
     "text": "Mikayla menulis tiga hal yang ia pelajari dan satu pertanyaan untuk Kak Lia nanti. Sekolah dan sanggar ternyata bisa saling memberi, bukan hanya berebut waktu."
    },
    {
     "choice": {
      "prompt": "Tugas perpustakaan membuka cerita di balik tarian. Mikayla...",
      "options": [
       {
        "text": "Membaca sungguhan dan mencatat pertanyaan untuk pelatih",
        "arah": "sehat",
        "effects": {
         "fokus": 5,
         "mental": 4,
         "motivasi": 4
        },
        "flag": "x03_baca_tari",
        "response": [
         {
          "who": "narasi",
          "text": "Catatan Mikayla rapi dan penuh rasa ingin tahu. Ia ingin bertanya pada Kak Lia tentang makna gerakan penyambutan yang ia latih."
         },
         {
          "who": "Mikayla",
          "text": "Ternyata tanganku selama ini bercerita. Aku saja yang belum tahu ceritanya."
         },
         {
          "who": "narasi",
          "text": "Pikiran itu akan ia bawa ke latihan berikutnya, seperti bekal yang tidak bisa dimakan tetapi mengenyangkan."
         }
        ]
       },
       {
        "text": "Hanya melihat gambar dan menyalin judul untuk tugas",
        "arah": "abaikan",
        "effects": {
         "fokus": -4
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla membolak-balik halaman tanpa membaca. Tugasnya selesai cepat, tetapi kosong, dan guru bisa melihat bedanya."
         },
         {
          "who": "Guru",
          "text": "Tiga hal yang kamu pelajari, Mikayla. Bukan tiga gambar yang kamu lihat."
         },
         {
          "who": "narasi",
          "text": "Ia kembali membaca dengan enggan, lalu diam-diam tertarik juga pada isinya."
         }
        ]
       },
       {
        "text": "Mencoba membaca seluruh buku dalam dua puluh menit",
        "arah": "paksa",
        "effects": {
         "stres": 4,
         "fokus": 3,
         "stamina": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla membaca terlalu cepat sampai kepalanya penuh dan tidak ada yang benar-benar tinggal. Ia harus mengulang bagian Betawi pelan-pelan."
         },
         {
          "who": "Mikayla",
          "text": "Oke, buku juga tidak suka dikejar. Sama seperti tempo."
         },
         {
          "who": "narasi",
          "text": "Pelajaran yang sama datang dari mana-mana minggu ini."
         }
        ]
       }
      ]
     }
    },
    {
     "minigame": "belajar",
     "title": "Membaca Cerita Tari",
     "difficulty": 1
    },
    {
     "who": "narasi",
     "text": "Bel berbunyi dan anak-anak mengembalikan buku. Mikayla menaruh bukunya dengan hati-hati, seolah berterima kasih pada halaman-halaman yang baru ia kenal."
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
     "text": "Hari janji baru akhirnya datang. Sesudah jadwal sanggar mereka yang berbeda selesai, Mikayla, Rani, dan Salsa bertemu di taman kecil dekat sanggar dengan jajanan warung dan tikar tipis."
    },
    {
     "who": "Rani",
     "text": "Aku datang untuk memastikan kalender manusia ini menepati janji."
    },
    {
     "who": "Mikayla",
     "text": "Aku datang lebih awal, bawa camilan, dan sudah kabari dua kali. Aku belajar dari kesalahan dengan sangat berlebihan."
    },
    {
     "who": "Salsa",
     "text": "Dua kali kabari itu bagus. Tiga kali baru berlebihan."
    },
    {
     "who": "narasi",
     "text": "Mereka tertawa, dan tawa itu terasa seperti pintu yang dibuka lebar lagi. Mikayla membagikan roti dan buah potong, Rani membawa kerupuk, Salsa membawa tisu karena Salsa selalu membawa tisu."
    },
    {
     "who": "narasi",
     "text": "Sebelum makan, Mikayla minta maaf sungguhan atas pembelaan dirinya di teras. Rani mengangguk pelan, Salsa tersenyum, dan sore itu bisa dimulai dengan bersih.",
     "jika": "x03_bela_diri"
    },
    {
     "who": "narasi",
     "text": "Obrolan mereka melompat ke mana-mana: latihan, sekolah, kucing perpustakaan, ikat rambut yang hilang, dan apakah selendang bisa dipakai menyapu kalau darurat."
    },
    {
     "who": "Kak Lia",
     "text": "Tidak bisa, dan jangan coba-coba."
    },
    {
     "who": "narasi",
     "text": "Kak Lia lewat sambil membawa tasnya dan mendengar bagian terakhir saja. Ketiganya tertawa sampai Rani harus memegang perutnya."
    },
    {
     "who": "Mikayla",
     "text": "Aku kangen begini. Kita tentukan saja waktu bareng tiap minggu, tidak usah menunggu jadwal kebetulan sama."
    },
    {
     "who": "Salsa",
     "text": "Setuju. Aku tulis di catatanku. Catatanku tidak pernah hujan."
    },
    {
     "who": "Rani",
     "text": "Dan kalau ada yang lupa, hukumannya traktir kerupuk. Hukum yang adil."
    },
    {
     "who": "narasi",
     "text": "Sore di taman itu tidak istimewa bagi siapa pun selain mereka bertiga. Langit cerah sesudah berhari-hari hujan, dan Mikayla merasa minggu yang kusut perlahan rapi lagi."
    },
    {
     "choice": {
      "prompt": "Persahabatan mereka dirawat kembali di taman. Mikayla...",
      "options": [
       {
        "text": "Mengusulkan waktu bertemu tetap setiap minggu",
        "arah": "sehat",
        "effects": {
         "kelompok": 5,
         "mood": 6,
         "mental": 3
        },
        "flag": "x03_waktu_teman",
        "response": [
         {
          "who": "narasi",
          "text": "Mereka memilih satu sore yang cocok untuk semua dan menuliskannya di tiga buku berbeda. Janji itu kini punya tiga penjaga."
         },
         {
          "who": "Salsa",
          "text": "Kalau satu lupa, dua yang lain mengingatkan. Sistem yang bagus."
         },
         {
          "who": "narasi",
          "text": "Mikayla tersenyum. Persahabatan ternyata juga bisa dijadwalkan tanpa kehilangan serunya."
         }
        ]
       },
       {
        "text": "Menikmati sore itu tanpa membuat rencana berikutnya",
        "arah": "abaikan",
        "effects": {
         "kelompok": -3,
         "mood": -2
        },
        "response": [
         {
          "who": "narasi",
          "text": "Sore itu menyenangkan, tetapi tidak ada yang menentukan pertemuan berikutnya. Mikayla tahu kebetulan tidak selalu bisa diandalkan."
         },
         {
          "who": "Rani",
          "text": "Besok-besok jangan hilang lagi ya."
         },
         {
          "who": "narasi",
          "text": "Ia mengangguk, walau janji tanpa tanggal terasa lebih rapuh."
         }
        ]
       },
       {
        "text": "Berjanji terlalu banyak agar teman tidak kecewa lagi",
        "arah": "paksa",
        "effects": {
         "stres": 4,
         "kelompok": 2
        },
        "response": [
         {
          "who": "Mikayla",
          "text": "Aku janji akan selalu ada, setiap hari, kapan pun kalian mau."
         },
         {
          "who": "Salsa",
          "text": "Kayla, kamu punya sekolah dan latihan. Janji yang bisa ditepati saja."
         },
         {
          "who": "narasi",
          "text": "Mikayla tertawa malu. Teman yang baik ternyata juga menjaga kita dari janji yang mustahil."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Mereka pulang sebelum magrib dengan tikar dilipat dan sampah dibuang rapi. Taman kecil itu ditinggalkan bersih, seperti ruangan sanggar sesudah latihan yang baik."
    }
   ]
  },
  {
   "bg": "kamar",
   "chars": [
    {
     "id": "mikayla-sd",
     "pos": "tengah",
     "expr": "senang"
    }
   ],
   "lines": [
    {
     "who": "narasi",
     "text": "Minggu-minggu biasa di Kelompok 2 terus berjalan. Ada hujan dan macet, PR dan kantin, latihan lelah dan latihan bagus, konflik kecil dan minta maaf yang melegakan."
    },
    {
     "who": "narasi",
     "text": "Mikayla menatap kalender keluarga di dinding. Kotak-kotaknya penuh, tetapi tidak sesak. Ada sekolah, sanggar, istirahat, pasar, dan kini waktu teman yang ditulis dengan spidol hijau."
    },
    {
     "who": "Chevyta",
     "text": "Minggu ini bagaimana, penari mahir?"
    },
    {
     "who": "Mikayla",
     "text": "Biasa saja, Bu. Maksudku, biasa yang bagus. Aku lelah, aku salah, aku minta maaf, aku belajar soal Sirih Kuning, terus jajan di taman."
    },
    {
     "who": "Chevyta",
     "text": "Itu minggu yang penuh untuk ukuran biasa."
    },
    {
     "who": "narasi",
     "text": "Mikayla tertawa dan menyiapkan tas besok. Ia tidak menunggu kabar besar apa pun; hidupnya sudah cukup ramai dengan hal-hal kecil yang nyata."
    },
    {
     "who": "narasi",
     "text": "Ia ingat latihan ketika ia mengaku lelah dan pelatih mengatur tempo. Kejujuran itu kini jadi bagian dari caranya berlatih, sama seperti pemanasan.",
     "jika": "x03_jujur_lelah"
    },
    {
     "who": "narasi",
     "text": "Kakinya sudah pulih dari latihan yang ia paksakan, tetapi pelajarannya tinggal. Badan yang didengarkan ternyata bekerja lebih lama daripada badan yang dimarahi.",
     "jika": "x03_paksa_lelah"
    },
    {
     "who": "narasi",
     "text": "Di buku koreksinya, halaman minggu ini berisi teknik dan juga kalimat kecil di pojok: kabari teman, dengarkan badan, Ibu juga bisa salah dan itu tidak apa-apa."
    },
    {
     "who": "Mikayla",
     "text": "Bu, aku tulis Ibu bisa salah di buku koreksi. Boleh tidak?"
    },
    {
     "who": "Chevyta",
     "text": "Boleh. Tulis juga Ibu bisa minta maaf. Biar lengkap."
    },
    {
     "who": "narasi",
     "text": "Mereka tertawa bersama di kamar yang hangat. Di luar, Jakarta malam berbunyi pelan, dan besok adalah hari biasa lain yang siap dijalani."
    },
    {
     "choice": {
      "prompt": "Sebelum tidur di akhir minggu biasa, Mikayla...",
      "options": [
       {
        "text": "Bersyukur untuk hal kecil dan tidur cukup",
        "arah": "sehat",
        "effects": {
         "tidur": 7,
         "mental": 4,
         "mood": 5
        },
        "flag": "x03_minggu_tenang",
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla memikirkan teh hangat, kue lapis pasar, taman sore, dan maaf yang diterima. Daftar syukurnya panjang untuk minggu yang katanya biasa."
         },
         {
          "who": "Mikayla",
          "text": "Ternyata biasa itu banyak isinya."
         },
         {
          "who": "narasi",
          "text": "Ia tidur nyenyak, siap untuk sekolah, latihan, dan apa pun yang dibawa minggu berikutnya."
         }
        ]
       },
       {
        "text": "Merencanakan semua minggu depan sampai larut malam",
        "arah": "paksa",
        "effects": {
         "tidur": -5,
         "stres": 4,
         "stamina": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla mencoba mengatur tujuh hari ke depan dalam satu malam sampai kepalanya penuh. Kalender memang berguna, tetapi malam adalah untuk tidur."
         },
         {
          "who": "Chevyta",
          "text": "Besok masih ada, Kayla. Tidak usah dijalani semua sekarang."
         },
         {
          "who": "narasi",
          "text": "Ia menutup buku dengan enggan dan akhirnya memejamkan mata."
         }
        ]
       },
       {
        "text": "Tidur tanpa menyiapkan tas dan pakaian besok",
        "arah": "abaikan",
        "effects": {
         "tidur": -4,
         "fokus": -3
        },
        "response": [
         {
          "who": "narasi",
          "text": "Mikayla langsung tidur dan membiarkan besok pagi mengurus dirinya sendiri. Besok pagi biasanya tidak senang diberi tugas tambahan."
         },
         {
          "who": "Mikayla",
          "text": "Besok aku pasti ingat semua."
         },
         {
          "who": "narasi",
          "text": "Kalimat terkenal itu menggantung di kamar gelap, menunggu dibuktikan atau disangkal alarm."
         }
        ]
       }
      ]
     }
    },
    {
     "who": "narasi",
     "text": "Tidak ada pengumuman besar minggu itu, tidak ada panggung baru. Hanya seorang anak kelas empat yang belajar menari, bersekolah, berteman, dan pulang ke rumah yang hangat, satu hari biasa pada satu waktu."
    }
   ]
  }
 ]
}
];
