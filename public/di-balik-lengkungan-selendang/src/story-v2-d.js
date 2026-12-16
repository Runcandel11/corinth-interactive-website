window.STORY_V2_D=[
 {
  "id": "x10",
  "insertAfter": 7,
  "fase": "Kelas 6 SD",
  "title": "Senin Sesudah Lampu Besar",
  "subtitle": "Kelas 6 — tepuk tangan selesai, pekerjaan rumah menunggu",
  "scenes": [
   {
    "bg": "kamar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "lelah"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Alarm berbunyi pada jam yang sama seperti hari-hari lain, seolah-olah kemarin tidak ada panggung besar, barisan kehormatan, dan tepuk tangan yang membuat dadanya bergetar. Mikayla mematikan bunyi itu, duduk di tepi tempat tidur, lalu menunggu kepalanya menyusul badannya bangun."
     },
     {
      "who": "narasi",
      "text": "Selendangnya tergantung rapi sesudah dicuci. Di bawahnya ada tas sekolah yang resletingnya belum tertutup, buku matematika menyembul seperti sedang mengintip. Dua benda itu tampak seperti dua kehidupan yang semalam lupa berunding siapa yang berangkat lebih dulu."
     },
     {
      "who": "Mikayla",
      "text": "Kemarin nari di depan Menteri Kebudayaan. Hari ini... pecahan campuran."
     },
     {
      "who": "narasi",
      "text": "Ia mengucapkannya pelan, lalu tertawa sendiri. Tidak ada pengeras suara yang memanggil namanya pagi ini. Hanya bunyi sendok dari dapur, air mendidih, dan Ibu yang sudah bergerak lebih cepat daripada matahari."
     },
     {
      "who": "Chevyta",
      "text": "Mikayla, sudah bangun? Jangan jawab pakai dengkur ya."
     },
     {
      "who": "Mikayla",
      "text": "Sudah, Bu. Badanku bangun. Semangatku masih di belakang panggung."
     },
     {
      "who": "Chevyta",
      "text": "Semangat boleh menyusul. Kaki kamu ke kamar mandi dulu."
     },
     {
      "who": "narasi",
      "text": "Kakinya memang terasa berat, bukan sakit, hanya seperti sudah dipakai berjalan jauh di dalam mimpi. Mikayla menggerakkan jari-jari kakinya, menarik napas, dan mengingat nasihat Kak Lia bahwa lelah sesudah tampil tidak perlu dilawan dengan pamer kuat."
     },
     {
      "who": "narasi",
      "text": "Di cermin, wajahnya masih wajah anak kelas enam biasa. Rambut berantakan, mata belum sepenuhnya terbuka, ada bekas bantal di pipi. Aneh rasanya: hari terbesar dalam hidupnya tidak meninggalkan tanda megah apa pun kecuali rasa kantuk dan jepit rambut yang entah tertinggal di mana."
     },
     {
      "choice": {
       "prompt": "Pagi sesudah panggung besar terasa sangat biasa. Bagaimana Mikayla memulainya?",
       "options": [
        {
         "text": "Mandi, merapikan tas, dan mengecek PR sebelum sarapan",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fokus": 4,
          "stres": -3
         },
         "flag": "x10_cek_pr",
         "response": [
          {
           "who": "narasi",
           "text": "Air membuat kepalanya jernih sedikit demi sedikit. Ia membuka buku matematika, menandai dua soal yang belum selesai, dan tidak berpura-pura semuanya beres. Mengetahui yang belum beres ternyata lebih menenangkan daripada menebak-nebak."
          },
          {
           "who": "Mikayla",
           "text": "Dua soal. Bukan dua puluh. Oke, hidup masih masuk akal."
          },
          {
           "who": "narasi",
           "text": "Ia memasukkan penghapus, penggaris, dan buku catatan ke tas. Jepit rambut yang hilang belum ketemu, tetapi pagi itu tidak lagi terasa seperti kekacauan."
          }
         ]
        },
        {
         "text": "Tidur lagi sampai Ibu memanggil untuk ketiga kalinya",
         "arah": "abaikan",
         "effects": {
          "tidur": 3,
          "stres": 4,
          "fokus": -3
         },
         "flag": "x10_bangun_telat",
         "response": [
          {
           "who": "narasi",
           "text": "Sepuluh menit tambahan itu terasa seperti hadiah, sampai panggilan ketiga Ibu datang dengan nada yang tidak menyediakan ruang negosiasi. Mikayla bangun lebih kaget daripada segar."
          },
          {
           "who": "Chevyta",
           "text": "Penari panggung besar juga bisa terlambat sekolah ternyata."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Tepuk tangannya nggak bisa ditukar jadi surat izin."
          },
          {
           "who": "narasi",
           "text": "Ia berpakaian sambil mencari kaus kaki, dan PR di dalam tas tetap menjadi misteri yang belum ia buka."
          }
         ]
        },
        {
         "text": "Membuka foto-foto tampil dan lupa waktu sampai sarapan dingin",
         "arah": "paksa",
         "effects": {
          "mood": 3,
          "kenyang": -4,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Foto pertama membuatnya tersenyum. Foto kesepuluh membuatnya memeriksa posisi tangannya. Foto berikutnya sudah bukan kenangan lagi, melainkan pemeriksaan yang tidak diminta siapa pun."
          },
          {
           "who": "Chevyta",
           "text": "Mikayla, nasinya sudah tidak mengepul."
          },
          {
           "who": "Mikayla",
           "text": "Sebentar, Bu. Tanganku di foto ini kurang—"
          },
          {
           "who": "Chevyta",
           "text": "Tanganmu sudah pulang dari panggung. Sekarang tangan itu dipakai makan dulu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Ketika akhirnya keluar kamar, Mikayla menyentuh ujung selendang yang tergantung. Kain itu dingin dan bersih. Kemarin kain itu bergerak di bawah lampu besar; pagi ini ia hanya diam, menunggu hari latihan berikutnya seperti semua orang menunggu giliran."
     }
    ]
   },
   {
    "bg": "dapur",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "lelah"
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
      "text": "Di dapur ada nasi hangat, telur dadar yang pinggirnya sedikit garing, dan tumis sayur yang warnanya membuat meja terlihat lebih hidup. Ibu menuang teh sambil menatap Mikayla seperti sedang memeriksa apakah anaknya benar-benar sudah kembali dari panggung."
     },
     {
      "who": "Chevyta",
      "text": "Makan yang benar. Kemarin kamu cuma makan sedikit sebelum tampil, Ibu lihat."
     },
     {
      "who": "Mikayla",
      "text": "Perutku kemarin penuh deg-degan, Bu. Nasi nggak dapat tempat duduk."
     },
     {
      "who": "Chevyta",
      "text": "Hari ini deg-degannya sudah pulang. Nasinya boleh duduk."
     },
     {
      "who": "narasi",
      "text": "Mikayla menyuap pelan-pelan. Rasa telur dan kecap manis mengembalikan sesuatu yang semalam hilang oleh keramaian. Ternyata bangga juga membuat orang lupa lapar, lalu lapar datang pagi-pagi menagih dengan sopan tetapi tegas."
     },
     {
      "who": "narasi",
      "text": "Ibu meletakkan kotak bekal di dekat tas. Di dalamnya ada roti isi, potongan buah, dan sendok kecil yang hampir selalu pulang dalam keadaan misterius. Botol minum Mikayla sudah terisi penuh, karena Ibu tampaknya memiliki ingatan cadangan untuk seluruh keluarga."
     },
     {
      "who": "Mikayla",
      "text": "Bu, uang jajanku masih boleh? Aku kan sudah bawa bekal."
     },
     {
      "who": "Chevyta",
      "text": "Boleh secukupnya. Bekal itu makanan, bukan hukuman. Tapi jangan semua uang habis sebelum istirahat kedua."
     },
     {
      "who": "Mikayla",
      "text": "Kalau ada es yang memanggil-manggil?"
     },
     {
      "who": "Chevyta",
      "text": "Es tidak punya mulut. Yang memanggil itu keinginan kamu."
     },
     {
      "who": "narasi",
      "text": "Mikayla tertawa sampai harus berhenti mengunyah. Di luar, suara motor dan penjual keliling mulai ramai. Hari Senin tidak peduli siapa yang kemarin ditonton tamu kehormatan; jalanan tetap meminta semua orang berangkat tepat waktu."
     },
     {
      "choice": {
       "prompt": "Bekal dan uang jajan sudah siap. Apa yang Mikayla bawa dengan sadar pagi ini?",
       "options": [
        {
         "text": "Bekal, air minum penuh, dan uang jajan secukupnya",
         "arah": "sehat",
         "effects": {
          "kenyang": 4,
          "hidrasi": 5,
          "stamina": 3,
          "ibu": 3
         },
         "flag": "x10_bekal_lengkap",
         "response": [
          {
           "who": "narasi",
           "text": "Tasnya bertambah berat sedikit, tetapi berat yang masuk akal. Mikayla tahu dirinya versi lapar di jam istirahat tidak pandai mengambil keputusan, jadi dirinya versi pagi membantu lebih dulu."
          },
          {
           "who": "Chevyta",
           "text": "Nah. Itu namanya persiapan, bukan cuma semangat."
          },
          {
           "who": "Mikayla",
           "text": "Aku belajar dari peniti cadangan Ibu."
          }
         ]
        },
        {
         "text": "Menolak bekal karena ingin jajan saja di kantin",
         "arah": "abaikan",
         "effects": {
          "kenyang": -3,
          "ibu": -3,
          "mood": 2
         },
         "flag": "x10_tanpa_bekal",
         "response": [
          {
           "who": "Mikayla",
           "text": "Hari ini aku jajan saja ya, Bu. Kemarin kan hari besar."
          },
          {
           "who": "Chevyta",
           "text": "Hari besar tidak membuat kantin selalu punya yang kamu mau."
          },
          {
           "who": "narasi",
           "text": "Ibu tidak memaksa, hanya memasukkan botol minum ke tasnya. Mikayla berangkat dengan keyakinan anak yang belum melihat antrean kantin hari Senin."
          }
         ]
        },
        {
         "text": "Makan terburu-buru sambil memakai sepatu",
         "arah": "paksa",
         "effects": {
          "stamina": -3,
          "stres": 4,
          "kenyang": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Satu tangan memegang sendok, tangan lain menarik tali sepatu. Hasilnya bukan kecepatan, melainkan nasi yang hampir jatuh dan simpul sepatu yang bentuknya tidak diakui ilmu apa pun."
          },
          {
           "who": "Chevyta",
           "text": "Duduk. Lima menit makan tidak akan merobohkan sekolah."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Aku tadi mode belakang panggung."
          },
          {
           "who": "narasi",
           "text": "Ia duduk lagi, mengunyah benar-benar, dan anehnya justru selesai lebih cepat."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sebelum berangkat, Ibu merapikan kerah seragamnya. Sentuhan kecil itu sama seperti sebelum tampil kemarin, hanya kostumnya berbeda. Mikayla sadar Ibu memang selalu menyiapkan dia untuk panggung apa pun, termasuk panggung bernama kelas enam."
     },
     {
      "who": "Chevyta",
      "text": "Kalau teman-teman bertanya, cerita secukupnya. Kalau capek, kamu boleh bilang capek."
     },
     {
      "who": "Mikayla",
      "text": "Boleh juga bilang PR-ku belum dua soal?"
     },
     {
      "who": "Chevyta",
      "text": "Itu jangan diumumkan. Itu dikerjakan."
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
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Berita ternyata berjalan lebih cepat daripada Mikayla. Belum sampai kelas, dua teman sudah menunggunya di dekat tangga dengan wajah orang yang membawa pertanyaan yang sudah dipanaskan sejak semalam."
     },
     {
      "who": "Teman sekelas",
      "text": "Mikayla! Kamu beneran nari di depan Menteri Kebudayaan?"
     },
     {
      "who": "Mikayla",
      "text": "Beneran. Tapi aku nggak salaman, nggak ngobrol, dan nggak ditanya PR."
     },
     {
      "who": "Teman sekelas",
      "text": "Deg-degan nggak? Lampunya gede? Kamu salah nggak? Terus pulangnya makan apa?"
     },
     {
      "who": "narasi",
      "text": "Pertanyaan itu datang seperti musik yang temponya dinaikkan tanpa izin. Mikayla tertawa, tetapi di dalam dadanya ada bagian kecil yang ingin menyimpan hari kemarin tetap utuh, bukan dipotong-potong menjadi jawaban cepat di tangga sekolah."
     },
     {
      "who": "narasi",
      "text": "Guru kelas mereka lewat, mendengar sebagian keramaian, lalu berhenti. Wajahnya hangat, tetapi buku absensi di tangannya mengingatkan semua orang bahwa kebanggaan pun punya jam pelajaran."
     },
     {
      "who": "Guru",
      "text": "Ibu dengar kamu tampil bagus kemarin. Selamat ya, Mikayla. Nanti boleh cerita sebentar sebelum pelajaran, kalau kamu mau."
     },
     {
      "who": "Mikayla",
      "text": "Terima kasih, Bu. Sebentar saja nggak apa-apa."
     },
     {
      "who": "Guru",
      "text": "Bagus. Sesudah itu kita kembali ke pecahan campuran. Pecahan juga ingin diperhatikan."
     },
     {
      "who": "narasi",
      "text": "Teman-temannya mengeluh dramatis. Mikayla merasa lega. Ia bangga, sungguh bangga, tetapi ia tidak ingin menjadi pengumuman berjalan sepanjang hari. Ia juga masih anak yang harus mencari penghapusnya sendiri."
     },
     {
      "choice": {
       "prompt": "Teman-teman ingin mendengar semuanya. Bagaimana Mikayla bercerita?",
       "options": [
        {
         "text": "Bercerita jujur: gugup, dibantu kelompok, lalu musik menolong",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "mood": 4,
          "motivasi": 3
         },
         "flag": "x10_cerita_jujur",
         "response": [
          {
           "who": "Mikayla",
           "text": "Tanganku dingin banget. Tapi Kak Lia bilang penari itu yang tahu cara pulang ke musik. Terus kami masuk bareng-bareng, jadi takutnya nggak sendirian."
          },
          {
           "who": "narasi",
           "text": "Kelas mendengarkan lebih tenang daripada biasanya. Cerita yang jujur ternyata tidak kalah seru dari cerita yang dibesar-besarkan."
          },
          {
           "who": "Teman sekelas",
           "text": "Berarti kamu juga bisa takut ya."
          },
          {
           "who": "Mikayla",
           "text": "Bisa banget. Aku ahlinya, cuma nggak aku kasih panggung utama."
          }
         ]
        },
        {
         "text": "Membesar-besarkan cerita agar terdengar seperti film",
         "arah": "konflik",
         "effects": {
          "mental": -3,
          "mood": 2,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Awalnya hanya lampu yang dibuat lebih terang. Lalu tepuk tangan dibuat lebih panjang. Mikayla mendengar dirinya sendiri dan merasa cerita itu menjauh dari hari yang sebenarnya ia sayangi."
          },
          {
           "who": "Teman sekelas",
           "text": "Wah, kayak di televisi!"
          },
          {
           "who": "Mikayla",
           "text": "Iya... kira-kira begitu."
          },
          {
           "who": "narasi",
           "text": "Ia berhenti sebelum cerita itu punya adegan yang tidak pernah terjadi. Panggung aslinya sudah cukup besar; ia tidak perlu meminjam panggung khayalan."
          }
         ]
        },
        {
         "text": "Menolak bercerita sama sekali dan menjawab ketus",
         "arah": "abaikan",
         "effects": {
          "mental": -3,
          "mood": -3,
          "stres": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Biasa saja. Nggak usah dibahas."
          },
          {
           "who": "narasi",
           "text": "Wajah teman yang bertanya berubah kecil. Mikayla sebenarnya hanya lelah, tetapi lelah yang diucapkan ketus terdengar seperti marah."
          },
          {
           "who": "Guru",
           "text": "Kamu boleh belum mau cerita, Mikayla. Bilang saja begitu."
          },
          {
           "who": "Mikayla",
           "text": "Maaf, Bu. Maaf ya. Aku capek, bukan nggak mau."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Pelajaran dimulai. Kapur atau spidol bergerak di papan, kursi berderit, seseorang meminjam penggaris. Mikayla membuka bukunya dan menemukan dua soal yang semalam terasa kecil kini menatapnya dengan percaya diri penuh."
     },
     {
      "who": "Mikayla",
      "text": "Oke. Kemarin panggung besar. Sekarang kalian."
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
      "pos": "kanan",
      "expr": "tekad"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Di papan tulis, guru menulis jadwal beberapa minggu ke depan: ulangan, latihan soal, pengumpulan tugas, tryout, lalu ujian akhir yang tanggalnya dilingkari. Lingkaran itu tidak besar, tetapi seluruh kelas menatapnya seolah-olah lingkaran itu bisa bergerak mendekat kalau tidak diawasi."
     },
     {
      "who": "Guru",
      "text": "Kelas enam itu bukan lomba panik. Kita cicil. Yang penting kalian tahu mana yang belum paham, jangan ditumpuk sampai malam sebelum ujian."
     },
     {
      "who": "narasi",
      "text": "Mikayla menyalin jadwal ke buku catatannya. Tangannya berhenti ketika melihat beberapa tanggal berdekatan dengan latihan sanggar dan kemungkinan tampil. Belum ada yang benar-benar bertabrakan, tetapi kalender itu sudah terdengar seperti ruangan yang kursinya terlalu banyak."
     },
     {
      "who": "narasi",
      "text": "Ia teringat jadwal latihan menuju panggung besar, lengkap dengan hari ringan yang tidak boleh dicuri. Ternyata sekolah juga membutuhkan hari ringan. Bedanya, tidak ada Kak Lia di kelas yang akan menghentikannya kalau ia belajar sambil menahan kantuk."
     },
     {
      "who": "Teman sekelas",
      "text": "Kalau semua dicicil, kenapa rasanya tetap banyak?"
     },
     {
      "who": "Guru",
      "text": "Karena memang banyak. Dicicil itu supaya banyaknya tidak datang sekaligus."
     },
     {
      "who": "Mikayla",
      "text": "Kayak latihan ya, Bu. Gerakan susah dipecah dulu."
     },
     {
      "who": "Guru",
      "text": "Nah, itu. Kamu sudah punya caranya."
     },
     {
      "who": "narasi",
      "text": "Soal pecahan di depannya mulai terlihat seperti peralihan tarian: ada bagian yang harus disamakan dulu sebelum bisa bergerak. Mikayla mengerjakan satu, memeriksa lagi, lalu menguap begitu lebar sampai teman sebangkunya ikut menguap."
     },
     {
      "minigame": "belajar",
      "title": "Mencicil Pecahan dan Kalender Ujian",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Sesudah latihan soal, kepalanya terasa penuh tetapi tidak kacau. Ada tiga jenis soal yang ia bisa, dua yang masih ragu, dan satu yang tampaknya sengaja dibuat untuk menguji kesabaran anak kelas enam."
     },
     {
      "choice": {
       "prompt": "Kalender ujian terlihat padat. Apa langkah Mikayla di kelas?",
       "options": [
        {
         "text": "Bertanya soal yang belum paham dan menandai jadwal belajar",
         "arah": "sehat",
         "effects": {
          "fokus": 5,
          "mental": 3,
          "stres": -3
         },
         "flag": "x10_tanya_guru",
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, yang ini saya bingung di langkah kedua. Bukan semuanya, langkah keduanya saja."
          },
          {
           "who": "Guru",
           "text": "Pertanyaan bagus. Kalau tahu bingungnya di mana, memperbaikinya lebih mudah."
          },
          {
           "who": "narasi",
           "text": "Ia menulis penjelasan itu dengan kata-katanya sendiri, lalu memberi tanda kecil pada tanggal-tanggal penting. Kalender tetap padat, tetapi tidak lagi seperti kabut."
          }
         ]
        },
        {
         "text": "Menyalin jadwal tanpa membaca agar tidak kepikiran",
         "arah": "abaikan",
         "effects": {
          "fokus": -4,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tulisan itu rapi, lengkap, dan sama sekali tidak masuk kepala. Mikayla menutup buku dengan perasaan sudah melakukan sesuatu, padahal ia baru memindahkan kecemasan dari papan ke kertas."
          },
          {
           "who": "Teman sekelas",
           "text": "Tryout-nya kapan?"
          },
          {
           "who": "Mikayla",
           "text": "Ada di buku."
          },
          {
           "who": "Teman sekelas",
           "text": "Kamu yang nulis, Mik."
          },
          {
           "who": "Mikayla",
           "text": "Tanganku yang nulis. Kepalaku lagi izin."
          }
         ]
        },
        {
         "text": "Berjanji belajar semua materi malam ini juga",
         "arah": "paksa",
         "effects": {
          "stamina": -4,
          "stres": 5,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Janji itu terdengar gagah di dalam kepala. Semua materi, satu malam, lalu selesai. Tetapi badannya yang masih lelah dari panggung langsung mengajukan keberatan lewat mata yang perih."
          },
          {
           "who": "Guru",
           "text": "Jangan diborong ya, anak-anak. Otak juga butuh tidur."
          },
          {
           "who": "narasi",
           "text": "Mikayla menunduk. Nasihat guru itu seperti Kak Lia memakai baju sekolah."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Bel istirahat berbunyi dan kelas berubah menjadi keramaian yang bergerak. Mikayla menutup buku pelan-pelan. Bangga kemarin masih ada, tetapi kini bangga itu duduk berdampingan dengan daftar tanggal, dan keduanya harus belajar berbagi tempat."
     }
    ]
   },
   {
    "bg": "kantin",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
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
      "text": "Kantin hari Senin punya hukum sendiri: yang datang terlambat mendapat antrean terpanjang dan pilihan yang sudah dipandang banyak orang. Bau mi, gorengan, dan es teh bercampur menjadi pengumuman bahwa pelajaran pagi benar-benar sudah selesai."
     },
     {
      "who": "narasi",
      "text": "Bekal dari Ibu ada di tas, jadi Mikayla tidak perlu ikut berebut seperti peserta lomba. Ia hanya ingin minuman dingin dan tempat duduk yang tidak terlalu dekat dengan keramaian.",
      "jika": "x10_bekal_lengkap"
     },
     {
      "who": "narasi",
      "text": "Tanpa bekal, antrean itu tiba-tiba terasa jauh lebih pribadi. Perut Mikayla berbunyi pelan, seolah mengingatkan bahwa keputusan pagi tadi kini meminta pertanggungjawaban.",
      "jika": "x10_tanpa_bekal"
     },
     {
      "who": "Penjual kantin",
      "text": "Mikayla, kata anak-anak kamu habis tampil besar ya? Mau jajan apa, penari?"
     },
     {
      "who": "Mikayla",
      "text": "Yang bikin kenyang tapi nggak bikin ngantuk, Bu. Ada nggak?"
     },
     {
      "who": "Penjual kantin",
      "text": "Kalau ngantuk itu urusan tidurmu. Ibu cuma jual makanan, bukan jual melek."
     },
     {
      "who": "narasi",
      "text": "Teman-teman di belakangnya tertawa. Mikayla ikut tertawa. Di kantin, gelar penari panggung besar tidak membuat antrean memendek, dan justru itu terasa adil. Semua anak lapar dengan cara yang sama."
     },
     {
      "who": "narasi",
      "text": "Seorang teman lupa membawa uang cukup dan berdiri menatap daftar harga seperti sedang membaca soal ujian. Mikayla mengenal wajah itu. Ia juga tahu uang jajannya tidak banyak, tetapi bekal dan air minum membuat pilihannya lebih longgar hari ini."
     },
     {
      "who": "Teman sekelas",
      "text": "Aku minum saja deh. Nanti di rumah makan."
     },
     {
      "who": "Mikayla",
      "text": "Kamu tadi bilang lapar tiga kali. Itu bukan minum saja namanya."
     },
     {
      "choice": {
       "prompt": "Di kantin yang ramai, apa yang Mikayla lakukan soal makan dan temannya?",
       "options": [
        {
         "text": "Makan bekal, membeli minum, dan berbagi roti dengan teman",
         "arah": "sehat",
         "effects": {
          "kenyang": 4,
          "hidrasi": 4,
          "mood": 5,
          "kelompok": 3
         },
         "flag": "x10_berbagi_kantin",
         "response": [
          {
           "who": "narasi",
           "text": "Roti itu dibagi tidak sama persis, tetapi cukup adil untuk urusan kantin. Temannya makan sambil bercerita soal soal pecahan yang menurutnya punya dendam pribadi."
          },
          {
           "who": "Teman sekelas",
           "text": "Makasih ya. Besok aku bawa bekal, kita tukeran."
          },
          {
           "who": "Mikayla",
           "text": "Boleh. Asal bukan tukeran PR."
          },
          {
           "who": "narasi",
           "text": "Makanan sederhana di bangku kantin itu terasa seperti perayaan kecil yang tidak membutuhkan lampu besar."
          }
         ]
        },
        {
         "text": "Menghabiskan uang jajan untuk camilan manis saja",
         "arah": "abaikan",
         "effects": {
          "mood": 3,
          "kenyang": -2,
          "stamina": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Camilan itu enak selama lima menit pertama. Sesudahnya perut Mikayla tetap meminta makanan sungguhan, dan kepalanya mulai berat menjelang pelajaran berikutnya."
          },
          {
           "who": "Mikayla",
           "text": "Tadi aku kira manis itu kenyang."
          },
          {
           "who": "Penjual kantin",
           "text": "Manis itu senang. Kenyang beda lagi, Nak."
          },
          {
           "who": "narasi",
           "text": "Ia mencatat pelajaran kantin itu tanpa perlu menuliskannya."
          }
         ]
        },
        {
         "text": "Melewatkan makan demi mengerjakan soal di bangku kantin",
         "arah": "paksa",
         "effects": {
          "kenyang": -5,
          "fokus": -3,
          "stres": 4
         },
         "response": [
          {
           "who": "narasi",
           "text": "Angka-angka itu tidak mau diam. Bau makanan dari segala arah membuat setiap pecahan terlihat seperti potongan roti yang belum ia makan."
          },
          {
           "who": "Teman sekelas",
           "text": "Mik, soalmu nggak akan kabur. Perutmu yang mau kabur."
          },
          {
           "who": "Mikayla",
           "text": "Iya juga. Lima menit makan dulu."
          },
          {
           "who": "narasi",
           "text": "Ia menutup buku, dan keputusan kecil itu terasa lebih pintar daripada memaksa satu halaman lagi."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Bel masuk berbunyi ketika es di gelasnya tinggal kecil-kecil. Mikayla membuang sampah pada tempatnya, mengisi botol minum, dan berjalan kembali ke kelas bersama teman-teman yang kini lebih sibuk membicarakan ulangan daripada panggung."
     },
     {
      "who": "Mikayla",
      "text": "Cepat juga ya, kemarin jadi kemarin."
     }
    ]
   },
   {
    "bg": "hujan",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "lelah"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Pulang sekolah, langit Jakarta memutuskan ikut lelah. Hujan turun tiba-tiba, mula-mula seperti keraguan, lalu serius sampai atap halte berbunyi ramai dan semua orang mendadak menjadi ahli menebak arah angin."
     },
     {
      "who": "narasi",
      "text": "Tas Mikayla terasa lebih berat daripada pagi tadi, padahal isinya sama. Mungkin buku-buku itu menyerap jadwal ujian. Mungkin kakinya saja yang belum selesai membayar lelah kemarin. Ia berdiri di tempat berteduh bersama beberapa teman, menatap jalan yang mengkilap."
     },
     {
      "who": "Teman sekelas",
      "text": "Kalau hujan begini, PR boleh ikut basah nggak ya?"
     },
     {
      "who": "Mikayla",
      "text": "PR-ku di dalam tas. Dia lebih aman daripada aku."
     },
     {
      "who": "Teman sekelas",
      "text": "Hidup memang nggak adil buat pemilik PR."
     },
     {
      "who": "narasi",
      "text": "Ponsel Mikayla bergetar. Ibu bertanya ia sudah di mana dan mengingatkan jangan menerobos hujan hanya karena ingin cepat sampai. Pesan Rani menyusul: sanggar sore ini latihan ringan dan evaluasi, jangan lupa bawa botol minum."
     },
     {
      "who": "narasi",
      "text": "Dua pesan itu berdampingan di layar seperti dua kalender yang mulai berebut. Mikayla menatap hujan. Ia ingin pulang, mandi, makan, tidur sebentar, mengerjakan tugas, lalu ke sanggar. Urutannya bagus. Waktunya yang belum tentu setuju."
     },
     {
      "who": "Mikayla",
      "text": "Hari ini panjang banget ya. Padahal kemarin yang hari besar."
     },
     {
      "who": "narasi",
      "text": "Seorang bapak penjual jas hujan lewat, anak-anak kecil tertawa melihat genangan, dan bau tanah basah bercampur asap kendaraan. Mikayla menarik napas. Kota tetap berjalan, pelan dan basah, tanpa menunggu siapa pun merasa siap."
     },
     {
      "choice": {
       "prompt": "Hujan belum reda dan jadwal sore menunggu. Apa pilihan Mikayla?",
       "options": [
        {
         "text": "Berteduh, mengabari Ibu, dan pulang ketika hujan mengecil",
         "arah": "sehat",
         "effects": {
          "fisik": 3,
          "ibu": 3,
          "stres": -3
         },
         "flag": "x10_berteduh",
         "response": [
          {
           "who": "narasi",
           "text": "Ia mengirim kabar yang jelas, bukan hanya kata sebentar. Ibu membalas dengan pengingat makan begitu sampai rumah. Menunggu sepuluh menit ternyata tidak merusak hari; hujan yang mengecil membuat perjalanan jauh lebih masuk akal."
          },
          {
           "who": "Mikayla",
           "text": "Aku aman, Bu. Basahnya cuma sepatu sedikit."
          },
          {
           "who": "Chevyta",
           "text": "Bagus. Sepatu bisa dikeringkan. Kamu jangan ikut dijemur."
          }
         ]
        },
        {
         "text": "Menerobos hujan agar semua jadwal tetap tepat",
         "arah": "paksa",
         "effects": {
          "fisik": -4,
          "stamina": -4,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia sampai rumah lebih cepat, tetapi seragamnya basah, kaus kakinya dingin, dan waktu yang ia hemat habis untuk mengganti baju sambil menggigil kecil."
          },
          {
           "who": "Chevyta",
           "text": "Ini namanya cepat sampai, lambat pulih."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Hujannya menang."
          },
          {
           "who": "narasi",
           "text": "Ibu menyodorkan handuk tanpa ceramah panjang. Basah itu sendiri sudah cukup menjelaskan."
          }
         ]
        },
        {
         "text": "Tidak membalas pesan Ibu maupun Rani",
         "arah": "abaikan",
         "effects": {
          "ibu": -4,
          "kelompok": -3,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ponsel itu bergetar lagi di saku tas. Mikayla tahu siapa yang menunggu jawaban, tetapi kepalanya sedang ingin sunyi. Sunyi itu kemudian berubah jadi rasa bersalah yang lebih berisik."
          },
          {
           "who": "Chevyta",
           "text": "Kalau belum bisa jawab panjang, jawab pendek saja. Ibu cuma perlu tahu kamu di mana."
          },
          {
           "who": "Mikayla",
           "text": "Maaf, Bu. Tadi aku bengong."
          },
          {
           "who": "narasi",
           "text": "Ia membalas Rani juga, terlambat tetapi tetap lebih baik daripada membiarkan orang menebak-nebak."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di rumah, sepatu diletakkan untuk dikeringkan dan tas dibuka agar buku-bukunya bernapas. Mikayla makan siang yang sudah disiapkan Ibu, lalu menatap jam. Masih ada waktu, asal ia tidak menghabiskannya untuk mencemaskan waktu."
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
      "text": "Sore itu meja belajar Mikayla berubah menjadi posko kecil. Ada jadwal sekolah yang baru disalin, jadwal sanggar, daftar tugas, dan kalender dinding yang dibawa Ibu tanpa diminta. Semua kertas itu tampak sopan sampai diletakkan berdampingan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau dilihat satu-satu nggak serem. Kalau digabung kok kayak antrean kantin."
     },
     {
      "who": "Chevyta",
      "text": "Makanya kita lihat digabung sekarang, bukan nanti waktu kamu sudah menangis di depan buku."
     },
     {
      "who": "narasi",
      "text": "Ibu memberi pensil, bukan spidol permanen. Pilihan itu terasa penting. Jadwal yang masih bisa diubah tidak terdengar seperti hukuman; ia hanya rencana yang sedang belajar mengenal hidup pemiliknya."
     },
     {
      "who": "narasi",
      "text": "Mikayla menandai ulangan, tryout, latihan biasa, dan hari-hari yang mungkin padat. Ada minggu yang longgar, ada minggu yang kursinya penuh. Ia juga menandai waktu tidur, karena pengalaman mengajarkannya bahwa yang tidak ditulis sering dianggap bisa dicuri."
     },
     {
      "who": "Chevyta",
      "text": "Makan dan istirahat jangan cuma jadi sisa ya."
     },
     {
      "who": "Mikayla",
      "text": "Aku tulis juga. Nih, kotak kecil buat napas."
     },
     {
      "who": "Chevyta",
      "text": "Kotaknya jangan terlalu kecil. Napas kamu bukan semut."
     },
     {
      "who": "narasi",
      "text": "Mereka tertawa, tetapi tawa itu tidak menghapus pertanyaan yang mulai terlihat di antara tanggal-tanggal. Menjelang ujian akhir, sore-sore sanggar dan sore-sore belajar akan semakin sering meminta jam yang sama. Belum hari ini. Tetapi kalender sudah menunjuk ke arah sana."
     },
     {
      "minigame": "jadwal",
      "title": "Menyusun Kalender Kelas Enam",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Sesudah disusun, minggu ini ternyata bisa dijalani. Minggu-minggu berikutnya belum semuanya jelas, dan Mikayla belajar bahwa rencana yang jujur boleh punya bagian yang masih bertanda tanya."
     },
     {
      "choice": {
       "prompt": "Kalender menunjukkan minggu-minggu padat di depan. Bagaimana Mikayla menyikapinya?",
       "options": [
        {
         "text": "Membuat rencana minggu ini dan menandai hal yang perlu dibicarakan nanti",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fokus": 4,
          "stres": -4,
          "ibu": 3
         },
         "flag": "x10_kalender_jujur",
         "response": [
          {
           "who": "narasi",
           "text": "Ia memberi lingkaran pensil pada minggu yang paling padat dan menulis: bicara dulu, jangan panik dulu. Kalimat itu membuatnya tersenyum karena terdengar seperti gabungan Ibu dan Kak Lia."
          },
          {
           "who": "Mikayla",
           "text": "Yang ini belum kuputuskan sekarang."
          },
          {
           "who": "Chevyta",
           "text": "Bagus. Belum diputuskan bukan berarti diabaikan."
          }
         ]
        },
        {
         "text": "Menghapus waktu istirahat agar semua muat",
         "arah": "paksa",
         "effects": {
          "stamina": -4,
          "stres": 5,
          "tidur": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di kertas, semuanya akhirnya muat. Di badan manusia, jadwal itu tidak menyisakan tempat untuk makan pelan, mandi, atau bengong sebentar sesudah sekolah."
          },
          {
           "who": "Chevyta",
           "text": "Ini jadwal buat robot yang baterainya tidak pernah habis."
          },
          {
           "who": "Mikayla",
           "text": "Robotnya juga pasti protes ya, Bu."
          },
          {
           "who": "narasi",
           "text": "Ia menggambar lagi kotak istirahat itu, lebih besar kali ini."
          }
         ]
        },
        {
         "text": "Melipat kalender dan bilang nanti saja",
         "arah": "abaikan",
         "effects": {
          "stres": 4,
          "fokus": -3,
          "ibu": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kertas yang dilipat memang tidak terlihat, tetapi tanggal-tanggalnya tetap berjalan. Mikayla merasakan itu bahkan ketika kalender sudah masuk laci."
          },
          {
           "who": "Chevyta",
           "text": "Nanti itu kapan?"
          },
          {
           "who": "Mikayla",
           "text": "Nanti yang... belum ada tanggalnya."
          },
          {
           "who": "narasi",
           "text": "Ibu mengangkat alis. Mikayla membuka laci lagi, karena jawaban itu bahkan tidak meyakinkan dirinya sendiri."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sebelum berangkat latihan, Mikayla memasukkan botol minum dan camilan kecil ke tas sanggar. Tas sekolah tetap di dekat meja, tas sanggar di bahunya. Ia berdiri sebentar di antara keduanya, seperti sedang berpindah ruangan di dalam hidupnya sendiri."
     }
    ]
   },
   {
    "bg": "sanggar-sore",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "lelah"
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
      "text": "Sanggar sore itu tidak menyambut mereka dengan karpet merah. Kipas berputar, lantai masih sama, dan seseorang sudah kehilangan karet rambut lagi. Sesudah panggung besar, kebiasaan kecil itu terasa seperti pelukan yang tidak diumumkan."
     },
     {
      "who": "Rani",
      "text": "Aku kira habis tampil di depan Menteri, karet rambutku akan lebih disiplin."
     },
     {
      "who": "Salsa",
      "text": "Karet rambutmu nggak ikut gladi, Ran."
     },
     {
      "who": "Kak Lia",
      "text": "Duduk dulu semua. Hari ini kita evaluasi dan latihan ringan. Yang badannya masih lelah, bilang. Tidak ada hadiah untuk yang paling diam."
     },
     {
      "who": "narasi",
      "text": "Kak Lia memuji hal-hal yang spesifik: masuk bersama, napas yang dijaga, teman yang dibantu pulang ke musik. Ia juga menyebut bagian yang masih bisa dirapikan, tanpa membuat hari kemarin berubah menjadi daftar kesalahan."
     },
     {
      "who": "narasi",
      "text": "Mikayla mendengarkan sambil meluruskan kaki. Ia bangga, tetapi bangga hari ini lebih tenang. Bukan lampu besar lagi, melainkan rasa hangat karena orang-orang di ruangan ini tahu persis berapa banyak latihan di balik beberapa menit panggung."
     },
     {
      "who": "Kak Lia",
      "text": "Panggung besar itu bagus. Tapi penari dibentuk di sore-sore biasa seperti ini. Jangan lupa."
     },
     {
      "who": "Mikayla",
      "text": "Sore biasa yang ada PR-nya, Kak."
     },
     {
      "who": "Kak Lia",
      "text": "Kelas enam ya? Kalender ujian sudah keluar?"
     },
     {
      "who": "narasi",
      "text": "Pertanyaan itu sederhana, tetapi Mikayla merasakan kalender di rumah ikut hadir di sanggar. Ia mengangguk. Kak Lia tidak langsung memberi keputusan apa pun, hanya menatapnya sebentar seperti mencatat sesuatu untuk dibicarakan pada waktunya."
     },
     {
      "choice": {
       "prompt": "Latihan ringan dimulai, tetapi badan Mikayla masih lelah. Apa yang ia lakukan?",
       "options": [
        {
         "text": "Jujur soal lelah dan mengikuti latihan ringan sesuai arahan",
         "arah": "sehat",
         "effects": {
          "fisik": 4,
          "pelatih": 4,
          "stamina": 3
         },
         "flag": "x10_jujur_lelah",
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, kakiku berat. Nggak sakit, cuma belum segar."
          },
          {
           "who": "Kak Lia",
           "text": "Terima kasih sudah bilang sebelum dipaksa. Hari ini kamu jaga napas dan peralihan pelan saja."
          },
          {
           "who": "narasi",
           "text": "Latihan itu tetap berguna tanpa membuat badannya menagih harga. Mikayla pulang ke musik dengan cara yang lebih sunyi daripada kemarin."
          }
         ]
        },
        {
         "text": "Berlatih seolah-olah segar agar tidak dianggap menurun",
         "arah": "paksa",
         "effects": {
          "fisik": -5,
          "stamina": -5,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Gerakan ketiga sudah terasa seperti gerakan kesepuluh. Kak Lia menghentikan musik dan menatapnya, bukan marah, hanya tahu."
          },
          {
           "who": "Kak Lia",
           "text": "Mikayla, kemarin kamu membuktikan cukup banyak. Hari ini tidak perlu membuktikan lelah."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Kak. Maaf."
          },
          {
           "who": "narasi",
           "text": "Ia duduk sebentar, minum, dan membiarkan harga diri ikut beristirahat."
          }
         ]
        },
        {
         "text": "Duduk di pinggir sambil memainkan ponsel dan tidak menyimak",
         "arah": "abaikan",
         "effects": {
          "pelatih": -4,
          "kelompok": -3,
          "fokus": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Evaluasi teman-temannya lewat begitu saja. Ketika Kak Lia bertanya bagian mana yang tadi dibahas, Mikayla hanya bisa menatap lantai."
          },
          {
           "who": "Rani",
           "text": "Kamu capek boleh, Mik. Hilang jangan."
          },
          {
           "who": "Mikayla",
           "text": "Iya. Aku simak lagi."
          },
          {
           "who": "narasi",
           "text": "Ia meletakkan ponsel di tas. Istirahat dan menghilang ternyata dua hal berbeda."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di akhir latihan, mereka berfoto seadanya dengan wajah berkeringat dan rambut tidak rapi. Foto itu tidak semegah foto panggung, tetapi Mikayla menyukainya. Inilah orang-orang yang tahu caranya tertawa sesudah lampu dimatikan."
     },
     {
      "who": "Salsa",
      "text": "Habis ini jajan ya. Evaluasi tanpa jajan itu belum lengkap."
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
      "text": "Warung dekat sanggar masih buka, lampunya hangat dan etalasenya penuh pilihan yang membuat anak lelah merasa semua keputusan sangat penting. Ada roti, susu kotak, kerupuk, buah potong, dan camilan yang bungkusnya lebih berisik daripada isinya."
     },
     {
      "who": "Rani",
      "text": "Aku mau yang manis, yang asin, sama yang dingin. Itu tiga kebutuhan dasar."
     },
     {
      "who": "Salsa",
      "text": "Kebutuhan dasar kamu banyak ya."
     },
     {
      "who": "Mikayla",
      "text": "Aku sudah makan siang. Tapi habis latihan perutku kayak lupa."
     },
     {
      "who": "narasi",
      "text": "Mereka menghitung uang masing-masing di depan etalase dengan keseriusan bendahara negara. Tidak ada yang kaya mendadak sesudah panggung besar. Uang jajan tetap uang jajan, dan pilihan tetap harus dibuat."
     },
     {
      "who": "narasi",
      "text": "Mikayla teringat bekal dan roti yang ia bagi di kantin. Hari ini ia sudah belajar bahwa makanan kecil bisa mengubah suasana, asal tidak dijadikan pengganti makan sungguhan.",
      "jika": "x10_berbagi_kantin"
     },
     {
      "who": "narasi",
      "text": "Penjual warung mengenal mereka dan bertanya kenapa hari ini wajahnya seperti habis ujian. Rani menjelaskan soal panggung kemarin dengan gerakan tangan yang jauh lebih besar daripada tariannya sendiri."
     },
     {
      "who": "Penjual warung",
      "text": "Wah, hebat. Tapi penari hebat juga bayar ya, jangan pakai tepuk tangan."
     },
     {
      "who": "Salsa",
      "text": "Tepuk tangan kami nggak laku di mana-mana ternyata."
     },
     {
      "who": "narasi",
      "text": "Mereka tertawa sampai penjual itu ikut tertawa. Di luar warung, jalanan sore mulai ramai oleh orang pulang kerja. Mikayla merasa hidupnya kembali ke ukuran normal, dan ukuran normal itu ternyata tidak buruk."
     },
     {
      "choice": {
       "prompt": "Uang jajan terbatas dan badan lelah. Apa yang Mikayla pilih di warung?",
       "options": [
        {
         "text": "Susu atau buah dan camilan kecil, sisanya disimpan",
         "arah": "sehat",
         "effects": {
          "kenyang": 3,
          "hidrasi": 3,
          "stamina": 3,
          "mood": 3
         },
         "flag": "x10_jajan_wajar",
         "response": [
          {
           "who": "narasi",
           "text": "Pilihan itu tidak paling ramai, tetapi badannya berterima kasih. Mikayla masih bisa mencicipi kerupuk Rani satu, karena persahabatan sanggar punya aturan tidak tertulis soal satu gigitan."
          },
          {
           "who": "Rani",
           "text": "Satu ya. Bukan satu bungkus."
          },
          {
           "who": "Mikayla",
           "text": "Aku penari, Ran, bukan perampok kerupuk."
          }
         ]
        },
        {
         "text": "Membeli semua yang terlihat enak sampai uang habis",
         "arah": "abaikan",
         "effects": {
          "mood": 3,
          "kenyang": 2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kantong plastiknya penuh, dompet kecilnya kosong. Di perjalanan pulang Mikayla baru ingat besok juga ada istirahat sekolah dan kantin tidak menerima cerita panggung sebagai pembayaran."
          },
          {
           "who": "Salsa",
           "text": "Besok kamu bawa bekal yang banyak ya."
          },
          {
           "who": "Mikayla",
           "text": "Besok aku belajar dari Mikayla hari ini."
          }
         ]
        },
        {
         "text": "Tidak jajan dan menahan lapar sampai rumah",
         "arah": "paksa",
         "effects": {
          "kenyang": -4,
          "stamina": -3,
          "mood": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia bilang tidak apa-apa, lalu menatap roti Salsa terlalu lama sampai Salsa memotong ujungnya tanpa bertanya."
          },
          {
           "who": "Salsa",
           "text": "Nih. Jangan drama sama perut sendiri."
          },
          {
           "who": "Mikayla",
           "text": "Makasih. Tadi aku sok hemat."
          },
          {
           "who": "narasi",
           "text": "Gigitan kecil itu menolong, dan Mikayla mencatat bahwa hemat bukan berarti membiarkan badan kosong."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka berpisah di persimpangan dengan janji saling mengingatkan tugas dan latihan. Mikayla berjalan pulang sambil membawa tas sanggar dan sisa lelah yang kini terasa lebih ramah karena sudah diberi makan dan tawa."
     }
    ]
   },
   {
    "bg": "kamar",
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
      "text": "Malamnya, PR selesai lebih lambat daripada rencana tetapi selesai. Mikayla menutup buku, merapikan pensil, dan menatap kalender pensil di dinding. Lingkaran minggu padat itu masih ada, tidak membesar, tidak juga menghilang hanya karena ia sudah mengerjakan pecahan."
     },
     {
      "who": "narasi",
      "text": "Ibu masuk membawa air hangat dan duduk di tepi tempat tidur. Ia tidak langsung bicara. Selama bertahun-tahun Mikayla belajar bahwa diam Ibu kadang adalah pintu, bukan tembok."
     },
     {
      "who": "Chevyta",
      "text": "Kamu kepikiran kalender itu ya?"
     },
     {
      "who": "Mikayla",
      "text": "Sedikit. Banyak, mungkin. Kalau ujian makin dekat, sanggarku bagaimana, Bu?"
     },
     {
      "who": "Chevyta",
      "text": "Ibu belum mau memutuskan malam ini. Tapi kita harus jujur: fokus lulus itu penting, dan badan kamu tidak bisa dibagi jadi dua orang."
     },
     {
      "who": "narasi",
      "text": "Kalimat itu membuat dada Mikayla sesak sebentar. Ia baru saja menari di hadapan Menteri Kebudayaan. Rasanya tidak adil bahwa sesudah hari sebesar itu, hidup langsung membicarakan pengurangan, jadwal, dan kemungkinan berhenti sebentar."
     },
     {
      "who": "Mikayla",
      "text": "Aku nggak mau jauh dari sanggar."
     },
     {
      "who": "Chevyta",
      "text": "Ibu tahu. Ibu juga nggak sedang bilang kamu harus jauh selamanya. Kita bicara dulu sama Kak Lia, lihat jadwalnya, lihat badanmu, lihat sekolahmu."
     },
     {
      "who": "Mikayla",
      "text": "Kalau jawabannya nggak enak?"
     },
     {
      "who": "Chevyta",
      "text": "Kita hadapi bareng-bareng. Yang penting jangan kamu putuskan sendiri sambil capek, dan jangan Ibu putuskan tanpa dengar kamu."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap selendang yang tergantung. Belum ada keputusan malam ini. Hanya pembicaraan awal, seperti musik yang belum mulai tetapi pemainnya sudah duduk. Ia takut, tetapi takut itu kini punya teman bicara."
     },
     {
      "choice": {
       "prompt": "Pembicaraan awal soal fokus lulus terasa berat. Apa yang Mikayla pilih malam ini?",
       "options": [
        {
         "text": "Mengatakan takutnya dan setuju membicarakan jadwal bersama Kak Lia",
         "arah": "sehat",
         "effects": {
          "ibu": 5,
          "mental": 4,
          "stres": -3
         },
         "flag": "x10_bicara_awal",
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku takut tertinggal. Takut sanggar jalan terus tanpa aku. Tapi aku juga takut nilaiku berantakan kalau aku sok bisa semua."
          },
          {
           "who": "Chevyta",
           "text": "Itu jujur. Kita mulai dari situ."
          },
          {
           "who": "narasi",
           "text": "Ibu memeluknya sebentar. Masalahnya belum selesai, tetapi malam itu masalah tersebut tidak lagi duduk sendirian di kepala Mikayla."
          }
         ]
        },
        {
         "text": "Bersikeras bisa menjalani semuanya tanpa mengurangi apa pun",
         "arah": "paksa",
         "effects": {
          "stres": 5,
          "mental": -3,
          "stamina": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku bisa, Bu. Latihan bisa, belajar bisa. Aku sudah buktiin kemarin."
          },
          {
           "who": "Chevyta",
           "text": "Kemarin satu hari besar. Ujian itu berminggu-minggu. Beda, Nak."
          },
          {
           "who": "narasi",
           "text": "Mikayla ingin membantah, tetapi matanya yang berat ikut bersaksi untuk Ibu. Ia diam, belum setuju, hanya belum punya tenaga untuk berpura-pura."
          }
         ]
        },
        {
         "text": "Mengalihkan pembicaraan dan berharap kalender berubah sendiri",
         "arah": "abaikan",
         "effects": {
          "stres": 3,
          "ibu": -2,
          "fokus": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, besok bekalnya apa?"
          },
          {
           "who": "Chevyta",
           "text": "Boleh bahas bekal. Tapi kalendernya tidak ikut tidur di dapur ya."
          },
          {
           "who": "narasi",
           "text": "Mikayla tersenyum kecil. Ibu mengenal jurus menghindarnya, dan membiarkannya malam ini tanpa membiarkan masalah itu hilang."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sebelum tidur, Mikayla menulis tiga baris di buku catatannya: kemarin lampu besar, hari ini PR dan hujan, besok belum tahu. Ia berhenti, lalu menambahkan satu baris lagi: yang penting dibicarakan, bukan dipikul sendiri."
     },
     {
      "who": "narasi",
      "text": "Lampu kamar dimatikan. Di dinding, kalender pensil menjadi bayangan samar. Keputusan besar belum datang malam ini. Mikayla tidur dengan lelah yang wajar, bangga yang sudah kembali ke ukuran manusia, dan selendang bersih yang menunggu sore berikutnya."
     }
    ]
   }
  ]
 },
 {
  "id": "x11",
  "insertAfter": 8,
  "fase": "Liburan SD ke SMP",
  "title": "Liburan yang Membuka Lipatan",
  "subtitle": "Akhir vakum — perpisahan SD, selendang, dan sore utuh pertama",
  "scenes": [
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
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sekolah dasar terlihat lebih kecil pada hari perpisahan kecil itu. Bukan karena gedungnya berubah, melainkan karena Mikayla dan teman-temannya sudah tidak lagi berjalan di lorongnya sebagai anak yang menunggu bel. Mereka datang untuk mengambil berkas, berfoto, dan berpamitan dengan cara yang berantakan."
     },
     {
      "who": "narasi",
      "text": "Di kelas, meja-meja sudah tidak punya pemilik. Papan tulis bersih. Seseorang menemukan penghapus lama di laci dan mengangkatnya seperti benda bersejarah, sementara yang lain berebut menulis pesan di buku kenangan dengan spidol warna-warni."
     },
     {
      "who": "Teman sekelas",
      "text": "Mik, tulis yang panjang ya. Jangan cuma sukses selalu."
     },
     {
      "who": "Mikayla",
      "text": "Kalau aku tulis sukses selalu tapi pakai huruf gede semua?"
     },
     {
      "who": "Teman sekelas",
      "text": "Itu tetap malas, cuma lebih berisik."
     },
     {
      "who": "narasi",
      "text": "Mikayla tertawa dan benar-benar berpikir sebelum menulis. Tiga bulan terakhir ia belajar, rindu sanggar, belajar lagi, dan akhirnya lulus. Teman-teman di ruangan ini melihat versi dirinya yang menguap di atas latihan soal, bukan hanya penari di panggung."
     },
     {
      "who": "Guru",
      "text": "Kalian sudah besar ya. Dulu masuk kelas ini masih ada yang menangis karena pensilnya hilang."
     },
     {
      "who": "Teman sekelas",
      "text": "Sekarang pensilnya tetap hilang, Bu. Cuma kami sudah bisa pinjam dengan tenang."
     },
     {
      "who": "narasi",
      "text": "Guru mereka tertawa, lalu matanya berkaca-kaca sebentar. Mikayla pura-pura sibuk merapikan map agar tidak ikut menangis di depan semua orang. Perpisahan ternyata tidak selalu datang sebagai acara besar; kadang ia hanya ruangan yang kursinya mulai ditumpuk."
     },
     {
      "who": "narasi",
      "text": "Di dinding masih ada bekas jadwal piket dan pengumuman tryout. Kalender yang dulu terasa mengejar kini hanya kertas lama. Mikayla menatapnya dan merasakan lega yang aneh: yang ditakuti berminggu-minggu akhirnya bisa dilepas dari dinding."
     },
     {
      "choice": {
       "prompt": "Buku kenangan berputar dan teman-teman menunggu. Apa yang Mikayla lakukan?",
       "options": [
        {
         "text": "Menulis pesan sungguhan dan berterima kasih kepada guru",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "mood": 4,
          "motivasi": 3
         },
         "flag": "x11_pesan_kenangan",
         "response": [
          {
           "who": "narasi",
           "text": "Ia menulis tentang bangku kantin, soal pecahan, dan janji untuk tidak menghilang hanya karena sekolahnya berbeda nanti. Kepada gurunya, ia mengucapkan terima kasih tanpa pidato panjang."
          },
          {
           "who": "Guru",
           "text": "Terus menari ya, Mikayla. Dan terus belajar. Dua-duanya boleh."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Saya usahakan nggak suruh mereka berkelahi."
          }
         ]
        },
        {
         "text": "Bercanda terus agar tidak perlu merasa sedih",
         "arah": "abaikan",
         "effects": {
          "mood": 2,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Candaan itu berhasil membuat semua tertawa, termasuk dirinya. Baru ketika foto terakhir selesai, sedih yang ia tunda datang duduk di sebelahnya dengan sopan."
          },
          {
           "who": "Teman sekelas",
           "text": "Kamu nggak apa-apa?"
          },
          {
           "who": "Mikayla",
           "text": "Nggak apa-apa. Cuma baru kerasa."
          },
          {
           "who": "narasi",
           "text": "Temannya mengangguk. Ternyata banyak yang baru merasa pada saat yang sama."
          }
         ]
        },
        {
         "text": "Kesal karena teman-teman membicarakan SMP masing-masing",
         "arah": "konflik",
         "effects": {
          "mental": -3,
          "stres": 3,
          "mood": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Nama-nama sekolah baru terdengar seperti pintu yang dibuka ke arah berbeda. Mikayla tahu itu wajar, tetapi wajar tetap bisa terasa seperti ditinggalkan."
          },
          {
           "who": "Mikayla",
           "text": "Kalian sudah nggak sabar banget ya pisah."
          },
          {
           "who": "Teman sekelas",
           "text": "Bukan gitu, Mik. Kami juga sedih, cuma sekalian penasaran."
          },
          {
           "who": "narasi",
           "text": "Ia menunduk dan minta maaf. Sedih memang kadang memakai suara yang salah."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Foto terakhir diambil di depan kelas. Tidak ada yang benar-benar diam. Ada yang berkedip, ada yang tertawa, ada yang mengangkat map kelulusan seperti piala. Mikayla menyimpan foto itu dengan hati penuh: SD selesai, tetapi orang-orangnya tidak hilang hanya karena bel terakhir sudah berbunyi."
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
      "text": "Sesudah berpamitan, mereka menyerbu kantin untuk terakhir kalinya sebagai anak kelas enam. Kata terakhir membuat semua makanan terlihat lebih penting, termasuk kerupuk yang biasanya hanya dibeli kalau uang jajan tinggal sedikit."
     },
     {
      "who": "Penjual kantin",
      "text": "Wah, rombongan lulusan. Hari ini jajan apa? Jangan bilang semua, etalase Ibu tidak ikut lulus."
     },
     {
      "who": "Teman sekelas",
      "text": "Kami mau perayaan kecil, Bu. Tapi uang kami juga kecil."
     },
     {
      "who": "Penjual kantin",
      "text": "Perayaan itu bukan soal banyaknya. Soal sama siapa makannya."
     },
     {
      "who": "narasi",
      "text": "Mereka menggabungkan uang, menghitung dua kali, lalu memilih mi, gorengan, es teh, dan buah potong untuk dibagi. Tidak mewah, tetapi meja kantin itu terasa seperti pesta karena semua orang masih ada di sana."
     },
     {
      "who": "narasi",
      "text": "Mikayla makan pelan-pelan. Selama vakum, kantin dan kelas adalah dunia utamanya. Ia pernah kesal pada tiga bulan itu, tetapi di meja ini ia juga tertawa, berbagi roti, dan belajar bahwa hidupnya tidak berhenti hanya karena sanggar sedang menunggu."
     },
     {
      "who": "Teman sekelas",
      "text": "Habis ini kamu langsung nari lagi?"
     },
     {
      "who": "Mikayla",
      "text": "Sudah datang sebentar ke sanggar. Ada kabar tampil di Ancol juga. Tapi sore utuh pertamaku belum. Badanku masih kaku kayak penggaris."
     },
     {
      "who": "Teman sekelas",
      "text": "Penggaris yang lulus SD."
     },
     {
      "who": "narasi",
      "text": "Mereka tertawa sampai penjual kantin mengingatkan es teh bisa tumpah. Di luar, matahari liburan terasa berbeda: tidak ada pelajaran sesudah ini, tidak ada tryout, hanya hari yang longgar dan belum tahu mau diisi apa."
     },
     {
      "choice": {
       "prompt": "Jajan perpisahan ada di meja. Bagaimana Mikayla menikmatinya?",
       "options": [
        {
         "text": "Makan cukup, berbagi, dan menyimpan uang sisa",
         "arah": "sehat",
         "effects": {
          "kenyang": 4,
          "hidrasi": 3,
          "mood": 5
         },
         "flag": "x11_jajan_perpisahan",
         "response": [
          {
           "who": "narasi",
           "text": "Ia mengambil bagian yang wajar dan memastikan teman yang uangnya paling sedikit tetap kebagian. Perayaan kecil itu tidak membuat siapa pun merasa kecil."
          },
          {
           "who": "Penjual kantin",
           "text": "Nah, lulusan yang bisa hitung uang dan perasaan."
          },
          {
           "who": "Mikayla",
           "text": "Pelajaran kantin enam tahun, Bu."
          }
         ]
        },
        {
         "text": "Makan gorengan terus sampai perut penuh dan mengantuk",
         "arah": "abaikan",
         "effects": {
          "kenyang": 5,
          "stamina": -3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Gorengan terakhir terasa seperti keputusan yang dibuat oleh kata terakhir, bukan oleh perutnya. Mikayla bersandar di bangku, kenyang dan sedikit menyesal."
          },
          {
           "who": "Mikayla",
           "text": "Aku tadi makan kenangan, bukan makan siang."
          },
          {
           "who": "Teman sekelas",
           "text": "Kenangannya berminyak ya."
          },
          {
           "who": "narasi",
           "text": "Ia minum air dan berjalan pelan sesudahnya. Badan tetap harus diajak pulang."
          }
         ]
        },
        {
         "text": "Terburu-buru pulang karena ingin segera latihan sendiri",
         "arah": "paksa",
         "effects": {
          "mood": -2,
          "stres": 3,
          "motivasi": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kakinya ingin cepat sampai rumah, membuka selendang, dan membuktikan tiga bulan tidak mengambil apa pun. Tetapi wajah teman-temannya di meja itu membuatnya duduk lagi."
          },
          {
           "who": "Mikayla",
           "text": "Sebentar lagi deh. Sanggar nggak kabur."
          },
          {
           "who": "narasi",
           "text": "Kalimat Ibu dulu kini keluar dari mulutnya sendiri. Ia tersenyum mendengarnya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Ketika akhirnya berpisah di gerbang, janji mereka sederhana: saling kabar, jangan sombong kalau sudah SMP, dan kalau kangen kantin, mengaku saja. Mikayla berjalan pulang dengan map di tangan dan liburan yang benar-benar mulai."
     }
    ]
   },
   {
    "bg": "rumah",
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
      "text": "Di rumah, Ibu meletakkan map kelulusan di meja seperti benda yang perlu dihormati, lalu meletakkan piring makan di sebelahnya seperti benda yang lebih mendesak. Mikayla menyukai urutan prioritas itu."
     },
     {
      "who": "Chevyta",
      "text": "Bagaimana perpisahannya?"
     },
     {
      "who": "Mikayla",
      "text": "Sedih sedikit. Kenyang banyak. Guruku bilang terus nari dan terus belajar."
     },
     {
      "who": "Chevyta",
      "text": "Guru yang bijak. Ibu setuju, terutama bagian makannya."
     },
     {
      "who": "narasi",
      "text": "Mereka makan sambil melihat foto-foto di ponsel. Ibu menanyakan nama teman-teman yang ia lupa, Mikayla menjelaskan dengan cerita yang jauh lebih panjang daripada pertanyaannya. Rumah sore itu penuh suara, berbeda dari bulan-bulan belajar yang sunyi."
     },
     {
      "who": "narasi",
      "text": "Sesudah makan, Mikayla membantu mencuci piring. Liburan ternyata tidak langsung terasa seperti kebebasan besar. Ada piring, lantai yang perlu disapu, dan seragam SD yang kini dilipat untuk disimpan. Hidup tetap meminta hal-hal kecil dibereskan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, seragamku disimpan ya? Jangan langsung dijadikan lap."
     },
     {
      "who": "Chevyta",
      "text": "Ibu tidak sekejam itu. Paling tidak minggu ini."
     },
     {
      "who": "Mikayla",
      "text": "Bu!"
     },
     {
      "who": "Chevyta",
      "text": "Bercanda. Itu seragam anak yang lulus sambil rindu sanggar. Ibu simpan baik-baik."
     },
     {
      "who": "narasi",
      "text": "Mikayla memeluk Ibu dari samping, tangan masih basah sedikit. Tiga bulan vakum tidak selalu mudah untuk mereka berdua. Ada lelah, ada kata yang kelewatan, ada minta maaf. Kini mereka berdiri di dapur yang sama, sampai juga di seberang."
     },
     {
      "choice": {
       "prompt": "Sore pertama liburan terasa longgar. Apa yang Mikayla lakukan di rumah?",
       "options": [
        {
         "text": "Membereskan barang SD dan beristirahat tanpa merasa bersalah",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "stamina": 4,
          "ibu": 3
         },
         "flag": "x11_istirahat_liburan",
         "response": [
          {
           "who": "narasi",
           "text": "Buku-buku latihan soal dimasukkan ke kotak, bukan dibuang dengan marah. Mikayla lalu rebahan sebentar dan membiarkan tubuhnya percaya bahwa tidak ada bel yang akan berbunyi."
          },
          {
           "who": "Mikayla",
           "text": "Liburan itu ternyata harus dipelajari juga."
          },
          {
           "who": "Chevyta",
           "text": "Pelajarannya enak. Tidak ada ujian."
          }
         ]
        },
        {
         "text": "Langsung membuat jadwal latihan penuh setiap hari",
         "arah": "paksa",
         "effects": {
          "stres": 4,
          "stamina": -2,
          "motivasi": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kertas itu cepat penuh: pagi latihan, siang latihan, sore sanggar. Ibu menatapnya seperti menatap kalender robot yang pernah mereka perbaiki."
          },
          {
           "who": "Chevyta",
           "text": "Tiga bulan vakum tidak dibayar dengan tiga hari tanpa napas."
          },
          {
           "who": "Mikayla",
           "text": "Iya. Aku coret separuh."
          },
          {
           "who": "narasi",
           "text": "Jadwal baru itu masih semangat, tetapi kini punya tempat untuk tidur dan makan."
          }
         ]
        },
        {
         "text": "Mengurung diri menonton video tari sampai malam",
         "arah": "abaikan",
         "effects": {
          "mood": 2,
          "tidur": -3,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Video pertama memberi semangat. Video kesepuluh membuat matanya perih dan badannya tetap tidak bergerak. Melihat orang menari ternyata tidak sama dengan kembali menari."
          },
          {
           "who": "Chevyta",
           "text": "Besok badanmu yang bergerak, bukan cuma jempolmu."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Jempolku sudah mahir banget."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Malam itu Mikayla tidur tanpa alarm sekolah. Di lemari, selendangnya menunggu. Di kepala, kabar Ancol berputar pelan. Tetapi untuk pertama kalinya dalam tiga bulan, besok tidak terasa seperti ujian. Besok terasa seperti pintu yang boleh dibuka pelan-pelan."
     }
    ]
   },
   {
    "bg": "kamar",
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
      "text": "Pagi liburan, Mikayla membuka lemari dan mengambil selendangnya. Ia sudah membawanya sebentar ke sanggar ketika kabar Ancol diumumkan, tetapi di rumah kain itu belum benar-benar ia bentangkan lagi sejak vakum. Lipatannya rapi, terlalu rapi, seperti belum berani percaya."
     },
     {
      "who": "narasi",
      "text": "Ia membukanya di atas tempat tidur. Warna dan jatuhnya kain itu langsung dikenal tangannya, bahkan sebelum kepalanya selesai berpikir. Ada lega yang datang begitu cepat sampai matanya panas."
     },
     {
      "who": "Mikayla",
      "text": "Halo lagi. Aku lulus. Kamu masih kenal aku nggak?"
     },
     {
      "who": "narasi",
      "text": "Selendang tidak menjawab, tentu saja. Tetapi ketika ia memegang ujungnya dan menggerakkan tangan pelan, kain itu mengikuti dengan cara lama yang membuat dadanya longgar. Badan memang menyimpan ingatan di tempat yang tidak bisa dijangkau kecemasan."
     },
     {
      "who": "narasi",
      "text": "Namun ketika ia mencoba berdiri dan memutar bahu, kekakuan itu nyata. Lehernya tidak seluwes dulu, napasnya pendek, dan kakinya terasa seperti baru bangun dari tidur panjang. Tiga bulan belajar di meja meninggalkan tandanya juga."
     },
     {
      "who": "Mikayla",
      "text": "Oke. Kita nggak usah pura-pura langsung hebat."
     },
     {
      "who": "narasi",
      "text": "Ia menggeser kursi, memastikan tidak ada meja atau panci panas di dekatnya, lalu mulai pemanasan paling dasar. Bukan tarian penuh. Hanya napas, bahu, pergelangan, dan langkah kecil yang dulu terasa terlalu mudah untuk diperhatikan."
     },
     {
      "minigame": "pemulihan",
      "title": "Membuka Lipatan, Membangunkan Badan",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Beberapa menit kemudian badannya hangat dan kepalanya lebih tenang. Kaku itu belum hilang, tetapi tidak lagi terasa seperti vonis. Kaku hanya kabar bahwa ia perlu waktu, dan waktu kini akhirnya ia punya."
     },
     {
      "choice": {
       "prompt": "Tubuhnya kaku sesudah vakum. Bagaimana Mikayla menanggapinya?",
       "options": [
        {
         "text": "Berhenti saat cukup dan mencatat bagian yang perlu dilatih pelan",
         "arah": "sehat",
         "effects": {
          "fisik": 4,
          "mental": 4,
          "stamina": 2
         },
         "flag": "x11_catat_kaku",
         "response": [
          {
           "who": "narasi",
           "text": "Ia menulis di buku lama: napas pendek, bahu kaku, hati senang. Baris terakhir itu penting. Kembali bukan hanya soal yang belum bisa."
          },
          {
           "who": "Mikayla",
           "text": "Pelan juga maju. Edisi liburan."
          },
          {
           "who": "narasi",
           "text": "Selendang dilipat lagi, kali ini untuk dibawa, bukan untuk disimpan lama."
          }
         ]
        },
        {
         "text": "Memaksa tarian penuh di kamar sampai napas habis",
         "arah": "paksa",
         "effects": {
          "fisik": -5,
          "stamina": -5,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kamar itu sempit dan badannya belum siap. Gerakan yang dipaksakan terasa berantakan, lalu Mikayla kesal pada dirinya sendiri karena mengulang pelajaran yang sudah ia hafal."
          },
          {
           "who": "Chevyta",
           "text": "Suara apa itu? Kamu latihan atau pindah lemari?"
          },
          {
           "who": "Mikayla",
           "text": "Latihan yang kebablasan, Bu."
          },
          {
           "who": "narasi",
           "text": "Ia duduk, minum, dan berhenti. Mengakui kebablasan lebih cepat juga kemajuan."
          }
         ]
        },
        {
         "text": "Melipat selendang lagi karena takut sudah tidak bisa",
         "arah": "konflik",
         "effects": {
          "mental": -4,
          "motivasi": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Takut itu datang dengan suara yang sangat meyakinkan: kalau tidak dicoba, tidak perlu tahu. Mikayla menatap kain di tangannya lama."
          },
          {
           "who": "Mikayla",
           "text": "Aku sudah nunggu tiga bulan. Masa kalah sama pagi pertama?"
          },
          {
           "who": "narasi",
           "text": "Ia membukanya lagi. Bukan dengan gagah, hanya dengan jujur. Kadang itu cukup."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Dari dapur, Ibu memanggil sarapan. Mikayla membawa selendang itu keluar kamar dan meletakkannya di dekat tas sanggar. Pemandangan sederhana itu membuatnya tersenyum: tas yang lama diam kini kembali punya jadwal."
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
      "text": "Sarapan liburan tidak diburu bel sekolah. Ada nasi, ayam suwir, lalap, dan sambal yang Ibu letakkan jauh dari Mikayla karena tahu anaknya suka sok berani lalu mencari air seperti orang menemukan oase."
     },
     {
      "who": "Mikayla",
      "text": "Hari ini aku ke sanggar sore utuh pertama, Bu."
     },
     {
      "who": "Chevyta",
      "text": "Ibu tahu. Tasmu sudah kamu lihat lima kali sejak bangun."
     },
     {
      "who": "Mikayla",
      "text": "Aku cuma memastikan dia nggak kabur."
     },
     {
      "who": "Chevyta",
      "text": "Tas tidak kabur. Yang gelisah pemiliknya."
     },
     {
      "who": "narasi",
      "text": "Mikayla makan lebih banyak daripada pagi-pagi ujian. Perut yang tenang ternyata bisa menikmati makanan. Ia bercerita soal badannya yang kaku, dan Ibu mendengarkan tanpa langsung memberi ceramah yang sebenarnya sudah mereka berdua hafal."
     },
     {
      "who": "narasi",
      "text": "Ibu menyiapkan botol minum dan camilan untuk sore nanti. Ada pisang, roti kecil, dan uang jajan secukupnya. Logistik Ibu kembali bekerja, dan Mikayla merasa seperti atlet yang tim pendukungnya terdiri dari satu orang yang sangat tahu letak peniti."
     },
     {
      "who": "Chevyta",
      "text": "Nanti kalau capek, bilang ke Kak Lia. Jangan tunggu badanmu yang mengumumkan."
     },
     {
      "who": "Mikayla",
      "text": "Iya. Aku sudah tulis di buku: napas pendek, bahu kaku, hati senang."
     },
     {
      "who": "Chevyta",
      "text": "Hati senang itu jangan sampai hilang gara-gara sok kuat."
     },
     {
      "who": "narasi",
      "text": "Siang itu berjalan pelan. Mikayla membantu menjemur pakaian, membaca sebentar, lalu tidur siang yang awalnya ia tolak karena merasa liburan harus dipakai. Ibu hanya berkata tidur juga memakai liburan, dengan cara yang paling pintar."
     },
     {
      "choice": {
       "prompt": "Menunggu sore sanggar, bagaimana Mikayla mengisi hari?",
       "options": [
        {
         "text": "Makan cukup, tidur siang, dan menyiapkan tas tanpa panik",
         "arah": "sehat",
         "effects": {
          "stamina": 5,
          "tidur": 4,
          "kenyang": 3,
          "stres": -3
         },
         "flag": "x11_siap_sore",
         "response": [
          {
           "who": "narasi",
           "text": "Tidur siang itu tidak lama, tetapi bangunnya terasa seperti badan yang baru dicas. Tas sanggar sudah rapi, botol minum penuh, dan gelisahnya turun menjadi penasaran yang enak."
          },
          {
           "who": "Mikayla",
           "text": "Ternyata siap itu rasanya tenang ya, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Kadang. Kadang siap tetap deg-degan, tapi perutnya kenyang."
          }
         ]
        },
        {
         "text": "Berlatih diam-diam setiap jam agar sore nanti terlihat lancar",
         "arah": "paksa",
         "effects": {
          "stamina": -5,
          "fisik": -3,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Setiap latihan kecil terasa tidak seberapa, sampai sore datang dan badannya sudah memakai tenaga yang seharusnya dibawa ke sanggar. Mikayla menatap tasnya dengan kesal."
          },
          {
           "who": "Mikayla",
           "text": "Aku latihan buat latihan. Itu nggak masuk akal ya."
          },
          {
           "who": "Chevyta",
           "text": "Akhirnya kamu dengar sendiri."
          }
         ]
        },
        {
         "text": "Tidak makan siang karena terlalu gelisah",
         "arah": "abaikan",
         "effects": {
          "kenyang": -5,
          "stamina": -3,
          "mood": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Gelisah memang pandai membuat perut terasa penuh oleh udara. Ibu meletakkan piring kecil di depannya dan tidak berdebat panjang."
          },
          {
           "who": "Chevyta",
           "text": "Sedikit dulu. Sanggar tidak menerima penari yang cuma bawa deg-degan."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Sedikit."
          },
          {
           "who": "narasi",
           "text": "Sedikit itu ternyata habis juga. Badan sering lebih jujur daripada kepala."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Ketika jam berangkat tiba, Mikayla memakai sepatu dan menggendong tas sanggar. Beratnya dikenal bahunya. Ia berdiri di pintu sebentar, bukan karena ragu, melainkan karena ingin mengingat rasanya kembali dengan benar."
     }
    ]
   },
   {
    "bg": "jalan",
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
      "text": "Jalan ke sanggar masih sama, tetapi Mikayla melihatnya seperti orang yang baru pulang dari perjalanan jauh. Warung di tikungan, pohon yang akarnya mengangkat trotoar, dan suara anak-anak bermain di gang semuanya terasa dikenal sekaligus baru."
     },
     {
      "who": "narasi",
      "text": "Selama vakum, ia pernah menghindari jalan ini kalau bisa. Bukan karena benci, melainkan karena rindu yang tidak punya tempat duduk itu melelahkan. Kini setiap langkah justru membuat rindu itu berubah menjadi sesuatu yang bisa ia bawa."
     },
     {
      "who": "Mikayla",
      "text": "Tiga bulan. Rasanya kayak setahun, tapi jalannya tetap segini."
     },
     {
      "who": "narasi",
      "text": "Ponselnya bergetar. Rani mengirim pesan bahwa Salsa sudah memindahkan tasnya dari tempat Mikayla dengan upacara kecil. Salsa menambahkan bahwa upacaranya tidak ada makan-makan, jadi Mikayla jangan berharap terlalu banyak."
     },
     {
      "who": "narasi",
      "text": "Mikayla tertawa di tengah jalan sampai seorang ibu yang lewat ikut tersenyum. Teman-temannya tetap teman-temannya. Jarak tiga bulan tidak membuat mereka menjadi orang asing, dan kesadaran itu menghangatkan langkahnya."
     },
     {
      "who": "narasi",
      "text": "Namun semakin dekat ke sanggar, deg-degannya naik lagi. Datang sebentar untuk mendengar kabar Ancol berbeda dengan ikut sore utuh. Hari ini badannya akan ditanya sungguh-sungguh: masih ingat apa, masih kuat berapa lama."
     },
     {
      "who": "Mikayla",
      "text": "Napas dulu. Bukan takut dulu."
     },
     {
      "who": "narasi",
      "text": "Ia berhenti sebentar, minum, dan merapikan tali tas. Di kejauhan pintu sanggar terlihat. Tidak ada spanduk selamat datang, tidak ada musik penyambutan. Hanya pintu yang selama tiga bulan ia bayangkan, kini benar-benar di depan mata."
     },
     {
      "choice": {
       "prompt": "Pintu sanggar sudah terlihat. Apa yang Mikayla lakukan?",
       "options": [
        {
         "text": "Masuk dengan jujur: senang, gugup, dan belum segar sepenuhnya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "kelompok": 3,
          "stres": -2
         },
         "flag": "x11_masuk_jujur",
         "response": [
          {
           "who": "narasi",
           "text": "Ia tidak memasang wajah penari yang tidak pernah pergi. Ia masuk sebagai Mikayla yang baru lulus, baru vakum, dan sangat ingin kembali. Kejujuran itu membuat sambutan teman-temannya terasa lebih hangat."
          },
          {
           "who": "Rani",
           "text": "Akhirnya! Tempatmu sudah kosong, tas Salsa sudah pensiun."
          },
          {
           "who": "Mikayla",
           "text": "Aku kangen. Tapi badanku kaku, jangan kaget."
          }
         ]
        },
        {
         "text": "Berdiri lama di luar sampai Rani menemukannya",
         "arah": "abaikan",
         "effects": {
          "stres": 3,
          "mental": -2
         },
         "response": [
          {
           "who": "Rani",
           "text": "Kamu mau masuk atau mau jadi penjaga pintu?"
          },
          {
           "who": "Mikayla",
           "text": "Lagi mengumpulkan keberanian."
          },
          {
           "who": "Rani",
           "text": "Keberanianmu di dalam. Ayo, aku temani ambil."
          },
          {
           "who": "narasi",
           "text": "Mikayla tertawa dan mengikuti Rani. Kadang pintu memang lebih mudah dilewati berdua."
          }
         ]
        },
        {
         "text": "Masuk sambil berjanji akan langsung seperti dulu",
         "arah": "paksa",
         "effects": {
          "stres": 4,
          "motivasi": 2,
          "stamina": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Janji itu membuat bahunya naik sebelum latihan dimulai. Kak Lia melihatnya dari dalam dan langsung tahu wajah itu."
          },
          {
           "who": "Kak Lia",
           "text": "Turunkan bahumu, Mikayla. Kita mulai dari badan yang ada hari ini."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Kak. Badan hari ini, bukan badan tiga bulan lalu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di tikungan, ia melewati tempat fotokopi yang selama tiga bulan menjadi alamat keduanya. Dulu ia berdiri di sana membawa latihan soal, menunggu kertas hangat keluar satu-satu sambil menghitung hari. Sore ini ia hanya melambai kepada penjaganya dan terus berjalan. Ada tempat-tempat yang penting karena pernah menolong, bukan karena harus didatangi selamanya."
     },
     {
      "who": "Mikayla",
      "text": "Makasih ya, tempat fotokopi. Aku lulus juga gara-gara kertas-kertasmu."
     },
     {
      "who": "narasi",
      "text": "Ia juga melewati lapangan kecil tempat anak-anak bermain bola tanpa seragam dan tanpa jadwal. Liburan terdengar seperti teriakan mereka: bebas, berisik, dan tidak perlu menjelaskan rencana kepada siapa pun. Mikayla tersenyum. Kebebasannya sore ini bentuknya berbeda, tetapi sama-sama ia pilih."
     },
     {
      "who": "narasi",
      "text": "Pintu itu berbunyi sama seperti dulu. Bau kayu, kipas, dan suara teman-temannya menyambut tanpa upacara besar. Mikayla melangkah masuk dan merasakan sesuatu di dadanya duduk kembali ke tempatnya."
     }
    ]
   },
   {
    "bg": "sanggar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "pelatih",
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
      "text": "Tempat Mikayla memang sudah kosong. Tas Salsa diletakkan di sebelahnya seperti mantan penjaga yang masih ingin dekat. Rani menepuk lantai dengan dramatis, Salsa berpura-pura menghapus air mata, dan Kak Lia membiarkan keramaian itu hidup sebentar."
     },
     {
      "who": "Salsa",
      "text": "Tasku bilang dia bangga pernah menjaga tempat penari Ancol."
     },
     {
      "who": "Mikayla",
      "text": "Ancolnya belum, Sal. Latihannya saja baru mulai."
     },
     {
      "who": "Salsa",
      "text": "Tasku visioner."
     },
     {
      "who": "narasi",
      "text": "Kak Lia mengumpulkan mereka. Ia mengingatkan bahwa kabar IICF International Dance di Ancol adalah kesempatan besar, tetapi sore ini bukan hari untuk menyelesaikan semuanya. Sore ini untuk melihat badan, menyamakan napas, dan membangun lagi dari dasar yang jujur."
     },
     {
      "who": "narasi",
      "text": "Mikayla lega mendengarnya. Di kepalanya, Ancol sempat terdengar seperti ujian lain yang harus segera ditaklukkan. Di ruangan ini, Ancol kembali menjadi tujuan yang bisa dicicil, satu latihan pada satu waktu."
     },
     {
      "who": "Kak Lia",
      "text": "Yang baru kembali tidak dikejar. Yang lain juga tidak pamer. Kita kelompok, bukan lomba siapa paling tidak kaku."
     },
     {
      "who": "Rani",
      "text": "Aku juga kaku kok, Mik. Kemarin aku tidur salah bantal."
     },
     {
      "who": "Mikayla",
      "text": "Solidaritas leher ya, Ran."
     },
     {
      "who": "narasi",
      "text": "Pemanasan dimulai pelan. Mikayla mengikuti hitungan dan menemukan hal-hal kecil: bahunya mulai turun, napasnya mulai panjang, dan cermin tidak lagi terasa seperti hakim. Cermin hanya menunjukkan anak yang sedang kembali."
     },
     {
      "who": "narasi",
      "text": "Catatan paginya terbukti berguna. Ia tahu bagian mana yang kaku dan tidak terkejut ketika bagian itu meminta waktu lebih lama.",
      "jika": "x11_catat_kaku"
     },
     {
      "choice": {
       "prompt": "Pemanasan pertama terasa canggung. Bagaimana Mikayla menjalaninya?",
       "options": [
        {
         "text": "Mengikuti tahapan dan bertanya kalau ada yang terasa tidak enak",
         "arah": "sehat",
         "effects": {
          "fisik": 4,
          "pelatih": 4,
          "mental": 3
         },
         "flag": "x11_pemanasan_jujur",
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, bahuku masih naik terus. Aku pelankan ya?"
          },
          {
           "who": "Kak Lia",
           "text": "Pelankan. Bagus kamu sadar sebelum badanmu protes lebih keras."
          },
          {
           "who": "narasi",
           "text": "Beberapa hitungan kemudian bahunya turun sendiri. Kemajuan kecil itu terasa besar karena ia tidak memaksanya datang."
          }
         ]
        },
        {
         "text": "Meniru teman yang paling lentur sampai badannya protes",
         "arah": "paksa",
         "effects": {
          "fisik": -4,
          "stamina": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Badan orang lain ternyata bukan peta yang baik untuk badannya hari ini. Mikayla berhenti dengan napas pendek dan wajah kesal."
          },
          {
           "who": "Kak Lia",
           "text": "Lihat badanmu sendiri, Mikayla. Dia yang akan menari bersamamu."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Kak. Dia juga yang protes barusan."
          }
         ]
        },
        {
         "text": "Bercanda terus agar tidak ada yang melihat kakunya",
         "arah": "abaikan",
         "effects": {
          "kelompok": -2,
          "fokus": -3,
          "mood": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Candaan itu lucu dua kali pertama. Sesudah itu Kak Lia menatapnya dengan tenang, dan Mikayla tahu ia sedang bersembunyi di balik suara."
          },
          {
           "who": "Kak Lia",
           "text": "Boleh tertawa. Tapi badannya tetap didengarkan."
          },
          {
           "who": "Mikayla",
           "text": "Siap, Kak. Tertawa sambil dengar."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Ketika musik pertama dimainkan, Mikayla tidak langsung sempurna. Ia terlambat sepersekian detik, lalu pulang ke hitungan berikutnya. Tidak ada yang runtuh. Ruangan itu masih menerimanya, dan musik masih mengenalnya."
     }
    ]
   },
   {
    "bg": "sanggar-sore",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "lelah"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "salsa",
      "pos": "kanan",
      "expr": "lelah"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Latihan sore itu dibangun seperti tangga. Bagian mudah dulu, peralihan pelan, lalu potongan tarian yang lebih panjang. Setiap anak tangga terasa mungkin karena tidak ada yang menyuruh Mikayla melompat langsung ke atap."
     },
     {
      "who": "narasi",
      "text": "Staminanya memang belum kembali. Pada pengulangan ketiga, napasnya lebih pendek daripada Rani dan Salsa. Dulu perbedaan itu akan membuatnya malu lalu memaksa. Kini ia mengangkat tangan dan meminta jeda minum."
     },
     {
      "who": "Kak Lia",
      "text": "Istirahat dua menit semua. Yang merasa kuat juga minum. Kuat bukan berarti tidak butuh air."
     },
     {
      "who": "Salsa",
      "text": "Aku suka aturan ini. Aku kuat dan haus."
     },
     {
      "who": "Rani",
      "text": "Kamu haus sejak datang, Sal."
     },
     {
      "who": "narasi",
      "text": "Mereka duduk di lantai, botol minum berderet seperti penonton kecil. Mikayla makan pisang dari Ibu dan membagi roti kecilnya. Sore utuh pertama ternyata bukan pembuktian besar; ia hanya latihan yang baik dengan teman-teman yang tahu kapan berhenti."
     },
     {
      "who": "narasi",
      "text": "Sesudah jeda, gerakannya lebih bersih. Bukan karena badannya tiba-tiba seperti dulu, melainkan karena badan yang diberi air dan napas memang bekerja lebih baik daripada badan yang dimarahi."
     },
     {
      "who": "Mikayla",
      "text": "Tadi peralihannya masuk."
     },
     {
      "who": "Rani",
      "text": "Aku lihat. Penggarisnya mulai lentur."
     },
     {
      "who": "Mikayla",
      "text": "Jangan bilang-bilang. Nanti penggarisnya sombong."
     },
     {
      "who": "narasi",
      "text": "Kak Lia menutup latihan sebelum semua orang habis. Persiapan Ancol masih panjang: stamina, formasi, kostum, dan banyak sore lain. Tetapi hari ini fondasinya diletakkan tanpa ada yang harus runtuh untuk membuktikan semangat."
     },
     {
      "choice": {
       "prompt": "Latihan selesai dan badan pegal wajar. Apa sikap Mikayla?",
       "options": [
        {
         "text": "Menerima kemajuan hari ini dan mencatat PR latihan berikutnya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "motivasi": 4,
          "fisik": 2
         },
         "flag": "x11_fondasi_ancol",
         "response": [
          {
           "who": "narasi",
           "text": "Catatannya pendek: napas lebih baik sesudah jeda, peralihan masuk dua kali, Ancol dicicil. Ia menutup buku dengan rasa puas yang tidak berisik."
          },
          {
           "who": "Kak Lia",
           "text": "Itu cara kembali yang benar."
          },
          {
           "who": "Mikayla",
           "text": "Pelan, tapi nggak berhenti ya, Kak."
          }
         ]
        },
        {
         "text": "Meminta latihan tambahan sendiri sampai sanggar tutup",
         "arah": "paksa",
         "effects": {
          "fisik": -5,
          "stamina": -4
         },
         "response": [
          {
           "who": "Kak Lia",
           "text": "Tidak hari ini. Kamu baru kembali, bukan baru dihukum."
          },
          {
           "who": "narasi",
           "text": "Mikayla ingin membantah, lalu merasakan kakinya yang pegal ikut setuju dengan Kak Lia. Ia membereskan tas dengan sedikit kecewa dan banyak lega."
          },
          {
           "who": "Mikayla",
           "text": "Besok lagi ya, Kak."
          },
          {
           "who": "Kak Lia",
           "text": "Besok lagi. Itu janji yang lebih bagus."
          }
         ]
        },
        {
         "text": "Membandingkan diri dengan teman sampai senangnya hilang",
         "arah": "konflik",
         "effects": {
          "mental": -4,
          "mood": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rani memang lebih segar, Salsa lebih cepat hafal perubahan kecil. Mikayla menatap botol minumnya dan hampir lupa bahwa sore ini ia sudah kembali."
          },
          {
           "who": "Rani",
           "text": "Mik, kamu vakum tiga bulan dan tadi peralihanmu masuk. Itu bukan kalah."
          },
          {
           "who": "Mikayla",
           "text": "Iya. Aku cuma lupa sebentar."
          },
          {
           "who": "narasi",
           "text": "Teman yang baik kadang mengembalikan ingatan yang dicuri perbandingan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka mematikan kipas dan merapikan ruangan bersama. Mikayla menatap tempatnya sekali lagi sebelum keluar. Tempat itu tidak lagi dijaga tas. Tempat itu sudah ia duduki lagi, dengan badan kaku, hati senang, dan sore yang selesai dengan benar."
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
      "text": "Warung dekat sanggar menyambut mereka seperti pos perhentian resmi anak latihan. Penjualnya langsung tahu Mikayla sudah lama tidak datang, karena warung kecil punya ingatan yang lebih baik daripada banyak orang."
     },
     {
      "who": "Penjual warung",
      "text": "Eh, yang habis vakum ujian. Sudah lulus ya? Wajahnya sudah wajah liburan."
     },
     {
      "who": "Mikayla",
      "text": "Sudah, Bu. Sekarang wajahnya wajah lapar."
     },
     {
      "who": "Penjual warung",
      "text": "Itu wajah yang Ibu paling bisa bantu."
     },
     {
      "who": "narasi",
      "text": "Rani ingin es, Salsa ingin roti dan kerupuk, Mikayla menatap etalase sambil menghitung uang. Ibu sudah memberi camilan dan ia sudah memakannya, tetapi sore utuh pertama rasanya pantas dirayakan kecil-kecilan."
     },
     {
      "minigame": "jajan",
      "title": "Jajan Sore Utuh Pertama",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Mereka duduk di bangku depan warung sambil membicarakan Ancol dengan cara anak-anak membicarakan hal besar: campuran kagum, takut, dan pertanyaan soal makanan di sana nanti. Tidak ada yang tahu semuanya, dan itu justru membuat obrolannya hidup."
     },
     {
      "who": "Salsa",
      "text": "Di Ancol nanti penarinya dari mana-mana. Aku harus bawa camilan yang internasional juga nggak?"
     },
     {
      "who": "Rani",
      "text": "Camilanmu tetap kerupuk, Sal."
     },
     {
      "who": "Salsa",
      "text": "Kerupuk bisa bergaul dengan siapa saja."
     },
     {
      "who": "narasi",
      "text": "Mikayla tertawa sampai harus memegang botol minumnya. Tiga bulan lalu ia merindukan sore seperti ini dari meja belajar. Kini sore itu ada di tangannya, sederhana dan hangat, dengan pegal di kaki dan teman di kiri-kanan."
     },
     {
      "choice": {
       "prompt": "Jajan perayaan kecil harus dipilih. Apa yang Mikayla lakukan?",
       "options": [
        {
         "text": "Membeli makanan dan minum yang cukup, lalu berbagi seperlunya",
         "arah": "sehat",
         "effects": {
          "kenyang": 4,
          "hidrasi": 3,
          "mood": 4,
          "kelompok": 3
         },
         "flag": "x11_rayakan_kecil",
         "response": [
          {
           "who": "narasi",
           "text": "Roti dan susu itu mengembalikan tenaganya tanpa membuat perut berat. Kerupuk Salsa tetap berputar sebagai mata uang persahabatan yang sah."
          },
          {
           "who": "Salsa",
           "text": "Satu kerupuk untuk penari yang kembali."
          },
          {
           "who": "Mikayla",
           "text": "Diterima dengan hormat."
          }
         ]
        },
        {
         "text": "Menghabiskan semua uang karena merasa sudah bebas",
         "arah": "abaikan",
         "effects": {
          "mood": 3,
          "stres": 2,
          "kenyang": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kantongnya penuh dan dompetnya ringan. Mikayla baru ingat liburan masih panjang dan warung akan tetap ada besok, sedangkan uang jajannya tidak tumbuh di pohon sanggar."
          },
          {
           "who": "Rani",
           "text": "Besok kamu tim bekal Ibu ya."
          },
          {
           "who": "Mikayla",
           "text": "Tim bekal itu tim kuat sebenarnya."
          }
         ]
        },
        {
         "text": "Tidak jajan dan bilang latihan belum pantas dirayakan",
         "arah": "konflik",
         "effects": {
          "mood": -3,
          "kenyang": -2,
          "mental": -2
         },
         "response": [
          {
           "who": "Rani",
           "text": "Kamu kembali sesudah tiga bulan. Itu pantas, Mik."
          },
          {
           "who": "narasi",
           "text": "Mikayla diam sebentar. Ia sering menunggu hasil besar untuk boleh senang, padahal sore ini sendiri sudah hasil dari banyak sabar."
          },
          {
           "who": "Mikayla",
           "text": "Oke. Roti satu. Perayaan kecil."
          },
          {
           "who": "Salsa",
           "text": "Nah, begitu. Kecil juga perayaan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka berpisah ketika langit mulai gelap. Mikayla berjalan pulang dengan langkah yang pegal tetapi ringan. Ancol masih jauh, latihannya belum selesai, dan justru itu kabar baik: masih ada banyak sore untuk kembali menjadi dirinya."
     }
    ]
   },
   {
    "bg": "kamar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "lelah"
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
      "text": "Di rumah, Ibu sudah menyiapkan makan malam dan air hangat. Mikayla mandi, mengganti baju, lalu duduk di meja dengan rambut basah dan cerita yang tumpah sebelum ditanya lengkap."
     },
     {
      "who": "Mikayla",
      "text": "Tempatku masih ada, Bu. Badanku kaku, tapi peralihanku masuk dua kali. Kak Lia nggak nyuruh aku ngejar tiga bulan dalam sehari."
     },
     {
      "who": "Chevyta",
      "text": "Bagus. Kalau disuruh begitu, Ibu yang datang bawa kalender."
     },
     {
      "who": "Mikayla",
      "text": "Ibu menakutkan kalau sudah bawa kalender."
     },
     {
      "who": "narasi",
      "text": "Makanan malam itu terasa enak karena badannya benar-benar bekerja hari ini. Nasi, sayur, lauk, dan teh hangat mengembalikan tenaga yang dipakai di sanggar. Mikayla makan tanpa terburu-buru, sesekali menggerakkan bahu yang masih pegal."
     },
     {
      "who": "narasi",
      "text": "Ibu bertanya soal Ancol, dan Mikayla menjawab dengan jujur: belum siap, masih banyak latihan, kostum dan formasi belum dibereskan, stamina masih dibangun. Mengatakan belum siap ternyata tidak membuatnya takut. Belum siap hanya berarti sedang bersiap."
     },
     {
      "who": "Chevyta",
      "text": "Kamu kedengaran lebih tenang daripada sebelum ujian."
     },
     {
      "who": "Mikayla",
      "text": "Soalnya sekarang aku tahu dicicil itu beneran bisa. Ujian saja bisa, Ancol juga dicicil."
     },
     {
      "who": "narasi",
      "text": "Sesudah makan, ia menyiapkan tas untuk latihan berikutnya dan meletakkan selendang di atasnya. Bukan di lemari dalam, bukan dilipat untuk dilupakan. Selendang itu kini bagian dari hari-hari liburannya lagi."
     },
     {
      "who": "narasi",
      "text": "Badannya meminta tidur lebih awal. Pegal yang wajar, perut kenyang, dan kepala yang tidak lagi bertengkar dengan kalender membuat tempat tidur terlihat seperti hadiah paling masuk akal."
     },
     {
      "choice": {
       "prompt": "Malam sesudah sore utuh pertama, apa yang Mikayla pilih?",
       "options": [
        {
         "text": "Tidur cukup dan membiarkan badan pulih untuk latihan berikutnya",
         "arah": "sehat",
         "effects": {
          "tidur": 5,
          "fisik": 4,
          "stamina": 4
         },
         "flag": "x11_tidur_pulih",
         "response": [
          {
           "who": "narasi",
           "text": "Ia mematikan lampu tanpa membuka video tari lagi. Di dalam gelap, hitungan latihan sore tadi berputar pelan lalu berhenti sendiri, seperti musik yang tahu waktunya pulang."
          },
          {
           "who": "Mikayla",
           "text": "Besok lagi. Pelan-pelan."
          },
          {
           "who": "narasi",
           "text": "Tidurnya nyenyak, tanpa alarm ujian dan tanpa mimpi antrean kantin."
          }
         ]
        },
        {
         "text": "Berlatih lagi di kamar agar besok terlihat lebih lancar",
         "arah": "paksa",
         "effects": {
          "fisik": -4,
          "tidur": -4,
          "stamina": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kakinya yang pegal langsung mengajukan protes. Mikayla berhenti sesudah beberapa menit, kesal karena hampir merusak sore yang sudah baik."
          },
          {
           "who": "Chevyta",
           "text": "Sanggarnya sudah tutup, Mikayla. Badanmu juga."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Tutup beneran sekarang."
          }
         ]
        },
        {
         "text": "Bermain ponsel sampai larut karena liburan",
         "arah": "abaikan",
         "effects": {
          "tidur": -4,
          "mood": 2,
          "stamina": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Liburan memang tidak punya bel sekolah, tetapi badan yang baru latihan tetap punya jam lelahnya sendiri. Mata Mikayla perih ketika akhirnya ia meletakkan ponsel."
          },
          {
           "who": "Mikayla",
           "text": "Besok aku nggak akan bilang liburan itu bebas tidur."
          },
          {
           "who": "narasi",
           "text": "Ia mengatur pengingat pelan, bukan untuk ujian, melainkan untuk menjaga dirinya sendiri."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sebelum benar-benar tidur, Mikayla membuka buku catatannya sekali lagi. Di halaman lama ada lingkaran merah hari kembali, daftar materi ujian, dan keluhan-keluhan kecil yang kini terbaca seperti surat dari anak yang lebih muda. Ia tidak menghapus apa pun. Tiga bulan itu bagian dari ceritanya, sama seperti panggung besar dan sore ini."
     },
     {
      "who": "Mikayla",
      "text": "Kita sampai juga ya."
     },
     {
      "who": "narasi",
      "text": "Ia menulis tanggal hari ini dan tiga kata sederhana: kembali, kaku, senang. Lalu ia menutup buku itu. Tidak semua hari penting butuh kalimat panjang; kadang tiga kata jujur sudah cukup untuk menandai pintu yang akhirnya terbuka lagi."
     },
     {
      "who": "narasi",
      "text": "Liburan itu baru mulai. SD sudah selesai, SMP belum datang, dan Ancol menunggu di kejauhan dengan banyak latihan di antaranya. Mikayla tidur sebagai anak yang sudah membuka lipatan selendangnya lagi, dan kali ini ia tahu kembali juga punya hitungannya sendiri."
     }
    ]
   }
  ]
 },
 {
  "id": "x12",
  "insertAfter": 9,
  "fase": "Liburan SD ke SMP",
  "title": "Tiga Hari Sesudah Angin Ancol",
  "subtitle": "Istirahat, persiapan SMP, dan pesan yang belum terjawab",
  "scenes": [
   {
    "bg": "kamar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "lelah"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Mikayla bangun lebih siang daripada biasanya, dengan kaki yang masih mengingat panggung Ancol dan rambut yang entah bagaimana tetap membawa samar bau laut. Liburan tidak memasang alarm, dan badannya memanfaatkan kebaikan itu sepenuhnya."
     },
     {
      "who": "narasi",
      "text": "Di kursi ada tas kostum yang semalam hanya sempat ia letakkan, belum dibereskan. Di meja ada ponsel dengan pesan Kak Lia: terima kasih untuk hari ini, istirahat yang cukup, dan Mikayla diminta datang sedikit lebih awal pada latihan berikutnya. Pesan itu pendek, sopan, dan sejak semalam berhasil menjadi benda paling berisik di kamar."
     },
     {
      "who": "Mikayla",
      "text": "Lebih awal itu kenapa ya?"
     },
     {
      "who": "narasi",
      "text": "Ia sudah bertanya begitu kepada Ibu, kepada cermin, dan sekarang kepada langit-langit. Langit-langit tidak memberi jawaban baru. Yang ada hanya perut yang berbunyi dan kaki yang pegal setiap kali ia mengubah posisi."
     },
     {
      "who": "narasi",
      "text": "Kemarin dunia tari terasa luas: kostum warna-warni, musik dari panggung lain, angin Ancol, dan tarian Betawi yang ia bawa dengan bangga. Pagi ini dunia menyusut lagi menjadi kamar, tas yang belum dibongkar, dan pertanyaan kecil yang menolak menunggu dengan tenang."
     },
     {
      "who": "Chevyta",
      "text": "Mikayla, sudah bangun? Sarapan dulu, penasaran belakangan."
     },
     {
      "who": "Mikayla",
      "text": "Penasarannya sudah bangun dari semalam, Bu."
     },
     {
      "who": "Chevyta",
      "text": "Kalau begitu penasaran juga harus makan. Ayo."
     },
     {
      "who": "narasi",
      "text": "Mikayla duduk pelan-pelan dan menggerakkan pergelangan kakinya. Tidak ada yang sakit tajam, hanya lelah yang wajar sesudah hari besar dan perjalanan pulang. Ia mengenal bedanya sekarang, dan pengetahuan itu membuatnya tidak panik."
     },
     {
      "who": "narasi",
      "text": "Ia menatap foto kelompok di ponsel sebentar. Semua orang tertawa tidak kompak, selendang ada di mana-mana, dan wajahnya sendiri terlihat bahagia dengan cara yang tidak dibuat-buat. Apa pun arti pesan Kak Lia, hari kemarin tetap hari yang baik."
     },
     {
      "choice": {
       "prompt": "Pagi sesudah Ancol, badan lelah dan kepala penasaran. Apa langkah pertama Mikayla?",
       "options": [
        {
         "text": "Mandi, sarapan, dan membiarkan pertanyaan menunggu gilirannya",
         "arah": "sehat",
         "effects": {
          "stamina": 4,
          "kenyang": 3,
          "stres": -3
         },
         "flag": "x12_pagi_tenang",
         "response": [
          {
           "who": "narasi",
           "text": "Air dan makanan ternyata lebih pandai menenangkan kepala daripada menatap ponsel berulang-ulang. Pesan itu tidak berubah, tetapi Mikayla yang membacanya sudah lebih segar."
          },
          {
           "who": "Mikayla",
           "text": "Oke. Aku penasaran, tapi nggak harus cemas."
          },
          {
           "who": "narasi",
           "text": "Ia meletakkan ponsel menghadap bawah. Latihan berikutnya masih beberapa hari lagi, dan liburan tidak perlu dihabiskan di ruang tunggu."
          }
         ]
        },
        {
         "text": "Membaca pesan Kak Lia berulang-ulang mencari arti tersembunyi",
         "arah": "konflik",
         "effects": {
          "stres": 4,
          "mental": -2,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kata sedikit lebih awal dibaca seperti kode rahasia. Apakah sedikit itu sepuluh menit? Setengah jam? Apakah ada yang salah dengan peniti, formasi, atau senyumnya di Ancol?"
          },
          {
           "who": "Chevyta",
           "text": "Pesan itu tidak akan bertambah panjang kalau ditatap."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Tapi kepalaku nambah panjang sendiri."
          },
          {
           "who": "narasi",
           "text": "Ibu menyodorkan piring. Kepala yang panjang pun tetap butuh sarapan."
          }
         ]
        },
        {
         "text": "Tidur lagi sampai siang dan melewatkan sarapan",
         "arah": "abaikan",
         "effects": {
          "tidur": 4,
          "kenyang": -4,
          "stamina": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tidur tambahan itu enak, tetapi ketika bangun perutnya kosong dan kepalanya berat. Liburan memang bebas, tetapi badan tetap mencatat jam makan yang dilewatkan."
          },
          {
           "who": "Chevyta",
           "text": "Istirahat itu bagus. Menghilang dari sarapan beda lagi."
          },
          {
           "who": "Mikayla",
           "text": "Aku makan sekarang, Bu. Banyak tapi pelan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di luar kamar, rumah berjalan seperti biasa. Ada suara air, piring, dan Ibu bersenandung lagu lama yang tidak pernah selesai. Mikayla mengikuti suara itu ke dapur, membawa lelah Ancol dan penasaran yang kini sedikit lebih sopan."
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
      "text": "Sarapan hari itu sederhana dan tepat: nasi hangat, telur, sayur, dan buah potong. Ibu duduk di seberang Mikayla dengan tehnya, siap mendengar cerita Ancol versi sesudah tidur, yang biasanya berbeda dari versi capek semalam."
     },
     {
      "who": "Chevyta",
      "text": "Coba cerita lagi. Semalam kamu cerita sambil menguap, Ancolnya jadi setengah mimpi."
     },
     {
      "who": "Mikayla",
      "text": "Penarinya banyak banget, Bu. Kostumnya beda-beda, musiknya beda-beda. Aku kira aku bakal merasa kecil. Ternyata aku malah mikir, oh, kita juga punya rumah buat dibawa."
     },
     {
      "who": "Chevyta",
      "text": "Itu kalimat yang Ibu suka."
     },
     {
      "who": "narasi",
      "text": "Mikayla bercerita soal ruang ganti, peniti Rani yang kabur, Salsa dan hukum perayaan yang selalu soal makanan, serta angin yang sesekali menyentuh selendang mereka. Ibu tertawa pada bagian yang tepat dan diam pada bagian yang memang perlu didiamkan."
     },
     {
      "who": "narasi",
      "text": "Ketika cerita sampai pada pesan Kak Lia, sendok Mikayla berhenti sebentar. Ibu melihatnya, tentu saja. Ibu memiliki penglihatan khusus untuk anak yang pura-pura tidak kepikiran."
     },
     {
      "who": "Chevyta",
      "text": "Masih mikirin pesan itu?"
     },
     {
      "who": "Mikayla",
      "text": "Sedikit. Banyaknya sudah kukasih sarapan."
     },
     {
      "who": "Chevyta",
      "text": "Bagus. Nanti kamu datang lebih awal, dengarkan, baru tahu. Jangan karang jawabannya duluan."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengangguk. Mengarang jawaban memang keahlian kepalanya kalau sedang lelah. Hari ini ia ingin memberi liburan kesempatan menjadi liburan, bukan gladi kecemasan."
     },
     {
      "who": "narasi",
      "text": "Sesudah makan, Ibu mengeluarkan daftar kecil di kertas: perlengkapan SMP yang belum lengkap, buku, alat tulis, tas yang perlu dicek, dan hal-hal rumah yang tertunda selama persiapan Ancol. Daftar itu tidak panjang, tetapi cukup untuk mengingatkan bahwa hidup berikutnya sudah mengetuk pelan."
     },
     {
      "choice": {
       "prompt": "Daftar persiapan SMP ada di meja. Bagaimana Mikayla menyambutnya?",
       "options": [
        {
         "text": "Membacanya bersama Ibu dan membagi mana yang hari ini, mana yang nanti",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "ibu": 4,
          "stres": -3
         },
         "flag": "x12_daftar_smp",
         "response": [
          {
           "who": "narasi",
           "text": "Daftar yang dibagi terasa jauh lebih manusiawi. Hari ini membereskan kostum dan mengecek tas. Besok membeli perlengkapan. Tidak ada yang harus selesai dalam satu napas."
          },
          {
           "who": "Mikayla",
           "text": "Dicicil lagi ya, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Hidup kamu memang langganan dicicil. Dan berhasil terus."
          }
         ]
        },
        {
         "text": "Panik karena SMP terasa tiba-tiba sangat dekat",
         "arah": "konflik",
         "effects": {
          "stres": 5,
          "mental": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, aku belum siap jadi anak SMP. Aku baru saja nari di Ancol."
          },
          {
           "who": "Chevyta",
           "text": "Tidak ada yang menyuruh kamu siap semuanya hari ini. Kita cuma beli buku dan pensil dulu."
          },
          {
           "who": "narasi",
           "text": "Mikayla tertawa kecil. Pensil memang jauh lebih tidak menakutkan daripada masa depan."
          }
         ]
        },
        {
         "text": "Menunda daftar itu dan bilang liburan masih panjang",
         "arah": "abaikan",
         "effects": {
          "stres": 2,
          "fokus": -3,
          "ibu": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Liburan memang masih ada, tetapi daftar di meja tidak ikut berlibur. Ibu melipatnya dan meletakkannya di kulkas, tempat semua hal penting keluarga itu akhirnya tinggal."
          },
          {
           "who": "Chevyta",
           "text": "Besok kita lihat lagi. Kertasnya tidak akan kabur."
          },
          {
           "who": "Mikayla",
           "text": "Sayang sekali."
          },
          {
           "who": "narasi",
           "text": "Ia tersenyum, tetapi tahu besok ia harus benar-benar membacanya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mikayla membantu mencuci piring sambil bersenandung. Di kepalanya, Ancol, SMP, dan pesan Kak Lia duduk bertiga tanpa berkelahi. Untuk pagi ini, itu sudah kemajuan yang cukup."
     }
    ]
   },
   {
    "bg": "rumah",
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
      "text": "Tas kostum akhirnya dibongkar di ruang tengah. Kostum yang kemarin terlihat megah di panggung kini hanya kain yang perlu diangin-anginkan, selendang yang harus dicek, dan peniti-peniti yang jumlahnya selalu lebih sedikit daripada ketika berangkat."
     },
     {
      "who": "Mikayla",
      "text": "Peniti itu sebenarnya punya kehidupan sendiri ya."
     },
     {
      "who": "Chevyta",
      "text": "Peniti Rani yang kamu pinjamkan sudah kembali?"
     },
     {
      "who": "Mikayla",
      "text": "Belum. Penitiku sekarang warga sanggar."
     },
     {
      "who": "narasi",
      "text": "Mereka memeriksa jahitan, kancing, dan bagian yang terkena keringat atau debu Ancol. Tidak ada kerusakan besar. Hanya satu peniti bengkok dan selendang yang perlu dicuci pelan agar warnanya tetap baik."
     },
     {
      "who": "narasi",
      "text": "Mikayla memegang selendang itu sebentar. Kemarin kain ini bergerak di depan penonton yang tidak ia kenal. Hari ini kain ini menunggu ember dan sabun. Ia menyukai kenyataan bahwa hal besar pun tetap perlu dirawat dengan cara biasa."
     },
     {
      "minigame": "kostum",
      "title": "Merapikan Kostum Sesudah Ancol",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Kostum digantung, selendang dicuci pelan, dan tas dikosongkan dari bungkus camilan serta tisu yang entah sejak kapan tinggal di sana. Membereskan ternyata juga cara menutup hari besar dengan hormat, bukan hanya meletakkannya di kursi."
     },
     {
      "who": "narasi",
      "text": "Di dasar tas ia menemukan buku catatannya. Halaman Ancol belum ditulis lengkap, hanya beberapa kata yang ia catat di perjalanan: luas, rumah, angin, pulang ke musik. Mikayla membaca kata-kata itu dan tersenyum."
     },
     {
      "who": "Mikayla",
      "text": "Nanti aku tulis yang benar. Sekarang tanganku masih bau sabun."
     },
     {
      "choice": {
       "prompt": "Kostum sudah rapi dan buku catatan terbuka. Apa yang Mikayla lakukan?",
       "options": [
        {
         "text": "Menulis kenangan Ancol dengan jujur, termasuk lelah dan penasarannya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "motivasi": 4,
          "mood": 3
         },
         "flag": "x12_tulis_ancol",
         "response": [
          {
           "who": "narasi",
           "text": "Ia menulis soal penari lain, kelompoknya, Ibu di antara penonton, dan pesan Kak Lia yang belum ia tahu artinya. Di akhir ia menambahkan: belum tahu juga boleh."
          },
          {
           "who": "Mikayla",
           "text": "Biar Mikayla nanti ingat, aku pernah nunggu tanpa tahu."
          },
          {
           "who": "narasi",
           "text": "Buku itu ditutup dengan hati yang lebih ringan."
          }
         ]
        },
        {
         "text": "Menulis daftar kemungkinan arti pesan Kak Lia sampai cemas",
         "arah": "konflik",
         "effects": {
          "stres": 4,
          "mental": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Daftar itu mulai masuk akal lalu cepat menjadi dramatis. Mikayla menatap tulisannya sendiri dan menggeleng."
          },
          {
           "who": "Mikayla",
           "text": "Ini bukan catatan. Ini sinetron."
          },
          {
           "who": "narasi",
           "text": "Ia mencoret halaman itu pelan-pelan dan menulis satu kalimat saja: datang lebih awal, dengarkan."
          }
         ]
        },
        {
         "text": "Membiarkan tas dan catatan berantakan karena liburan",
         "arah": "abaikan",
         "effects": {
          "stres": 2,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Berantakan itu awalnya terasa bebas. Dua jam kemudian ia mencari botol minum di antara kain dan bungkus camilan, lalu menyerah pada kenyataan bahwa rapi memang menolong."
          },
          {
           "who": "Chevyta",
           "text": "Liburan tidak melarang beres-beres, Nak."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Berantakannya yang melarang aku santai."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore itu rumah terasa tenang. Kostum tergantung, selendang mengering, dan Mikayla rebahan membaca tanpa merasa harus menjadi siapa-siapa. Sesudah panggung internasional, menjadi anak di rumah sendiri ternyata juga peran yang ia rindukan."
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
      "text": "Besoknya mereka pergi membeli perlengkapan SMP. Toko alat tulis dan pasar di sekitarnya ramai oleh keluarga-keluarga yang membawa daftar serupa: buku, pensil, penghapus, penggaris, map, dan anak-anak yang tiba-tiba merasa semua warna pulpen adalah keputusan hidup."
     },
     {
      "who": "Mikayla",
      "text": "Bu, buku yang ini sampulnya bagus. Yang itu juga. Aku harus pilih yang mana?"
     },
     {
      "who": "Chevyta",
      "text": "Yang kertasnya enak ditulis dan harganya masuk akal. Sampul tidak ikut mengerjakan tugas."
     },
     {
      "who": "Mikayla",
      "text": "Tapi sampul bikin semangat."
     },
     {
      "who": "Chevyta",
      "text": "Semangat boleh satu. Sisanya yang biasa saja."
     },
     {
      "who": "narasi",
      "text": "Penjual toko tersenyum mendengar perundingan itu. Ia menunjukkan buku yang kertasnya tidak terlalu tipis, pensil yang tidak mudah patah, dan penghapus yang benar-benar menghapus, bukan hanya menyebarkan kesalahan menjadi lebih abu-abu."
     },
     {
      "who": "narasi",
      "text": "Mikayla memegang tas sekolah yang sedang dipertimbangkan. Tas SD-nya masih bisa dipakai, tetapi resletingnya sudah sering protes dan talinya mulai lelah. SMP di Jakarta akan membawa buku lebih banyak, dan bahunya pantas dibantu."
     },
     {
      "who": "Penjual toko",
      "text": "Coba digendong dulu, Nak. Tas bagus itu yang enak di bahu, bukan cuma enak difoto."
     },
     {
      "who": "Mikayla",
      "text": "Kayak kostum ya. Harus bisa diajak bergerak."
     },
     {
      "who": "Penjual toko",
      "text": "Nah, anak ini ngerti."
     },
     {
      "who": "narasi",
      "text": "Di antara rak buku dan alat tulis, SMP mulai terasa nyata. Bukan lagi kata besar di kalender, melainkan pensil, map, dan tas yang akan ia bawa setiap pagi. Nyata ternyata lebih tidak menakutkan daripada bayangan."
     },
     {
      "choice": {
       "prompt": "Pilihan perlengkapan banyak dan uang harus dijaga. Bagaimana Mikayla berbelanja?",
       "options": [
        {
         "text": "Mengikuti daftar, memilih yang awet, dan satu barang yang membuatnya semangat",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "ibu": 4,
          "mood": 3
         },
         "flag": "x12_belanja_wajar",
         "response": [
          {
           "who": "narasi",
           "text": "Satu buku bersampul bagus masuk keranjang, sisanya pilihan yang masuk akal. Mikayla merasa dewasa dengan cara yang sederhana: tahu beda ingin dan perlu, tanpa harus membenci yang ia inginkan."
          },
          {
           "who": "Chevyta",
           "text": "Nah. Anak SMP mulai kelihatan."
          },
          {
           "who": "Mikayla",
           "text": "Anak SMP yang masih suka sampul bagus."
          }
         ]
        },
        {
         "text": "Mengambil semua yang lucu sampai daftar terlupakan",
         "arah": "abaikan",
         "effects": {
          "mood": 3,
          "stres": 3,
          "ibu": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Keranjang itu penuh warna dan hampir tidak berisi yang benar-benar dibutuhkan. Ibu menatapnya, lalu menatap daftar, lalu menatap Mikayla."
          },
          {
           "who": "Chevyta",
           "text": "Kita belanja sekolah atau membuka toko?"
          },
          {
           "who": "Mikayla",
           "text": "Kita... kurangi separuh."
          },
          {
           "who": "narasi",
           "text": "Mengembalikan barang satu-satu ternyata juga pelajaran, walau tidak ada di daftar."
          }
         ]
        },
        {
         "text": "Menolak memilih karena takut salah dan ingin cepat pulang",
         "arah": "konflik",
         "effects": {
          "stres": 4,
          "mental": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ibu saja yang pilih. Aku takut salah."
          },
          {
           "who": "Chevyta",
           "text": "Pensil tidak punya jawaban salah sebesar itu, Mikayla. Coba satu-satu."
          },
          {
           "who": "narasi",
           "text": "Ia memilih pensil dulu, lalu buku, lalu map. Keputusan kecil yang dicicil ternyata tidak menggigit."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka keluar toko membawa kantong perlengkapan dan daftar yang sebagian besar sudah dicoret. Mikayla menggendong tas barunya sebentar di jalan, mencoba rasanya. Bahunya setuju. Kepalanya masih belajar, tetapi itu memang tugas minggu-minggu berikutnya."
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
      "id": "chevyta",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sesudah belanja, perut mereka mengajukan usul yang sangat masuk akal: berhenti di warung makan kecil sebelum pulang. Kipasnya berputar, es teh datang cepat, dan bau lauk hangat membuat daftar SMP terasa jauh lebih ramah."
     },
     {
      "who": "Mikayla",
      "text": "Bu, anak SMP makannya lebih banyak nggak?"
     },
     {
      "who": "Chevyta",
      "text": "Anak yang tumbuh dan latihan tari memang harus makan cukup. Bukan lomba banyak, yang penting cukup dan teratur."
     },
     {
      "who": "Mikayla",
      "text": "Aku setuju sama aturan ini."
     },
     {
      "who": "narasi",
      "text": "Mereka makan sambil membicarakan hal-hal praktis: jam bangun yang mungkin berubah, bekal, uang jajan, dan bagaimana tas sanggar dan tas sekolah akan berbagi minggu yang sama. Belum ada jadwal pasti, tetapi membicarakannya di atas makanan hangat terasa lebih ringan."
     },
     {
      "who": "narasi",
      "text": "Mikayla teringat kalender pensil kelas enam dan bagaimana ia belajar mencicil. SMP mungkin lebih banyak pelajarannya, guru berganti-ganti, dan teman-teman baru. Tetapi ia sudah pernah menjadi anak baru di sanggar, dan anak baru itu akhirnya menari di Ancol."
     },
     {
      "who": "Mikayla",
      "text": "Aku nanti anak baru lagi ya, Bu."
     },
     {
      "who": "Chevyta",
      "text": "Iya. Dan kamu sudah tahu anak baru tidak selamanya baru."
     },
     {
      "who": "Mikayla",
      "text": "Asal kantinnya ketemu dulu."
     },
     {
      "who": "Chevyta",
      "text": "Prioritas kamu selalu jelas."
     },
     {
      "who": "narasi",
      "text": "Mereka tertawa. Di meja sebelah, keluarga lain juga membawa kantong alat tulis dan anak yang memeluk tas barunya. Mikayla merasa tidak sendirian dalam peralihan ini. Banyak anak sedang berpindah ruangan hidup pada minggu yang sama."
     },
     {
      "choice": {
       "prompt": "Makan siang dan obrolan SMP berjalan. Apa yang Mikayla putuskan?",
       "options": [
        {
         "text": "Makan cukup dan bertanya hal praktis yang memang perlu ia tahu",
         "arah": "sehat",
         "effects": {
          "kenyang": 4,
          "ibu": 4,
          "fokus": 3,
          "stres": -2
         },
         "flag": "x12_tanya_praktis",
         "response": [
          {
           "who": "narasi",
           "text": "Pertanyaannya sederhana: berangkat jam berapa, bekal bagaimana, kalau tugas banyak harus bilang ke siapa. Jawaban Ibu juga sederhana, dan kesederhanaan itu menenangkan."
          },
          {
           "who": "Mikayla",
           "text": "Ternyata SMP itu dimulai dari sarapan juga."
          },
          {
           "who": "Chevyta",
           "text": "Semua hari besar dimulai dari sarapan. Ibu sudah lama bilang."
          }
         ]
        },
        {
         "text": "Memesan camilan manis saja dan melewatkan makan sungguhan",
         "arah": "abaikan",
         "effects": {
          "kenyang": -2,
          "mood": 3,
          "stamina": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Manisnya enak, tetapi di perjalanan pulang perutnya kembali meminta nasi. Mikayla menatap kantong belanja dan menghela napas."
          },
          {
           "who": "Mikayla",
           "text": "Pelajaran kantin lagi. Manis bukan kenyang."
          },
          {
           "who": "Chevyta",
           "text": "Di rumah masih ada makanan. Kamu tidak dihukum oleh pilihan jajan."
          }
         ]
        },
        {
         "text": "Cemas sampai makanan tidak terasa",
         "arah": "konflik",
         "effects": {
          "stres": 4,
          "kenyang": 1,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pesan Kak Lia dan gerbang SMP bergantian muncul di kepalanya sampai lauk di piring hanya menjadi latar. Ibu menyentuh tangannya pelan."
          },
          {
           "who": "Chevyta",
           "text": "Yang di depan kamu sekarang nasi. Yang lain belum datang."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Nasi dulu."
          },
          {
           "who": "narasi",
           "text": "Ia makan pelan-pelan, dan rasa makanan itu kembali satu suap demi satu suap."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Pulang dari warung, kantong belanja terasa ringan dan perut kenyang. Mikayla menatap tas barunya dan membayangkan pagi pertama SMP. Bayangan itu masih buram, tetapi kini ada pensil, buku, dan sarapan di dalamnya."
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Hari berikutnya, Ibu mengajak Mikayla melihat rute ke SMP-nya di Jakarta dari luar, bukan untuk masuk atau mengarang hari pertama, hanya agar jalanannya tidak lagi menjadi bayangan. Mereka berangkat pada jam yang tidak terlalu ramai, membawa air minum dan kesabaran khas Jakarta."
     },
     {
      "who": "Mikayla",
      "text": "Kita cuma lihat jalannya ya, Bu?"
     },
     {
      "who": "Chevyta",
      "text": "Cuma lihat. Supaya nanti pagi pertama, yang baru sekolahnya saja. Jalannya sudah kenal sedikit."
     },
     {
      "who": "narasi",
      "text": "Kendaraan bergerak, berhenti, bergerak lagi. Mikayla memperhatikan tikungan, halte, dan tanda-tanda kecil yang bisa ia ingat. Ia memperlakukan rute itu seperti koreografi: bukan dihafal sekaligus, melainkan dikenali bagian demi bagian."
     },
     {
      "minigame": "perjalanan",
      "title": "Mengenali Rute Sekolah Baru",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Ketika kawasan sekolahnya semakin dekat, Mikayla duduk lebih tegak. Ada rasa penasaran yang berbeda dari cemas: di sinilah pagi-paginya akan berjalan, di sini ia akan belajar nama guru, mencari kantin, dan menjadi anak baru sekali lagi."
     },
     {
      "who": "Mikayla",
      "text": "Besar ya rasanya, padahal kita cuma lewat."
     },
     {
      "who": "Chevyta",
      "text": "Tempat baru memang terasa besar sebelum punya kenangan. Nanti ada bangku yang kamu kenal, jalan pintas yang kamu tahu, teman yang melambai."
     },
     {
      "who": "narasi",
      "text": "Mereka tidak berhenti lama. Ibu menunjukkan titik turun yang aman dan arah pulang, lalu mereka melanjutkan perjalanan. Mikayla menoleh sekali. Sekolah itu belum menjadi miliknya, tetapi sudah tidak sepenuhnya asing."
     },
     {
      "who": "narasi",
      "text": "Di perjalanan pulang, ponselnya bergetar. Rani bertanya apakah Kak Lia sudah memberi tahu kenapa Mikayla harus datang lebih awal. Salsa menambahkan tebakan-tebakan yang semuanya soal peniti, kostum, dan kemungkinan Mikayla disuruh membawa camilan."
     },
     {
      "who": "Mikayla",
      "text": "Mereka lebih penasaran daripada aku."
     },
     {
      "who": "Chevyta",
      "text": "Itu gunanya teman. Cemasnya dibagi, camilannya juga."
     },
     {
      "choice": {
       "prompt": "Rute SMP sudah dilihat dan teman-teman bertanya soal pesan Kak Lia. Apa jawaban Mikayla?",
       "options": [
        {
         "text": "Jujur belum tahu dan mengajak mereka bertemu sore ini",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mood": 4,
          "stres": -2
         },
         "flag": "x12_janji_taman",
         "response": [
          {
           "who": "Mikayla",
           "text": "Belum tahu. Jangan karang-karang ya. Sore ini ketemu di taman saja, bawa camilan beneran."
          },
          {
           "who": "narasi",
           "text": "Rani membalas dengan janji datang, Salsa dengan daftar camilan yang terlalu serius. Penasaran yang dibagi ternyata berubah menjadi rencana yang enak."
          },
          {
           "who": "Chevyta",
           "text": "Nah, itu cara menunggu yang bagus."
          }
         ]
        },
        {
         "text": "Ikut menebak-nebak sampai kepalanya penuh lagi",
         "arah": "konflik",
         "effects": {
          "stres": 4,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tebakan itu beranak-pinak di grup pesan. Setiap kemungkinan terdengar mungkin selama lima detik, lalu diganti kemungkinan lain yang lebih dramatis."
          },
          {
           "who": "Mikayla",
           "text": "Stop. Kepalaku sudah kayak pasar."
          },
          {
           "who": "narasi",
           "text": "Ia meletakkan ponsel dan menatap jalan. Rute sekolah lebih berguna dihafal daripada tebakan yang tidak punya bukti."
          }
         ]
        },
        {
         "text": "Tidak membalas teman-temannya sama sekali",
         "arah": "abaikan",
         "effects": {
          "kelompok": -3,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pesan-pesan itu menumpuk. Mikayla tahu mereka hanya peduli dan penasaran, tetapi ia sedang ingin sunyi. Sunyi itu kemudian terasa seperti menjauh."
          },
          {
           "who": "Chevyta",
           "text": "Jawab pendek saja. Belum tahu juga jawaban."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu."
          },
          {
           "who": "narasi",
           "text": "Ia membalas singkat, dan grup itu tenang lebih cepat daripada dugaannya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sampai rumah, Mikayla menggambar rute sederhana di buku catatannya: rumah, titik naik, tikungan besar, sekolah. Gambarnya tidak bagus, tetapi ia yang menggambar. Tempat baru itu mulai masuk ke petanya sendiri."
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
      "text": "Sore sebelum bertemu teman-teman, Mikayla membereskan perlengkapan SMP di kamar. Buku-buku diberi nama, map disusun, pensil dan pulpen masuk tempat pensil, dan tas baru berdiri di dekat meja seperti murid yang datang terlalu awal."
     },
     {
      "who": "narasi",
      "text": "Menulis nama di buku baru terasa aneh. Nama yang sama, tetapi sekolahnya berbeda. Ia menulis pelan-pelan agar rapi, lalu menatapnya sebentar. Mikayla yang ini akan belajar pelajaran baru, tetapi tangannya masih tangan yang memegang selendang."
     },
     {
      "who": "Mikayla",
      "text": "Jangan sombong ya, buku baru. Buku sanggarku lebih dulu kenal aku."
     },
     {
      "who": "narasi",
      "text": "Ia meletakkan buku catatan sanggar di sebelah buku sekolah. Dua-duanya tidak berkelahi. Pemandangan itu membuatnya tersenyum karena selama ini ia takut harus memilih satu dunia dan meninggalkan dunia lain di pintu."
     },
     {
      "who": "narasi",
      "text": "Seragam dan perlengkapan lain dicek bersama Ibu tanpa upacara besar. Ada yang sudah lengkap, ada yang masih harus disiapkan nanti. Mikayla belajar lagi bahwa siap bukan berarti semua selesai hari ini; siap berarti tahu apa yang belum dan tidak panik karenanya."
     },
     {
      "who": "narasi",
      "text": "Daftar yang mereka bagi di dapur kini sebagian besar tercoret. Kertas kecil itu membuktikan cicilan memang bekerja, bahkan untuk masa depan yang sempat terasa terlalu besar.",
      "jika": "x12_daftar_smp"
     },
     {
      "who": "Chevyta",
      "text": "Tas sanggar kamu juga sekalian dicek. Besok latihan, kan?"
     },
     {
      "who": "Mikayla",
      "text": "Besok. Dan aku datang lebih awal."
     },
     {
      "who": "Chevyta",
      "text": "Iya. Lebih awal, bukan lebih cemas."
     },
     {
      "who": "narasi",
      "text": "Mikayla memasukkan botol minum, handuk kecil, dan selendang yang sudah kering ke tas sanggar. Dua tas kini berdampingan di kamar: satu untuk sekolah yang belum mulai, satu untuk sanggar yang menunggu jawaban."
     },
     {
      "choice": {
       "prompt": "Dua tas berdampingan dan besok semakin dekat. Apa yang Mikayla lakukan?",
       "options": [
        {
         "text": "Menyiapkan keduanya secukupnya lalu pergi bertemu teman",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mood": 3,
          "stres": -3
         },
         "flag": "x12_dua_tas",
         "response": [
          {
           "who": "narasi",
           "text": "Ia tidak mengisi tas sekolah seolah besok sudah masuk, dan tidak mengosongkan tas sanggar karena penasaran. Masing-masing siap pada waktunya."
          },
          {
           "who": "Mikayla",
           "text": "Satu-satu. Kayak hitungan."
          },
          {
           "who": "narasi",
           "text": "Ia keluar kamar dengan langkah ringan. Liburan masih punya sore untuk teman-teman."
          }
         ]
        },
        {
         "text": "Mengisi tas sekolah penuh-penuh sampai bahunya protes saat dicoba",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Semua buku masuk, semua map masuk, bahkan yang belum tentu dibutuhkan hari pertama. Tas itu berdiri miring seperti mau menyerah."
          },
          {
           "who": "Chevyta",
           "text": "Kamu mau sekolah atau pindah rumah?"
          },
          {
           "who": "Mikayla",
           "text": "Pindah rumah versi alat tulis."
          },
          {
           "who": "narasi",
           "text": "Mereka mengeluarkan separuh. Bahu Mikayla berterima kasih tanpa perlu pidato."
          }
         ]
        },
        {
         "text": "Menatap tas sanggar dan membatalkan janji dengan teman",
         "arah": "abaikan",
         "effects": {
          "kelompok": -4,
          "mood": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Penasaran memang bisa membuat sore yang enak terasa tidak penting. Tetapi pesan Rani dan Salsa sudah menunggu, dan Mikayla tahu duduk sendiri tidak akan mempercepat besok."
          },
          {
           "who": "Mikayla",
           "text": "Aku tetap datang. Cemas di rumah nggak lebih pintar."
          },
          {
           "who": "narasi",
           "text": "Ia mengambil camilan kecil dan berangkat. Keputusan itu sederhana dan benar."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sebelum keluar, ia menyentuh selendang di tas sanggar sekali. Besok ia akan tahu kenapa diminta datang lebih awal. Sore ini, ia masih boleh menjadi anak liburan yang bertemu teman-temannya di taman."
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
      "text": "Taman sore itu ramai oleh anak-anak liburan, penjual keliling, dan keluarga yang menggelar tikar. Rani dan Salsa sudah menunggu dengan camilan yang jumlahnya membuktikan Salsa menganggap pertemuan biasa pun perlu logistik."
     },
     {
      "who": "Salsa",
      "text": "Aku bawa kerupuk, roti, sama buah. Ini bukan berlebihan. Ini persiapan."
     },
     {
      "who": "Rani",
      "text": "Kamu dan Ibu Mikayla harus buka kelas logistik."
     },
     {
      "who": "Mikayla",
      "text": "Ibuku bagian peniti. Salsa bagian kerupuk."
     },
     {
      "who": "narasi",
      "text": "Mereka duduk dan bercerita ulang soal Ancol dengan versi yang kini sudah punya tambahan lucu: peniti yang kabur, angin yang ikut menari, dan penonton yang bertepuk tangan ketika mereka selesai. Cerita besar memang menjadi lebih hangat ketika diceritakan di tikar taman."
     },
     {
      "who": "narasi",
      "text": "Rani bercerita soal sekolah barunya nanti, Salsa soal tas dan camilan kantin yang belum ia kenal. Mereka semua sedang berpindah ke ruangan baru, tetapi sanggar tetap ruangan yang mereka bagi. Kesadaran itu membuat Mikayla lega."
     },
     {
      "who": "Rani",
      "text": "Besok kamu datang lebih awal ya. Kalau Kak Lia cuma mau ngomong soal peniti, aku kecewa."
     },
     {
      "who": "Mikayla",
      "text": "Kalau soal peniti, itu penitimu yang belum kembali."
     },
     {
      "who": "Salsa",
      "text": "Mungkin kamu disuruh bawa camilan buat semua orang. Aku dukung kemungkinan ini."
     },
     {
      "who": "narasi",
      "text": "Mereka tertawa, dan Mikayla membiarkan tebakan itu tetap menjadi candaan, bukan kecemasan. Ia tidak tahu jawabannya. Teman-temannya juga tidak. Sore ini ketidaktahuan itu bisa duduk di tikar tanpa merusak camilan."
     },
     {
      "who": "narasi",
      "text": "Seorang anak kecil di dekat mereka menirukan gerakan tari dari video ponsel orang tuanya, berputar tidak rapi dan tertawa. Mikayla menonton dengan senyum. Dulu ia juga mulai dari melihat. Dunia tari memang terus menemukan anak-anak baru."
     },
     {
      "choice": {
       "prompt": "Teman-teman penasaran soal besok. Bagaimana Mikayla menghabiskan sore di taman?",
       "options": [
        {
         "text": "Menikmati camilan dan obrolan, membiarkan besok menjawab besok",
         "arah": "sehat",
         "effects": {
          "kelompok": 5,
          "mood": 5,
          "kenyang": 3
         },
         "flag": "x12_sore_taman",
         "response": [
          {
           "who": "narasi",
           "text": "Ia makan buah dan roti, mendengarkan cerita teman-temannya, dan tidak membuka ponsel setiap lima menit. Sore itu utuh, tidak dicuri pertanyaan yang belum waktunya."
          },
          {
           "who": "Rani",
           "text": "Kamu tenang juga ya sekarang."
          },
          {
           "who": "Mikayla",
           "text": "Tenang yang sudah makan. Beda."
          }
         ]
        },
        {
         "text": "Meminta teman-teman menebak terus sampai semua cemas",
         "arah": "konflik",
         "effects": {
          "stres": 4,
          "kelompok": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tebakan yang awalnya lucu lama-lama membuat dadanya sesak. Rani melihat wajahnya dan menghentikan permainan itu."
          },
          {
           "who": "Rani",
           "text": "Sudah. Besok kita tahu. Sekarang kerupuk."
          },
          {
           "who": "Mikayla",
           "text": "Makasih, Ran. Kerupuk lebih jelas."
          },
          {
           "who": "narasi",
           "text": "Salsa menyodorkan bungkusnya seperti obat resmi persahabatan."
          }
         ]
        },
        {
         "text": "Pulang lebih dulu karena ingin latihan sendiri",
         "arah": "paksa",
         "effects": {
          "stamina": -3,
          "kelompok": -3,
          "mood": -2
         },
         "response": [
          {
           "who": "Salsa",
           "text": "Mik, besok kamu cuma diminta datang lebih awal. Bukan ujian mendadak."
          },
          {
           "who": "narasi",
           "text": "Mikayla berdiri sebentar, lalu duduk lagi. Badannya masih lelah dari Ancol dan teman-temannya benar. Latihan tambahan malam ini hanya akan membuat besok lebih berat."
          },
          {
           "who": "Mikayla",
           "text": "Iya. Aku di sini saja."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Ketika matahari turun, mereka membereskan tikar dan sampah camilan. Rani memeluk Mikayla sebentar, Salsa menitipkan kerupuk terakhir sebagai bekal keberanian. Mikayla pulang dengan hati yang jauh lebih ringan daripada pagi pertama sesudah Ancol."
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
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Malam itu makan malam berjalan pelan. Mikayla bercerita soal taman, camilan Salsa, dan anak kecil yang berputar tidak rapi. Ibu mendengarkan sambil menambahkan sayur ke piringnya dengan gerakan yang sudah sangat terlatih."
     },
     {
      "who": "Chevyta",
      "text": "Besok berangkat jam berapa?"
     },
     {
      "who": "Mikayla",
      "text": "Lebih awal dari biasanya. Aku sudah siapkan tas. Botol minum juga."
     },
     {
      "who": "Chevyta",
      "text": "Bagus. Sekarang tinggal badanmu yang disiapkan. Tidur yang benar."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengangguk, tetapi penasaran itu kembali ketika piring sudah kosong. Bukan cemas besar, hanya pertanyaan yang duduk di ujung tempat tidur dan menolak dianggap tidak ada. Kenapa ia? Kenapa lebih awal? Apakah ada yang harus diperbaiki dari Ancol?"
     },
     {
      "who": "narasi",
      "text": "Ia teringat Kak Lia di ruang ganti, memperhatikan tanpa menyela ketika ia menenangkan kelompok. Ia teringat peniti untuk Rani, napas pelan, dan caranya pulang ke musik. Kenangan-kenangan itu tidak memberi jawaban, tetapi membuat pertanyaan besok terasa tidak semenakutkan dulu."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau besok ternyata aku ditegur?"
     },
     {
      "who": "Chevyta",
      "text": "Kamu dengarkan, perbaiki, pulang makan. Teguran bukan akhir dunia."
     },
     {
      "who": "Mikayla",
      "text": "Kalau bukan teguran?"
     },
     {
      "who": "Chevyta",
      "text": "Kamu dengarkan juga. Jawabannya sama: dengarkan dulu."
     },
     {
      "who": "narasi",
      "text": "Mikayla tersenyum. Ibu memang pandai membuat masa depan yang besar menjadi satu langkah kecil. Besok ia tidak harus tahu semuanya sekarang. Besok ia hanya harus datang, bernapas, dan mendengarkan."
     },
     {
      "who": "narasi",
      "text": "Ia mengecek tas sanggar sekali lagi, bukan lima kali. Selendang ada, botol minum ada, handuk kecil ada. Tas sekolah berdiri di dekat meja, menunggu gilirannya sendiri. Dua dunia itu malam ini sama-sama tenang."
     },
     {
      "choice": {
       "prompt": "Malam sebelum datang lebih awal, apa yang Mikayla pilih?",
       "options": [
        {
         "text": "Tidur cukup dengan penasaran yang sehat",
         "arah": "sehat",
         "effects": {
          "tidur": 5,
          "mental": 4,
          "stres": -3
         },
         "flag": "x12_tidur_cukup",
         "response": [
          {
           "who": "narasi",
           "text": "Ia mematikan lampu dan membiarkan pertanyaan itu tidur di kursi, bukan di kepalanya. Badannya yang lelah dari Ancol dan liburan yang penuh akhirnya mendapat malam yang utuh."
          },
          {
           "who": "Mikayla",
           "text": "Besok aku dengarkan."
          },
          {
           "who": "narasi",
           "text": "Tidurnya datang pelan, membawa samar musik sanggar dan angin laut yang sudah jauh."
          }
         ]
        },
        {
         "text": "Cemas semalaman mengarang semua kemungkinan",
         "arah": "konflik",
         "effects": {
          "tidur": -4,
          "stres": 5,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di kepalanya, besok terjadi berkali-kali dengan akhir yang berbeda-beda. Tidak satu pun membuat ia lebih siap. Menjelang larut, ia bangun minum air dan menatap tasnya."
          },
          {
           "who": "Mikayla",
           "text": "Cukup. Besok yang asli saja."
          },
          {
           "who": "narasi",
           "text": "Ia kembali tidur, terlambat tetapi akhirnya berhenti berlatih cemas."
          }
         ]
        },
        {
         "text": "Berlatih di kamar sampai lelah agar besok terlihat sempurna",
         "arah": "paksa",
         "effects": {
          "fisik": -4,
          "tidur": -3,
          "stamina": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Gerakan dalam lelah tidak menjadi lebih bersih. Ibu mengetuk pintu dengan suara yang tidak bisa ditawar."
          },
          {
           "who": "Chevyta",
           "text": "Siap itu termasuk tidur, Mikayla."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Aku dengar. Badan juga dengar."
          },
          {
           "who": "narasi",
           "text": "Ia membereskan selendang dan naik ke tempat tidur. Sempurna memang sering datang menyamar sebagai musuh istirahat."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Rumah menjadi sunyi. Di kamar Mikayla, dua tas menunggu pagi yang berbeda. Yang satu menuju sekolah baru yang belum mulai. Yang lain menuju sanggar dan percakapan yang belum ia tahu. Malam ini, keduanya boleh menunggu tanpa harus dijawab sekaligus."
     }
    ]
   },
   {
    "bg": "jalan",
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
      "text": "Pagi latihan, Mikayla sarapan lebih dulu seperti yang dijanjikan kepada dirinya sendiri. Nasi dan telur masuk dengan tenang, botol minum diisi penuh, dan Ibu tidak perlu mengingatkan lebih dari sekali bahwa penasaran juga harus makan."
     },
     {
      "who": "Chevyta",
      "text": "Sudah semua?"
     },
     {
      "who": "Mikayla",
      "text": "Tas, selendang, air, keberanian secukupnya."
     },
     {
      "who": "Chevyta",
      "text": "Keberanian secukupnya itu yang paling bagus. Yang berlebihan suka bikin orang lupa napas."
     },
     {
      "who": "narasi",
      "text": "Jalan ke sanggar terasa dikenal, tetapi jamnya lebih awal daripada biasanya. Warung di tikungan baru membuka etalase, anak-anak liburan belum ramai, dan cahaya pagi membuat trotoar terlihat bersih. Mikayla berjalan tanpa terburu-buru, karena lebih awal bukan berarti berlari."
     },
     {
      "who": "narasi",
      "text": "Ia melewati tempat yang sama seperti ketika kembali sesudah vakum. Waktu itu badannya kaku dan hatinya senang. Kini badannya sudah menari di Ancol, dan hatinya membawa pertanyaan baru. Ternyata setiap kepulangan ke sanggar punya bentuknya sendiri."
     },
     {
      "who": "narasi",
      "text": "Sore di taman masih hangat di ingatannya: kerupuk Salsa, tawa Rani, dan janji untuk membiarkan besok menjawab besok. Besok itu kini hari ini, dan Mikayla merasa teman-temannya ikut berjalan bersamanya walau belum datang.",
      "jika": "x12_sore_taman"
     },
     {
      "who": "Mikayla",
      "text": "Dengarkan dulu. Napas dulu. Jangan karang duluan."
     },
     {
      "who": "narasi",
      "text": "Ponselnya bergetar sekali. Rani mengirim pesan singkat: semangat, nanti cerita. Salsa menambahkan gambar kerupuk tanpa penjelasan. Mikayla tertawa di tengah jalan, dan tawa itu menurunkan bahunya lebih baik daripada nasihat mana pun."
     },
     {
      "who": "narasi",
      "text": "Pintu sanggar mulai terlihat. Masih sepi, seperti yang ia duga. Di balik pintu itu Kak Lia menunggu dengan percakapan yang belum ia ketahui. Mikayla berhenti sebentar, merapikan tali tas, dan menarik napas panjang."
     },
     {
      "choice": {
       "prompt": "Pintu sanggar ada di depan dan jawaban belum diketahui. Bagaimana Mikayla melangkah?",
       "options": [
        {
         "text": "Masuk dengan kepala jernih dan siap mendengarkan",
         "arah": "sehat",
         "effects": {
          "mental": 5,
          "motivasi": 4,
          "stres": -2
         },
         "flag": "x12_siap_dengar",
         "response": [
          {
           "who": "narasi",
           "text": "Ia tidak membawa daftar tebakan, hanya tas, selendang, dan dirinya yang sudah makan dan tidur. Apa pun yang Kak Lia katakan, ia akan mendengarnya sebagai Mikayla yang utuh."
          },
          {
           "who": "Mikayla",
           "text": "Oke. Aku datang lebih awal."
          },
          {
           "who": "narasi",
           "text": "Tangannya menyentuh pintu. Pertanyaan itu akhirnya berhenti berlari dan berjalan bersamanya."
          }
         ]
        },
        {
         "text": "Berdiri lama di luar sampai keberaniannya terkumpul",
         "arah": "abaikan",
         "effects": {
          "stres": 3,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Satu menit menjadi dua. Mikayla menatap pintu seperti pintu itu akan memberi petunjuk kalau ditatap cukup lama. Pintu tetap pintu."
          },
          {
           "who": "Mikayla",
           "text": "Kalau aku tunggu terus, aku nggak jadi lebih awal."
          },
          {
           "who": "narasi",
           "text": "Ia tertawa kecil pada dirinya sendiri lalu melangkah. Berani kadang hanya soal tidak menunda langkah berikutnya."
          }
         ]
        },
        {
         "text": "Masuk sambil menyiapkan pembelaan untuk kesalahan yang belum tentu ada",
         "arah": "konflik",
         "effects": {
          "stres": 4,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di kepalanya ia sudah menjelaskan peniti, formasi, dan senyum di Ancol. Lalu ia ingat kata Ibu: dengarkan dulu. Pembelaan itu ia letakkan kembali di luar pintu."
          },
          {
           "who": "Mikayla",
           "text": "Belum tentu teguran. Jangan sidang duluan."
          },
          {
           "who": "narasi",
           "text": "Bahu yang sempat naik turun lagi. Ia membuka pintu dengan napas yang lebih jujur."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sanggar yang sepi menyambutnya dengan bunyi pintu yang dikenal. Beberapa hari sesudah angin Ancol, sesudah istirahat, daftar SMP, camilan taman, dan malam yang penuh penasaran, Mikayla akhirnya datang lebih awal. Jawabannya ada di dalam, dan ia siap mendengarnya."
     }
    ]
   }
  ]
 }
];
