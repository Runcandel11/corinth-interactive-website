// V4 A — z01..z04 (kelas 4 SD). Chevyta adalah ibu; Kak Lia pelatih fiktif.
window.STORY_V4_A = [
 {
  "id": "z01",
  "insertAfterKey": "y01",
  "fase": "Kelas 4 SD",
  "title": "Semester yang Punya Dua Jadwal",
  "subtitle": "Kelas 4 SD — sekolah mulai lagi, sanggar belum mulai",
  "scenes": [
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
      "text": "Alarm belum bunyi ketika Mikayla membuka mata. Di langit-langit kamar masih ada bayangan kipas yang berputar pelan, dan di meja belajar, jadwal latihan sanggar tergeletak di atas buku tulis baru yang sampulnya belum berkerut sedikit pun."
     },
     {
      "who": "narasi",
      "text": "Semester baru biasanya dimulai dengan bau penghapus dan pensil yang diraut terlalu runcing. Pagi ini ada tambahan satu benda: selembar kertas yang membuktikan bahwa tes Sirih Kuning kemarin bukan kejadian yang ia karang sebelum tidur."
     },
     {
      "who": "Mikayla",
      "text": "Bu! Kertasnya masih ada!"
     },
     {
      "who": "Chevyta",
      "text": "Kertas memang jarang kabur sendiri, Kayla. Kamu sudah bangun atau baru memeriksa kertas?"
     },
     {
      "who": "narasi",
      "text": "Chevyta muncul di pintu dengan rambut masih diikat seadanya. Ia melihat Mikayla duduk di tepi kasur, satu kaki sudah masuk sandal, kaki lain masih mencari pasangannya di bawah meja."
     },
     {
      "who": "Mikayla",
      "text": "Dua-duanya. Aku bangun terus memeriksa. Kalau semester baru, jadwal sekolahnya ganti, kan? Terus kalau jadwal sekolah tabrakan sama sanggar bagaimana?"
     },
     {
      "who": "Chevyta",
      "text": "Kita belum tahu jadwal sekolahnya. Jangan bertengkar dengan masalah yang belum datang, nanti tenagamu habis sebelum sarapan."
     },
     {
      "who": "Mikayla",
      "text": "Tapi kalau tabrakan beneran?"
     },
     {
      "who": "Chevyta",
      "text": "Ya kita lihat mana yang bisa diatur. Sekolah tetap sekolah, sanggar juga kita usahakan. Sekarang mandi dulu, Menteri Jadwal."
     },
     {
      "who": "narasi",
      "text": "Mikayla menahan tawa, tetapi sebelum ke kamar mandi ia menyentuh ujung kertas itu sekali lagi. Namanya ada di Kelompok 1. Belum latihan resmi, belum bisa apa-apa, tetapi sudah punya tempat untuk kembali."
     },
     {
      "who": "narasi",
      "text": "Di cermin, wajahnya masih wajah anak kelas empat yang mengantuk. Tidak ada tanda khusus bahwa kemarin ia berani menari di depan pelatih. Mungkin perubahan besar memang tidak selalu kelihatan dari luar."
     },
     {
      "who": "narasi",
      "text": "Seragamnya sudah digantung Ibu sejak semalam, rapi dan sedikit kaku. Mikayla memandang seragam itu lalu jadwal sanggar bergantian, seperti dua pintu yang sama-sama harus ia masuki minggu ini."
     },
     {
      "choice": {
       "prompt": "Sebelum mandi, Mikayla memutuskan nasib jadwal sanggar itu.",
       "options": [
        {
         "text": "Menempelnya di dinding, jauh dari gelas dan tumpahan",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fokus": 4,
          "motivasi": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia mencari selotip di laci, lalu menempel jadwal itu setinggi mata. Miring sedikit ke kiri, tetapi ia membiarkannya; yang penting tidak tertutup buku."
          },
          {
           "who": "Mikayla",
           "text": "Di sini aman. Aku bisa lihat tiap bangun."
          },
          {
           "who": "Chevyta",
           "text": "Bagus. Sekarang yang ditempel jangan cuma jadwalnya, badannya juga digerakkan ke kamar mandi."
          }
         ],
         "flag": "z01_jadwal_dinding"
        },
        {
         "text": "Membawanya ke sekolah supaya bisa ditunjukkan ke semua orang",
         "arah": "paksa",
         "effects": {
          "motivasi": 4,
          "stres": 3,
          "fokus": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla menyelipkan kertas itu ke map paling depan. Rasanya seperti membawa surat penting negara, lengkap dengan takut kertasnya terlipat di jalan."
          },
          {
           "who": "Mikayla",
           "text": "Aku cuma tunjukkan kalau ada yang tanya. Atau kalau tidak ada yang tanya tapi kelihatan penasaran."
          },
          {
           "who": "Chevyta",
           "text": "Jaga baik-baik, ya. Itu satu-satunya salinan yang kita punya."
          }
         ],
         "flag": "z01_jadwal_dibawa"
        },
        {
         "text": "Menaruhnya di laci paling bawah supaya tidak kepikiran",
         "arah": "abaikan",
         "effects": {
          "mental": -3,
          "motivasi": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Laci ditutup, tetapi kepala Mikayla tidak ikut tertutup. Ia tetap bisa membayangkan kertas itu di antara kaus kaki dan buku gambar lama."
          },
          {
           "who": "Mikayla",
           "text": "Biar aku fokus sekolah dulu."
          },
          {
           "who": "Chevyta",
           "text": "Fokus tidak harus sambil menyembunyikan yang kamu senangi, Kayla."
          }
         ]
        }
       ]
      }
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
      "text": "Di dapur ada nasi hangat, telur mata sapi yang pinggirnya renyah, dan tumis buncis dari semalam yang dipanaskan lagi. Chevyta menuang air ke botol Mikayla sampai penuh, lalu menutupnya rapat-rapat karena tutup botol itu punya sejarah bocor."
     },
     {
      "who": "Mikayla",
      "text": "Bu, semester baru itu gurunya sama tidak?"
     },
     {
      "who": "Chevyta",
      "text": "Katanya wali kelasnya masih sama. Jadwal pelajarannya yang mungkin berubah. Kamu dapat tempat duduk baru juga, kan?"
     },
     {
      "who": "Mikayla",
      "text": "Iya. Aku maunya dekat jendela, tapi jangan paling belakang. Kalau paling belakang, tulisan Bu Guru kecil. Kalau paling depan, aku tidak bisa menguap."
     },
     {
      "who": "Chevyta",
      "text": "Kriteria yang sangat ilmiah."
     },
     {
      "who": "narasi",
      "text": "Mikayla makan sambil sesekali melirik tasnya. Buku-buku semester baru membuat tas itu kelihatan penuh, padahal isinya belum seberapa. Di kantong samping, botol minum berdiri seperti penjaga."
     },
     {
      "who": "Mikayla",
      "text": "Nanti kalau teman-teman tanya liburan ngapain, aku boleh cerita sanggar?"
     },
     {
      "who": "Chevyta",
      "text": "Boleh. Itu kabar kamu, bukan rahasia. Cerita saja yang memang terjadi."
     },
     {
      "who": "Mikayla",
      "text": "Yang memang terjadi itu aku gemetar, telat setengah ketukan, terus diterima. Kurang keren."
     },
     {
      "who": "Chevyta",
      "text": "Justru itu ceritanya. Kalau kamu bilang langsung sempurna, itu bukan cerita, itu iklan."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengunyah buncisnya pelan-pelan. Ia membayangkan wajah teman-temannya. Ada yang mungkin langsung minta diajari, ada yang mungkin bilang tari itu membosankan, ada juga yang lebih tertarik pada bekal orang lain."
     },
     {
      "who": "narasi",
      "text": "Karena jadwalnya sudah aman di dinding, ia tidak perlu memeriksa tasnya berulang-ulang pagi ini. Tangannya tetap ingin, tetapi ia menahannya dengan memegang sendok.",
      "jika": "z01_jadwal_dinding"
     },
     {
      "who": "narasi",
      "text": "Map di dalam tas terasa seperti ikut sarapan. Setiap kali sendoknya berdenting, Mikayla teringat kertas di dalamnya dan berharap tidak ada air yang tumpah.",
      "jika": "z01_jadwal_dibawa"
     },
     {
      "who": "narasi",
      "text": "Di luar jendela dapur, pagi mulai ramai oleh motor dan anak-anak berseragam yang berangkat lebih dulu. Semester baru ternyata datang untuk semua orang, bukan cuma untuk anak yang baru diterima di sanggar."
     },
     {
      "choice": {
       "prompt": "Mikayla memikirkan cara bercerita di sekolah nanti.",
       "options": [
        {
         "text": "Cerita apa adanya, termasuk gemetarnya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku bilang saja aku tes, gemetar, terus masuk Kelompok 1. Kalau mereka ketawa soal gemetar, ya memang lucu sedikit."
          },
          {
           "who": "Chevyta",
           "text": "Nah. Kamu tidak perlu jadi penari hebat dulu baru boleh senang."
          },
          {
           "who": "narasi",
           "text": "Telur di piringnya tinggal separuh, dan untuk pertama kalinya pagi itu Mikayla makan tanpa sambil menyusun pidato."
          }
         ],
         "flag": "z01_cerita_jujur"
        },
        {
         "text": "Menyiapkan cerita yang terdengar jauh lebih hebat",
         "arah": "konflik",
         "effects": {
          "mental": -3,
          "motivasi": 3,
          "stres": 4
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku bilang Kak Lia sampai berhenti mencatat waktu lihat aku. Itu mungkin berhenti karena pulpennya macet, tapi tetap berhenti."
          },
          {
           "who": "Chevyta",
           "text": "Kayla."
          },
          {
           "who": "narasi",
           "text": "Satu kata dari Ibu cukup membuat bumbu cerita itu rontok separuh, walaupun Mikayla belum mengakuinya."
          }
         ],
         "flag": "z01_cerita_dibumbui"
        },
        {
         "text": "Tidak cerita sama sekali, biar tidak ada yang komentar",
         "arah": "abaikan",
         "effects": {
          "mental": -4,
          "mood": -3,
          "stres": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Atau aku diam saja. Kalau ditanya liburan, aku bilang di rumah."
          },
          {
           "who": "Chevyta",
           "text": "Boleh juga, asal diamnya karena kamu mau, bukan karena takut terus menyesal."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangkat bahu. Ia sendiri belum tahu bedanya pagi ini."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "sekolah-sd",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "teman-sd",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Gerbang sekolah ramai oleh anak-anak yang seragamnya masih terlalu rapi untuk ukuran hari biasa. Ada yang sepatunya baru dan berjalan seperti takut menginjak bumi, ada yang sudah berlarian sebelum bel, ada yang menangis karena bekalnya tertukar dengan kakaknya."
     },
     {
      "who": "narasi",
      "text": "Papan pengumuman di dekat pos satpam penuh kertas: jadwal piket, pengingat membawa buku perpustakaan, dan daftar kelas yang dikerumuni anak-anak seperti peta harta karun."
     },
     {
      "who": "Teman sebangku",
      "text": "Kayla! Sini! Kita masih sekelas. Aku sudah cek tiga kali."
     },
     {
      "who": "Mikayla",
      "text": "Kalau dicek tiga kali hasilnya berubah?"
     },
     {
      "who": "Teman sebangku",
      "text": "Tidak, tapi aku jadi lebih yakin. Tasmu kenapa penuh begitu? Kamu bawa perpustakaan?"
     },
     {
      "who": "Mikayla",
      "text": "Buku baru semua. Aku takut ada yang kurang, jadi kubawa yang kira-kira perlu."
     },
     {
      "who": "Teman sebangku",
      "text": "Itu namanya bawa semua. Liburanmu ngapain? Aku ke rumah nenek, terus hujan terus, terus aku hafal semua saluran TV di sana."
     },
     {
      "who": "narasi",
      "text": "Pertanyaan itu datang lebih cepat daripada perkiraan Mikayla. Di sekeliling mereka, anak-anak lain juga sedang menukar cerita liburan dengan suara yang makin lama makin keras, seolah liburan paling seru ditentukan oleh volume."
     },
     {
      "who": "narasi",
      "text": "Mikayla teringat teras sanggar, bunyi gamelan dari balik pintu, dan kakinya yang gemetar. Cerita itu tidak punya pantai atau jalan-jalan jauh, tetapi dadanya terasa penuh setiap kali mengingatnya."
     },
     {
      "who": "Teman sebangku",
      "text": "Kok diam? Kamu liburan jadi patung?"
     },
     {
      "who": "Mikayla",
      "text": "Bukan. Aku lagi milih mulai dari mana."
     },
     {
      "who": "narasi",
      "text": "Bel masuk belum bunyi, tetapi guru-guru sudah berdiri di depan kelas masing-masing. Mikayla menarik napas; cerita yang jujur ternyata tetap butuh keberanian kecil untuk dimulai."
     },
     {
      "choice": {
       "prompt": "Di depan papan pengumuman, Mikayla menjawab soal liburannya.",
       "options": [
        {
         "text": "Menceritakan tes sanggar dan Kelompok 1 dengan jujur",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "mood": 4,
          "motivasi": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku tes tari Betawi. Sirih Kuning. Gemetar banget, tapi diterima di Kelompok 1. Belum latihan resmi, sih."
          },
          {
           "who": "Teman sebangku",
           "text": "Wah! Nanti kamu tampil dong? Aku mau nonton, tapi jangan suruh aku ikut nari, kakiku suka beda pendapat."
          },
          {
           "who": "narasi",
           "text": "Tidak ada yang menertawakan gemetarnya. Mikayla merasa dadanya longgar, seperti ritsleting tas yang akhirnya dibuka."
          }
         ],
         "flag": "z01_teman_tahu"
        },
        {
         "text": "Membumbui ceritanya supaya terdengar luar biasa",
         "arah": "konflik",
         "effects": {
          "mental": -4,
          "stres": 4,
          "motivasi": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku tes tari, terus pelatihnya langsung tahu aku bisa. Kayaknya aku memang cepat nangkap."
          },
          {
           "who": "Teman sebangku",
           "text": "Hebat! Berarti nanti ajari aku ya, yang susah sekalian."
          },
          {
           "who": "narasi",
           "text": "Mikayla tersenyum kaku. Cerita yang dibumbui ternyata menagih bukti, dan buktinya belum ia punya."
          }
         ],
         "flag": "z01_teman_dibumbui"
        },
        {
         "text": "Mengalihkan obrolan ke jadwal piket",
         "arah": "abaikan",
         "effects": {
          "mental": -3,
          "mood": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Eh, lihat dulu piket kita hari apa. Jangan-jangan hari ini."
          },
          {
           "who": "Teman sebangku",
           "text": "Kamu ini, liburan ditanya malah piket. Ya sudah, sini aku lihat."
          },
          {
           "who": "narasi",
           "text": "Obrolan berpindah, tetapi kabar sanggar itu tetap mengganjal di tenggorokan Mikayla seperti permen yang belum ditelan."
          }
         ]
        }
       ]
      }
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
      "pos": "kanan",
      "expr": "netral"
     },
     {
      "id": "teman-sd",
      "pos": "tengah",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Kelas berbau kapur, kayu bangku, dan bekal yang sudah dibuka terlalu pagi oleh seseorang. Di papan tulis, guru menulis selamat datang di semester baru dengan huruf besar yang miring sedikit di ujungnya."
     },
     {
      "who": "Guru",
      "text": "Sebelum mulai, kita atur tempat duduk dan jadwal. Semester ini ada perubahan. Olahraga pindah hari, dan perpustakaan kelas kita hari Kamis."
     },
     {
      "who": "narasi",
      "text": "Anak-anak bersuara bersamaan. Ada yang senang, ada yang protes karena olahraga tidak lagi di hari favoritnya, ada yang langsung menghitung hari sampai Kamis dengan jari."
     },
     {
      "who": "Mikayla",
      "text": "Bu, jadwalnya ditulis di papan semua?"
     },
     {
      "who": "Guru",
      "text": "Semua. Salin yang rapi di buku penghubung, ya. Jangan cuma difoto pakai mata lalu lupa di rumah."
     },
     {
      "who": "narasi",
      "text": "Mikayla membuka buku penghubungnya. Kolom-kolom hari itu kosong dan bersih. Ia menulis pelan-pelan, lebih rapi dari biasanya, karena di kepalanya jadwal ini harus bisa disandingkan dengan jadwal sanggar tanpa bertengkar."
     },
     {
      "who": "Teman sebangku",
      "text": "Kamu nulisnya kayak lagi ujian. Santai saja, itu cuma Senin sampai Jumat."
     },
     {
      "who": "Mikayla",
      "text": "Aku lagi memastikan tidak ada yang tabrakan."
     },
     {
      "who": "Teman sebangku",
      "text": "Tabrakan sama apa? Kamu jadi menteri?"
     },
     {
      "who": "narasi",
      "text": "Guru kemudian membagikan kartu kata untuk pelajaran bahasa: kata-kata baru semester ini yang harus dipasangkan dengan artinya. Mikayla menemukan kata latihan, tekun, dan giliran dalam satu baris, dan merasa kartu-kartu itu seperti sedang menyindirnya dengan sopan."
     },
     {
      "minigame": "bahasa",
      "title": "Kartu Kata Semester Baru",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Sesudah permainan kata selesai, jadwal di papan tulis masih menunggu disalin. Hari latihan sanggar ternyata tidak bertabrakan dengan apa pun yang besar, hanya berdekatan dengan hari PR yang biasanya banyak."
     },
     {
      "who": "narasi",
      "text": "Tempat duduk barunya di tengah, tidak terlalu depan dan tidak terlalu belakang. Dari sana papan tulis terbaca jelas, dan jendela masih kelihatan kalau ia menoleh sedikit."
     },
     {
      "choice": {
       "prompt": "Melihat jadwal semester yang baru, Mikayla...",
       "options": [
        {
         "text": "Menandai hari latihan dan hari PR dengan warna berbeda",
         "arah": "sehat",
         "effects": {
          "fokus": 5,
          "mental": 3,
          "stres": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pensil biru untuk sekolah, pensil merah muda untuk sanggar. Dua warna itu berdampingan di halaman yang sama dan ternyata tidak saling mendorong."
          },
          {
           "who": "Mikayla",
           "text": "Nah. Kelihatan kan, tidak tabrakan. Cuma Rabu agak penuh."
          },
          {
           "who": "Teman sebangku",
           "text": "Rabu kamu memang kelihatan sibuk. Jangan lupa bernapas di Rabu."
          }
         ],
         "flag": "z01_tandai_jadwal"
        },
        {
         "text": "Menyalin secepatnya tanpa membaca",
         "arah": "abaikan",
         "effects": {
          "fokus": -4,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tulisannya selesai paling dulu, tetapi hari Kamis dan Jumat tertukar di dua baris. Mikayla baru sadar ketika temannya menunjuk sambil menahan tawa."
          },
          {
           "who": "Mikayla",
           "text": "Itu jadwal versi aku."
          },
          {
           "who": "Guru",
           "text": "Versi sekolah saja ya, Mikayla. Perbaiki pelan-pelan."
          }
         ]
        },
        {
         "text": "Memutuskan sanggar harus menang kalau ada yang bentrok",
         "arah": "paksa",
         "effects": {
          "motivasi": 4,
          "fokus": -3,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia melingkari hari latihan tiga kali sampai kertasnya hampir sobek. Sekolah di sekeliling lingkaran itu kelihatan seperti tamu."
          },
          {
           "who": "Mikayla",
           "text": "Pokoknya latihan tidak boleh kalah."
          },
          {
           "who": "Teman sebangku",
           "text": "PR juga tidak mau kalah biasanya. Dia datang terus."
          }
         ],
         "flag": "z01_sanggar_dulu"
        }
       ]
      }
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Pelajaran berikutnya berjalan seperti pelajaran pada umumnya, yang artinya waktu bergerak normal bagi semua orang kecuali Mikayla. Di kepalanya, hitungan satu dua tiga empat muncul setiap kali guru berhenti bicara."
     },
     {
      "who": "narasi",
      "text": "Ia mencoba memperhatikan contoh di papan tulis. Angka-angkanya berbaris rapi. Lalu, tanpa izin, angka empat berubah jadi ketukan terakhir sebelum tangan harus berputar."
     },
     {
      "who": "Guru",
      "text": "Mikayla, kamu bisa lanjutkan yang ini?"
     },
     {
      "who": "Mikayla",
      "text": "Eh... yang mana, Bu?"
     },
     {
      "who": "narasi",
      "text": "Beberapa teman menoleh. Bukan menoleh jahat, hanya menoleh anak-anak yang senang ada kejadian di tengah pelajaran. Pipinya panas."
     },
     {
      "who": "Guru",
      "text": "Yang barusan Ibu jelaskan. Kamu sedang di mana tadi?"
     },
     {
      "who": "Mikayla",
      "text": "Di kelas, Bu. Tapi kepala saya sempat ke sanggar."
     },
     {
      "who": "narasi",
      "text": "Jawaban itu keluar sebelum ia sempat membuat alasan yang lebih bagus. Kelas tertawa kecil, guru pun tersenyum, tetapi Mikayla tahu tersenyum bukan berarti bebas dari soal di papan tulis."
     },
     {
      "who": "Guru",
      "text": "Sanggarnya nanti sore atau kapan?"
     },
     {
      "who": "Mikayla",
      "text": "Belum latihan resmi, Bu. Saya baru diterima. Makanya kepikiran terus."
     },
     {
      "who": "Guru",
      "text": "Kalau begitu, sanggarnya titip dulu di laci meja. Kita selesaikan yang di papan, nanti kamu ambil lagi."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap laci mejanya. Anehnya, membayangkan bunyi gamelan disimpan rapi di sana, di antara penggaris dan buku gambar, membuat kepalanya sedikit lebih lega."
     },
     {
      "who": "narasi",
      "text": "Teman sebangkunya menggeser buku catatannya sedikit supaya Mikayla bisa melihat baris yang terlewat. Bantuan kecil itu tidak diumumkan ke siapa-siapa, dan Mikayla mencatatnya dalam hati sebagai utang kerupuk di kantin."
     },
     {
      "who": "Teman sebangku",
      "text": "Yang ini, Kayla. Jangan sampai sanggar lagi."
     },
     {
      "choice": {
       "prompt": "Soal di papan tulis masih menunggu jawaban Mikayla.",
       "options": [
        {
         "text": "Minta diulangi sekali, lalu mencoba menjawab",
         "arah": "sehat",
         "effects": {
          "fokus": 5,
          "mental": 4,
          "stres": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, boleh diulangi yang terakhir? Saya dengar awalnya, tengahnya hilang."
          },
          {
           "who": "Guru",
           "text": "Boleh. Dengarkan baik-baik, lalu kamu coba."
          },
          {
           "who": "narasi",
           "text": "Jawabannya tidak langsung benar, tetapi langkahnya ketemu. Guru mengangguk, dan itu terasa lebih enak daripada pura-pura tahu."
          }
         ],
         "flag": "z01_minta_ulangi"
        },
        {
         "text": "Menebak jawaban supaya cepat selesai",
         "arah": "abaikan",
         "effects": {
          "fokus": -4,
          "mental": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tebakannya meleset jauh. Teman sebangkunya berbisik memberi petunjuk, tetapi bisikannya kalah cepat dari gelengan guru."
          },
          {
           "who": "Guru",
           "text": "Menebak itu capek, Mikayla. Mendengarkan lebih hemat."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Maaf."
          }
         ]
        },
        {
         "text": "Berjanji dalam hati akan belajar dua kali lipat malam ini",
         "arah": "paksa",
         "effects": {
          "motivasi": 3,
          "stres": 5,
          "stamina": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia menulis janji itu di pinggir buku dengan huruf besar. Janji yang dibuat karena malu biasanya lebih besar daripada tenaga yang tersedia."
          },
          {
           "who": "Mikayla",
           "text": "Malam ini aku ulang semua. Semua."
          },
          {
           "who": "Teman sebangku",
           "text": "Semua itu banyak, Kayla. Baru hari pertama."
          }
         ],
         "flag": "z01_janji_berlebihan"
        }
       ]
      }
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
      "id": "teman-sd",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Istirahat, kantin penuh bau mi goreng, gorengan, dan es teh yang gelas plastiknya berembun. Mikayla membawa bekal dari rumah, tetapi tetap ikut antre membeli kerupuk karena antre bersama teman adalah bagian dari istirahat yang tidak tertulis di jadwal."
     },
     {
      "who": "Teman sebangku",
      "text": "Jadi gimana tari itu? Tangannya harus lentik terus?"
     },
     {
      "who": "Mikayla",
      "text": "Tidak terus. Ada hitungannya. Kalau lentik terus tanpa dengar musik, namanya mengusir lalat."
     },
     {
      "who": "Teman sebangku",
      "text": "Coba tunjukkan satu gerakan. Satu saja. Aku tidak akan nilai."
     },
     {
      "who": "narasi",
      "text": "Di sekeliling mereka ada meja, bangku, dan anak kelas enam yang berjalan membawa mangkuk panas. Kantin jelas bukan panggung, dan Mikayla ingat kata Ibu soal trotoar dan gerobak."
     },
     {
      "who": "Mikayla",
      "text": "Di sini sempit. Nanti mangkuk orang yang nari."
     },
     {
      "who": "Teman sebangku",
      "text": "Yang kecil saja. Tangan saja. Kamu kan sudah diterima."
     },
     {
      "who": "narasi",
      "text": "Karena tadi Mikayla bercerita apa adanya, permintaan itu tidak terasa seperti ujian. Temannya tahu ia baru mulai, dan justru karena itu ia berani penasaran.",
      "jika": "z01_teman_tahu"
     },
     {
      "who": "narasi",
      "text": "Karena cerita tadi terdengar terlalu hebat, permintaan kecil itu terasa besar. Mikayla menyesal tidak bilang sejak awal bahwa ia baru bisa sedikit.",
      "jika": "z01_teman_dibumbui"
     },
     {
      "who": "narasi",
      "text": "Mikayla meletakkan kerupuknya. Ia memikirkan bedanya menunjukkan gerakan karena senang dan menunjukkan gerakan karena takut dianggap bohong. Dua-duanya memakai tangan yang sama, tetapi rasanya beda."
     },
     {
      "who": "Teman sebangku",
      "text": "Kalau tidak mau juga tidak apa-apa. Aku cuma penasaran."
     },
     {
      "who": "Mikayla",
      "text": "Bukan tidak mau. Aku lagi mikir gerakan yang tidak nabrak siapa-siapa."
     },
     {
      "who": "narasi",
      "text": "Bekalnya hari ini nasi dan lauk buatan Ibu, masih hangat sedikit. Mikayla membuka kotaknya dulu, karena penari yang lapar, kata Ibu, keputusannya suka aneh-aneh."
     },
     {
      "choice": {
       "prompt": "Di tengah kantin yang ramai, Mikayla memilih...",
       "options": [
        {
         "text": "Menunjukkan gerakan tangan kecil di tempat yang aman",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "mood": 4,
          "motivasi": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia menggeser bangku, lalu memutar pergelangan tangan pelan mengikuti hitungan yang ia bisikkan. Kecil, rapi, dan tidak ada mangkuk yang jadi korban."
          },
          {
           "who": "Teman sebangku",
           "text": "Oh, begitu. Kelihatannya gampang, pas aku coba kok tanganku kayak kipas rusak."
          },
          {
           "who": "Mikayla",
           "text": "Makanya ada latihan. Aku juga baru bisa yang ini."
          }
         ],
         "flag": "z01_gerakan_kecil"
        },
        {
         "text": "Menari lebih besar supaya teman-teman lain ikut melihat",
         "arah": "paksa",
         "effects": {
          "fisik": -3,
          "mood": 2,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Baru dua hitungan, sikunya menyenggol gelas es teh di meja sebelah. Isinya bergoyang hebat, untung tidak tumpah, tetapi pemiliknya menatap Mikayla lama sekali."
          },
          {
           "who": "Mikayla",
           "text": "Maaf, maaf. Itu gerakan yang belum jadi."
          },
          {
           "who": "Teman sebangku",
           "text": "Kayla, panggungmu memang harus lebih besar dari kantin."
          }
         ]
        },
        {
         "text": "Menolak sambil bilang tari bukan untuk ditonton",
         "arah": "konflik",
         "effects": {
          "mental": -3,
          "mood": -3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Tidak ah. Nanti kamu ketawa."
          },
          {
           "who": "Teman sebangku",
           "text": "Aku tidak ketawa. Ya sudah kalau tidak mau."
          },
          {
           "who": "narasi",
           "text": "Mereka makan kerupuk dalam diam sebentar. Diamnya tidak lama, tetapi cukup untuk membuat Mikayla tahu ia baru saja menutup pintu yang sebenarnya ingin ia buka."
          }
         ]
        }
       ]
      }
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
      "text": "Siang itu kelas diajak ke perpustakaan untuk membuat kartu target semester. Setiap anak mendapat kartu tebal berwarna krem dan diminta menulis satu hal yang ingin bisa dilakukan lebih baik sebelum semester selesai."
     },
     {
      "who": "Guru",
      "text": "Targetnya yang bisa kalian kerjakan, ya. Bukan jadi astronot minggu depan."
     },
     {
      "who": "narasi",
      "text": "Anak-anak tertawa. Ada yang menulis ingin hafal perkalian, ada yang ingin berani membaca di depan kelas, ada yang menulis ingin tidak kehilangan penghapus, yang menurut Mikayla justru target paling sulit di ruangan itu."
     },
     {
      "who": "narasi",
      "text": "Kartu Mikayla masih kosong. Ia ingin menulis bisa menari Sirih Kuning tanpa salah sama sekali. Lalu ia ingat kakinya di teras sanggar, dan kata sama sekali terasa seperti beban yang ditaruh di atas kertas kecil."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau targetnya di luar sekolah boleh?"
     },
     {
      "who": "Guru",
      "text": "Boleh, asal tetap kamu yang mengerjakan. Sekolah tidak melarang kamu punya hidup, Mikayla."
     },
     {
      "who": "Mikayla",
      "text": "Kalau targetnya dua?"
     },
     {
      "who": "Guru",
      "text": "Satu dulu yang paling penting. Yang lain boleh di belakang kartu, kecil-kecil."
     },
     {
      "who": "narasi",
      "text": "Bau buku lama dan kipas angin yang berderit membuat ruangan itu tenang. Di rak dekat jendela ada buku tentang tarian daerah dengan sampul yang sudah pudar. Mikayla belum mengambilnya, tetapi ia mencatat tempatnya di kepala."
     },
     {
      "who": "narasi",
      "text": "Ia memutar pensilnya. Semester baru ternyata bukan cuma soal jadwal pelajaran. Ada juga soal memutuskan ia mau jadi anak yang seperti apa di dua tempat yang sama-sama ia sayangi."
     },
     {
      "who": "Teman sebangku",
      "text": "Kartumu masih kosong. Kamu mau jadi astronot ya?"
     },
     {
      "who": "Mikayla",
      "text": "Bukan. Aku lagi milih target yang tidak bikin aku nangis di tengah semester."
     },
     {
      "who": "narasi",
      "text": "Di meja sebelah, seorang teman menggambar bintang besar di kartunya. Mikayla menatap kartunya sendiri yang masih kosong dan memutuskan bintang boleh belakangan, isinya dulu."
     },
     {
      "choice": {
       "prompt": "Mikayla menulis target semesternya di kartu krem itu.",
       "options": [
        {
         "text": "Berani latihan teratur dan tetap mengerjakan PR",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fokus": 4,
          "motivasi": 4
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tulisannya tidak megah, tetapi setiap katanya bisa ia pegang. Di belakang kartu ia menambah kecil-kecil: tidak hilang penghapus."
          },
          {
           "who": "Guru",
           "text": "Itu target yang bagus. Kelihatan langkahnya."
          },
          {
           "who": "Mikayla",
           "text": "Langkahnya banyak, Bu. Tapi kelihatan."
          }
         ],
         "flag": "z01_target_wajar"
        },
        {
         "text": "Tidak pernah salah gerakan dan selalu paling bagus",
         "arah": "paksa",
         "effects": {
          "motivasi": 4,
          "stres": 5,
          "mental": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Huruf-hurufnya besar dan yakin. Begitu selesai, Mikayla membacanya lagi dan perutnya terasa seperti habis menandatangani perjanjian dengan dirinya sendiri."
          },
          {
           "who": "Guru",
           "text": "Paling bagus itu tergantung orang lain juga, Mikayla. Kamu yakin?"
          },
          {
           "who": "Mikayla",
           "text": "Yakin. Mungkin. Yakin sedikit."
          }
         ],
         "flag": "z01_target_sempurna"
        },
        {
         "text": "Menulis target asal supaya kartunya tidak kosong",
         "arah": "abaikan",
         "effects": {
          "motivasi": -3,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia menulis ingin rajin, dua kata yang aman dan tidak berarti banyak. Kartu itu masuk kotak bersama kartu lain, tetapi rasanya seperti ia tidak ikut menitipkan apa-apa."
          },
          {
           "who": "Teman sebangku",
           "text": "Rajin apa?"
          },
          {
           "who": "Mikayla",
           "text": "Rajin pokoknya."
          }
         ]
        }
       ]
      }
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
      "text": "Pulang sekolah, Chevyta sudah menunggu di dekat gerbang dengan payung terlipat. Langit memang mendung tipis, jenis mendung yang belum memutuskan mau hujan atau cuma menakut-nakuti."
     },
     {
      "who": "Chevyta",
      "text": "Bagaimana semester barunya? Jadwalnya tabrakan tidak?"
     },
     {
      "who": "Mikayla",
      "text": "Tidak tabrakan. Rabu agak penuh, tapi tidak tabrakan."
     },
     {
      "who": "Chevyta",
      "text": "Bagus. Terus kenapa wajahmu masih kayak ada PR di dahi?"
     },
     {
      "who": "Mikayla",
      "text": "Bu, kita boleh mampir sanggar sebentar? Bukan latihan. Cuma mau tanya bawa apa nanti latihan pertama. Aku takut salah bawa terus malu."
     },
     {
      "who": "Chevyta",
      "text": "Sanggarnya searah. Boleh, asal sebentar dan kita tidak mengganggu yang sedang latihan."
     },
     {
      "who": "narasi",
      "text": "Jalan menuju sanggar melewati warung fotokopi dan pohon besar yang akarnya mengangkat trotoar. Mikayla berjalan lebih cepat dari biasanya, lalu memperlambat sendiri sebelum Ibu menegur."
     },
     {
      "who": "Mikayla",
      "text": "Kalau Kak Lia lagi sibuk, kita pulang saja. Aku tidak mau jadi anak yang mengganggu."
     },
     {
      "who": "Chevyta",
      "text": "Bertanya dengan sopan itu bukan mengganggu. Mengganggu itu kalau kamu masuk ke tengah barisan sambil bawa tas sekolah."
     },
     {
      "who": "narasi",
      "text": "Di warung fotokopi, seorang anak SMP menunggu jilidan tugasnya sambil menghafal sesuatu dari kertas kecil. Mikayla merasa tidak sendirian jadi anak yang kepalanya penuh jadwal; kota ini penuh anak yang sedang mengatur hidupnya masing-masing."
     },
     {
      "who": "Mikayla",
      "text": "Bu, anak besar juga panik jadwal ya?"
     },
     {
      "who": "Chevyta",
      "text": "Orang besar juga, Kayla. Bedanya kami paniknya lebih diam."
     },
     {
      "who": "narasi",
      "text": "Dari jauh, bangunan sanggar sudah kelihatan. Pintunya terbuka, dan suara hitungan keluar sepotong-sepotong setiap kali angin bergerak. Jantung Mikayla ikut menghitung tanpa disuruh."
     },
     {
      "choice": {
       "prompt": "Di depan sanggar, Mikayla ragu-ragu di dekat pintu.",
       "options": [
        {
         "text": "Mengetuk dan menunggu sampai dipersilakan",
         "arah": "sehat",
         "effects": {
          "pelatih": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia mengetuk dua kali, lalu berdiri dengan tangan di samping badan seperti anak yang sedang diwawancarai pintu."
          },
          {
           "who": "Kak Lia",
           "text": "Masuk saja, Mikayla. Latihan kelompok ini baru istirahat."
          },
          {
           "who": "Mikayla",
           "text": "Kak Lia ingat nama saya?"
          }
         ],
         "flag": "z01_sopan_masuk"
        },
        {
         "text": "Mengintip dari jendela sampai ketahuan",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "stres": 3,
          "mood": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Hidungnya hampir menempel di kaca ketika Kak Lia menoleh dan melambaikan tangan. Mikayla melompat kecil seperti tertangkap basah oleh cermin."
          },
          {
           "who": "Kak Lia",
           "text": "Kalau mau lihat, dari dalam lebih jelas."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Kak. Saya tadi cuma memeriksa jendela."
          }
         ]
        },
        {
         "text": "Masuk langsung dan bertanya banyak hal sekaligus",
         "arah": "paksa",
         "effects": {
          "pelatih": -2,
          "motivasi": 3,
          "stres": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, nanti bawa apa, pakai baju apa, datang jam berapa, selendangnya dari sini atau bawa sendiri?"
          },
          {
           "who": "Kak Lia",
           "text": "Satu-satu, Mikayla. Napas dulu, baru daftar pertanyaan."
          },
          {
           "who": "narasi",
           "text": "Chevyta menahan senyum di belakangnya. Ia sudah kenal kecepatan bicara itu."
          }
         ]
        }
       ]
      }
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
      "text": "Di dalam, lantai sanggar masih menyimpan jejak kaki anak-anak yang baru istirahat. Cermin besar di dinding memantulkan Mikayla dengan seragam sekolahnya, kelihatan seperti tamu di tempat yang kemarin menerimanya."
     },
     {
      "who": "Kak Lia",
      "text": "Latihan pertama Kelompok 1 nanti bawa baju yang nyaman buat gerak, air minum, dan badan yang sudah makan. Selendang latihan ada di sini dulu."
     },
     {
      "who": "Mikayla",
      "text": "Tidak perlu bawa apa-apa yang khusus?"
     },
     {
      "who": "Kak Lia",
      "text": "Yang khusus itu datang tepat waktu dan mau mengulang. Sisanya bisa menyusul."
     },
     {
      "who": "narasi",
      "text": "Kak Lia menunjukkan rak kecil di pojok: selendang-selendang latihan terlipat, botol minum yang tertinggal, dan buku catatan dengan sampul batik. Semuanya biasa saja, dan justru karena biasa, Mikayla merasa bisa ikut di dalamnya."
     },
     {
      "who": "Chevyta",
      "text": "Kalau hari latihan dia ada PR banyak, bagaimana, Kak?"
     },
     {
      "who": "Kak Lia",
      "text": "Kabari saja kalau memang berhalangan. Tapi biasanya anak-anak belajar mengatur. Yang penting jangan datang dengan perut kosong lalu pusing."
     },
     {
      "who": "Mikayla",
      "text": "Aku sudah lihat jadwal sekolahku, Kak. Tidak tabrakan."
     },
     {
      "who": "Kak Lia",
      "text": "Bagus. Jadwal itu buat membantumu, bukan buat menakutimu. Kalau satu hari berantakan, besoknya diatur lagi."
     },
     {
      "who": "narasi",
      "text": "Kak Lia lalu mengajak Mikayla menyusun contoh minggunya di papan kecil dekat pintu: sekolah, PR, latihan, istirahat, dan satu kotak kosong yang sengaja tidak diisi apa-apa."
     },
     {
      "minigame": "jadwal",
      "title": "Menyusun Minggu Pertama",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Kotak kosong itu yang paling lama ditatap Mikayla. Selama ini ia kira anak rajin adalah anak yang semua kotaknya penuh."
     },
     {
      "who": "narasi",
      "text": "Sebelum pulang, Kak Lia menuliskan nama Mikayla sekali lagi di daftar Kelompok 1 di papan kecil, karena tulisan kemarin terlalu kecil. Melihat namanya ditulis ulang dengan jelas membuat Mikayla berdiri sedikit lebih tegak."
     },
     {
      "who": "Kak Lia",
      "text": "Nah. Sekarang namamu terbaca. Tinggal orangnya yang datang."
     },
     {
      "choice": {
       "prompt": "Melihat kotak kosong di jadwal minggunya, Mikayla...",
       "options": [
        {
         "text": "Membiarkannya kosong untuk istirahat dan keluarga",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 3,
          "stres": -4
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Yang ini buat tidak ngapa-ngapain?"
          },
          {
           "who": "Kak Lia",
           "text": "Buat hidup. Main, tidur siang, ngobrol sama Ibu. Itu juga kegiatan."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk pelan. Kotak kosong itu tiba-tiba kelihatan seperti bagian paling penting dari papan."
          }
         ],
         "flag": "z01_kotak_kosong"
        },
        {
         "text": "Mengisinya dengan latihan tambahan",
         "arah": "paksa",
         "effects": {
          "motivasi": 4,
          "stamina": -4,
          "stres": 4
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Kalau kosong sayang, Kak. Bisa buat latihan lagi di rumah."
          },
          {
           "who": "Kak Lia",
           "text": "Badanmu bukan mesin fotokopi, Mikayla. Latihan yang baik butuh badan yang segar."
          },
          {
           "who": "narasi",
           "text": "Ia menghapus tulisan itu setengah hati, menyisakan bayangan pensil di kotaknya."
          }
         ],
         "flag": "z01_tambah_latihan"
        },
        {
         "text": "Menganggap jadwal itu tidak akan pernah ia ikuti",
         "arah": "abaikan",
         "effects": {
          "fokus": -3,
          "motivasi": -3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Nanti juga berantakan."
          },
          {
           "who": "Chevyta",
           "text": "Berantakan sekali bukan berarti dibuang semua. Rambutmu juga berantakan tiap pagi, tetap Ibu sisir."
          },
          {
           "who": "narasi",
           "text": "Kak Lia tertawa kecil, dan Mikayla ikut tertawa walaupun kalah."
          }
         ]
        }
       ]
      }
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
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Malamnya, jadwal sekolah dan jadwal sanggar akhirnya berdampingan. Yang satu disalin dari papan tulis, yang lain kertas dari sanggar yang kemarin terasa seperti surat penting negara."
     },
     {
      "who": "narasi",
      "text": "Di meja ada PR yang sudah dibuka, segelas air, dan potongan buah yang ditaruh Ibu tanpa ceramah. Di luar, hujan yang sejak siang ragu-ragu akhirnya turun juga, pelan dan sopan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, hari ini aku tidak latihan, tapi capeknya kayak latihan."
     },
     {
      "who": "Chevyta",
      "text": "Hari pertama semester memang begitu. Kepalamu kerja banyak."
     },
     {
      "who": "Mikayla",
      "text": "Aku tadi di kelas sempat hilang. Kepala aku ke sanggar, badan aku ditinggal."
     },
     {
      "who": "Chevyta",
      "text": "Terus?"
     },
     {
      "who": "Mikayla",
      "text": "Bu Guru bilang sanggarnya titip di laci dulu. Lucu, tapi berhasil."
     },
     {
      "who": "narasi",
      "text": "Chevyta duduk di sampingnya, tidak mengambil alih PR itu, hanya menemani sampai soal terakhir selesai. Sesekali ia menunjuk baris yang terlewat, dan Mikayla memperbaikinya tanpa drama."
     },
     {
      "who": "narasi",
      "text": "Karena target semesternya wajar, kartu krem tadi tidak terasa seperti utang. Rasanya seperti janji kecil yang bisa ia tepati satu hari dalam satu waktu.",
      "jika": "z01_target_wajar"
     },
     {
      "who": "narasi",
      "text": "Target sempurna di kartu tadi sempat muncul lagi di kepalanya malam ini. Mikayla mendorongnya pelan-pelan ke belakang; besok saja dipikirkan, malam ini ia sudah cukup.",
      "jika": "z01_target_sempurna"
     },
     {
      "who": "Chevyta",
      "text": "Besok sekolah lagi. Latihan resmimu masih beberapa hari lagi. Kamu sanggup menunggu?"
     },
     {
      "who": "Mikayla",
      "text": "Sanggup. Tapi menunggu itu ternyata juga kegiatan. Capek."
     },
     {
      "who": "narasi",
      "text": "Ia menatap dua jadwal di dinding sekali lagi sebelum masuk kamar. Sekolah di kiri, sanggar di kanan, dan di tengahnya ada ruang kecil yang tidak diisi apa-apa, seperti kotak kosong di papan Kak Lia."
     },
     {
      "choice": {
       "prompt": "Sebelum tidur, Mikayla menutup hari pertama semesternya dengan...",
       "options": [
        {
         "text": "Menyiapkan tas besok dan tidur tepat waktu",
         "arah": "sehat",
         "effects": {
          "tidur": 5,
          "fokus": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Buku sesuai jadwal, botol minum dicuci, seragam digantung. Pekerjaan kecil itu membuat besok pagi terasa sudah setengah selesai."
          },
          {
           "who": "Mikayla",
           "text": "Bu, kalau tiap malam begini, pagi aku tidak panik dong."
          },
          {
           "who": "Chevyta",
           "text": "Itu memang rahasia orang-orang yang kelihatan tenang, Kayla."
          }
         ],
         "flag": "z01_tidur_teratur"
        },
        {
         "text": "Mengulang gerakan Sirih Kuning sampai mengantuk berat",
         "arah": "paksa",
         "effects": {
          "stamina": -5,
          "tidur": -4,
          "motivasi": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di depan cermin kamar, ia mengulang hitungan yang sama berkali-kali. Gerakannya makin kabur, bukan makin jelas, sampai Ibu mengetuk pintu."
          },
          {
           "who": "Chevyta",
           "text": "Penari juga tidur, Kayla. Cerminnya tidak akan kabur."
          },
          {
           "who": "Mikayla",
           "text": "Satu kali lagi... ya sudah, besok."
          }
         ]
        },
        {
         "text": "Menunda persiapan sampai besok pagi",
         "arah": "abaikan",
         "effects": {
          "stres": 4,
          "fokus": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia naik ke kasur dengan tas masih berisi buku hari ini. Besok pagi akan ramai, dan ia tahu itu, tetapi selimutnya terlalu meyakinkan."
          },
          {
           "who": "Mikayla",
           "text": "Besok saja. Besok aku jadi anak cepat."
          },
          {
           "who": "Chevyta",
           "text": "Besok Ibu ingatkan kata-katamu ini."
          }
         ]
        }
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "z02",
  "insertAfterKey": "y02",
  "fase": "Kelas 4 SD",
  "title": "Gang yang Tahu Nama Kami",
  "subtitle": "Kelas 4 SD — warung kecil sesudah latihan Kelompok 1",
  "scenes": [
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Latihan Kelompok 1 selesai dengan cara yang sekarang sudah Mikayla hafal: hitungan terakhir, napas panjang bersama-sama, lalu bunyi ritsleting tas dan botol minum yang dibuka hampir bersamaan."
     },
     {
      "who": "narasi",
      "text": "Beberapa minggu di sanggar mengubah hal-hal kecil. Ia sudah tahu rak selendang yang mana, sudah tidak salah masuk ruangan, dan sudah punya dua orang yang selalu mencarinya begitu latihan bubar."
     },
     {
      "who": "Rani",
      "text": "Kayla. Penting. Perutku bunyi dari gerakan kedua terakhir. Kalau aku pulang langsung, aku bisa pingsan dengan anggun di halte."
     },
     {
      "who": "Salsa",
      "text": "Kamu tidak pingsan. Kamu tadi masih sempat salah arah terus ketawa."
     },
     {
      "who": "Rani",
      "text": "Itu tenaga terakhir. Sekarang habis. Kita mampir warung di gang belakang, yuk. Yang jualannya ada es mambo sama keripik singkong itu."
     },
     {
      "who": "Mikayla",
      "text": "Gang belakang? Aku belum pernah lewat situ. Biasanya aku sama Ibu lewat jalan besar."
     },
     {
      "who": "narasi",
      "text": "Chevyta baru saja tiba di teras, masih memegang payung terlipat. Rani langsung memasang wajah anak sopan yang sangat meyakinkan, wajah yang hanya keluar kalau ada orang tua."
     },
     {
      "who": "Rani",
      "text": "Tante, boleh Kayla mampir warung sebentar? Dekat kok, di gang belakang sanggar. Salsa juga ikut."
     },
     {
      "who": "Chevyta",
      "text": "Boleh, asal Tante ikut jalan di belakang. Tante juga mau beli gula. Kalian jangan lari di gang, banyak motor keluar masuk."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap tasnya. Di dalam ada uang saku sisa sekolah, tidak banyak, tetapi cukup untuk jajan kecil kalau ia tidak kalap. Perutnya, yang sejak tadi diam, tiba-tiba ikut setuju dengan Rani."
     },
     {
      "who": "Salsa",
      "text": "Kamu ikut kan, Kayla? Kalau tidak, Rani bakal cerita warung itu seminggu penuh."
     },
     {
      "who": "narasi",
      "text": "Di rak dekat pintu, selendang-selendang latihan sudah terlipat lagi. Mikayla melipat punyanya dua kali karena lipatan pertama miring, kebiasaan baru yang membuat Rani selalu bilang ia anak sanggar paling rapi sedunia."
     },
     {
      "who": "Rani",
      "text": "Sudah, Kayla, selendangnya tidak akan kabur. Warungnya yang bisa kehabisan keripik."
     },
     {
      "choice": {
       "prompt": "Ajakan ke warung gang belakang menunggu jawaban Mikayla.",
       "options": [
        {
         "text": "Ikut, tapi bilang uang sakunya terbatas",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mood": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ikut. Tapi uangku tinggal sedikit, jadi aku jajan satu saja. Jangan racuni aku, Rani."
          },
          {
           "who": "Rani",
           "text": "Satu jajan yang dipilih dengan bijak. Aku bantu pilih, aku ahlinya."
          },
          {
           "who": "Salsa",
           "text": "Itu yang aku takutkan."
          }
         ],
         "flag": "z02_ikut_jujur"
        },
        {
         "text": "Ikut dan berjanji mentraktir semua supaya terlihat seru",
         "arah": "paksa",
         "effects": {
          "kelompok": 3,
          "stres": 4,
          "mood": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ikut! Nanti aku traktir. Sedikit. Mungkin."
          },
          {
           "who": "Rani",
           "text": "Wah, Kayla sultan gang belakang!"
          },
          {
           "who": "narasi",
           "text": "Mikayla langsung menyesali mulutnya yang lebih cepat dari isi dompet kecilnya."
          }
         ],
         "flag": "z02_janji_traktir"
        },
        {
         "text": "Menolak karena gangnya belum pernah ia lewati",
         "arah": "abaikan",
         "effects": {
          "kelompok": -3,
          "mood": -3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku pulang saja deh. Aku tidak tahu gangnya."
          },
          {
           "who": "Rani",
           "text": "Yah. Padahal ada Ibu kamu juga."
          },
          {
           "who": "narasi",
           "text": "Chevyta menatap Mikayla, tidak memaksa, tetapi Mikayla sendiri yang akhirnya menggeser kakinya mengikuti mereka. Takut ketinggalan ternyata lebih besar dari takut gang."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "gang",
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
      "text": "Gang belakang sanggar ternyata tidak gelap dan tidak menakutkan. Sempit, iya, tetapi hidup: jemuran warna-warni di atas kepala, pot cabai di depan rumah, dan bau masakan sore yang keluar dari jendela yang berbeda-beda."
     },
     {
      "who": "narasi",
      "text": "Seorang ibu menyapu depan rumahnya sambil mengobrol dengan tetangga seberang gang. Jarak mereka tidak sampai dua meter, tetapi suara mereka seperti sedang rapat besar."
     },
     {
      "who": "Rani",
      "text": "Permisi, Bu!"
     },
     {
      "who": "Warga gang",
      "text": "Eh, anak sanggar. Sudah selesai latihan? Yang tengah itu baru ya?"
     },
     {
      "who": "Mikayla",
      "text": "Saya Mikayla, Bu. Baru beberapa minggu."
     },
     {
      "who": "Warga gang",
      "text": "Pantas belum hafal gang sini. Hati-hati, di ujung ada kucing suka tidur di tengah jalan. Jangan diinjak, dia yang punya gang."
     },
     {
      "who": "narasi",
      "text": "Benar saja, beberapa rumah kemudian ada kucing oranye tidur melintang seperti polisi tidur berbulu. Rani dan Salsa melewatinya dengan langkah lebar yang sudah terlatih."
     },
     {
      "who": "Salsa",
      "text": "Namanya Oyen. Semua kucing oranye namanya Oyen, tapi yang ini paling berkuasa."
     },
     {
      "who": "narasi",
      "text": "Mikayla melihat tembok di sisi gang penuh bekas kapur: garis permainan, nama-nama yang sudah pudar, dan satu gambar bunga besar yang digambar anak kecil dengan cat sisa. Gang ini punya sejarah, dan sejarahnya ditulis setinggi lutut."
     },
     {
      "who": "narasi",
      "text": "Di belakang mereka, Chevyta berjalan santai sambil sesekali menyapa warga. Mikayla senang Ibu ada, dan juga senang Ibu tidak berjalan terlalu dekat."
     },
     {
      "who": "Mikayla",
      "text": "Kalian tiap habis latihan lewat sini?"
     },
     {
      "who": "Rani",
      "text": "Sering. Gang ini jalan pintas paling enak. Plus warungnya di ujung. Itu bukan kebetulan, itu takdir."
     },
     {
      "who": "narasi",
      "text": "Seorang bapak lewat membawa galon di bahu, dan mereka bertiga menempel ke tembok seperti poster. Gang sempit mengajarkan sopan santun dengan cara yang sangat praktis: siapa yang membawa beban paling berat, dia yang didahulukan."
     },
     {
      "who": "Mikayla",
      "text": "Di gang ini semua orang saling kenal ya?"
     },
     {
      "who": "Salsa",
      "text": "Hampir. Yang belum kenal biasanya ditanya anak siapa."
     },
     {
      "choice": {
       "prompt": "Kucing oranye itu masih tidur melintang di depan Mikayla.",
       "options": [
        {
         "text": "Melewatinya pelan-pelan tanpa mengganggu",
         "arah": "sehat",
         "effects": {
          "mood": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla melangkah lebar seperti Rani dan Salsa, tasnya dipegang supaya tidak bergoyang. Oyen membuka satu mata, menilai, lalu tidur lagi."
          },
          {
           "who": "Salsa",
           "text": "Lolos. Kamu resmi diterima gang ini."
          },
          {
           "who": "Mikayla",
           "text": "Tesnya lebih deg-degan dari sanggar."
          }
         ],
         "flag": "z02_oyen_aman"
        },
        {
         "text": "Berhenti dan mengelusnya lama sampai ditinggal",
         "arah": "abaikan",
         "effects": {
          "mood": 3,
          "kelompok": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Oyen menerima elusan itu seperti upeti. Ketika Mikayla menoleh, Rani dan Salsa sudah di ujung gang melambai-lambai."
          },
          {
           "who": "Rani",
           "text": "Kayla! Warungnya tutup kalau kamu jadi babu kucing dulu!"
          },
          {
           "who": "Mikayla",
           "text": "Iya, iya! Oyen, aku pamit."
          }
         ]
        },
        {
         "text": "Melompatinya dengan gaya gerakan tari",
         "arah": "paksa",
         "effects": {
          "fisik": -3,
          "mood": 3,
          "stamina": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Lompatannya berhasil, pendaratannya kurang. Sandalnya berdecit di semen dan Oyen bangun dengan wajah sangat tersinggung."
          },
          {
           "who": "Salsa",
           "text": "Kamu baru saja membuat musuh paling berkuasa di gang ini."
          },
          {
           "who": "Mikayla",
           "text": "Maaf, Yen. Itu koreografi, bukan serangan."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "gang",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "rani",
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
      "text": "Di tikungan gang, sekelompok anak sedang main bola plastik dengan gawang dari dua sandal. Aturannya kelihatan rumit dan berubah setiap ada yang protes, tetapi semua orang tampaknya paham."
     },
     {
      "who": "narasi",
      "text": "Bola itu menggelinding ke kaki Mikayla. Semua anak berhenti dan menatapnya, menunggu apakah anak sanggar ini akan mengembalikan bola atau merusak pertandingan."
     },
     {
      "who": "Rani",
      "text": "Kayla, tendang balik. Pelan saja, itu bola, bukan musuh."
     },
     {
      "who": "Mikayla",
      "text": "Kalau tendanganku meleset ke jemuran orang bagaimana?"
     },
     {
      "who": "Salsa",
      "text": "Kamu penari. Kakimu terlatih. Masa bola saja takut."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap bola plastik yang sudah penyok sebelah itu. Di sanggar, kakinya belajar mengikuti hitungan. Di gang, kakinya diminta mengambil keputusan sendiri tanpa musik."
     },
     {
      "who": "narasi",
      "text": "Seorang anak kecil yang jadi kiper sudah berjongkok siap, sarung tangannya adalah dua kantong plastik. Keseriusannya membuat Mikayla ingin tertawa dan sekaligus tidak berani mengecewakan."
     },
     {
      "who": "Chevyta",
      "text": "Pelan-pelan saja, Kayla. Yang penting bolanya kembali, bukan masuk gawang."
     },
     {
      "who": "narasi",
      "text": "Dari jendela rumah terdekat, seorang kakek menonton sambil minum teh. Pertandingan gang ini ternyata punya penonton tetap, dan sore ini Mikayla tidak sengaja jadi pemain tamu."
     },
     {
      "who": "Mikayla",
      "text": "Aku hitung dulu ya. Satu, dua..."
     },
     {
      "who": "Rani",
      "text": "Bola tidak pakai hitungan, Kayla!"
     },
     {
      "who": "narasi",
      "text": "Kakek di jendela mengangkat gelas tehnya sedikit, seperti memberi semangat tanpa mau ikut campur. Mikayla merasa pertandingan kecil ini punya aturan tidak tertulis yang semua orang hormati."
     },
     {
      "who": "Rani",
      "text": "Jangan lama-lama, Kayla. Kipernya sudah pegal jongkok."
     },
     {
      "choice": {
       "prompt": "Bola plastik itu menunggu di kaki Mikayla.",
       "options": [
        {
         "text": "Menggelindingkannya kembali dengan hati-hati",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "mood": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Bola itu menggelinding lurus ke kiper berkantong plastik, yang menangkapnya seperti menyelamatkan final. Anak-anak bersorak seperlunya."
          },
          {
           "who": "Anak gang",
           "text": "Makasih, Kak Sanggar!"
          },
          {
           "who": "Mikayla",
           "text": "Kak Sanggar. Aku punya nama gang sekarang."
          }
         ],
         "flag": "z02_bola_kembali"
        },
        {
         "text": "Menendangnya sekuat tenaga supaya terlihat keren",
         "arah": "paksa",
         "effects": {
          "fisik": -3,
          "mood": 2,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Bola itu terbang, menyentuh jemuran, lalu jatuh ke pot cabai. Tidak ada yang rusak kecuali harga diri Mikayla dan ketenangan cabai."
          },
          {
           "who": "Salsa",
           "text": "Keren. Cabainya sekarang ikut latihan."
          },
          {
           "who": "Mikayla",
           "text": "Maaf! Aku ambilkan, aku ambilkan."
          }
         ]
        },
        {
         "text": "Membiarkannya dan berjalan terus",
         "arah": "abaikan",
         "effects": {
          "kelompok": -3,
          "mood": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rani akhirnya yang menendang bola itu kembali sambil menggeleng. Pertandingan lanjut, tetapi Mikayla merasa baru saja melewatkan ujian kecil yang tidak diumumkan."
          },
          {
           "who": "Rani",
           "text": "Kamu ini, bola saja kamu cuekin."
          },
          {
           "who": "Mikayla",
           "text": "Aku panik. Bolanya menatap aku."
          }
         ]
        }
       ]
      }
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
      "id": "penjual-jajan",
      "pos": "kanan",
      "expr": "senang"
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Warung di ujung gang kecil, tetapi isinya seperti tidak percaya pada kata sedikit. Toples kerupuk berderet, rentengan camilan bergelantungan, dan kulkas es mambo berdengung di pojok dengan stiker yang sudah mengelupas."
     },
     {
      "who": "Penjual jajan",
      "text": "Nah, anak sanggar datang. Rani, Salsa, dan ini siapa? Yang baru ya?"
     },
     {
      "who": "Mikayla",
      "text": "Mikayla, Bu. Saya baru beberapa minggu di Kelompok 1."
     },
     {
      "who": "Penjual jajan",
      "text": "Pantas. Yang lain sudah hafal harga di sini lebih hafal dari gerakan tarinya. Mau apa, Nak?"
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap pilihan yang terlalu banyak. Ada keripik singkong, kacang, roti kecil, es mambo rasa jeruk dan cokelat, dan permen yang bungkusnya berkilau seperti sengaja menggoda anak yang uangnya terbatas."
     },
     {
      "who": "Rani",
      "text": "Keripik singkongnya enak. Es mambonya juga. Roti cokelatnya juga. Aku tidak membantu ya?"
     },
     {
      "who": "Salsa",
      "text": "Tidak sama sekali."
     },
     {
      "who": "narasi",
      "text": "Chevyta membeli gula dan beberapa keperluan dapur, lalu duduk di bangku ujung, membiarkan anak-anak mengurus urusan penting mereka sendiri. Mikayla menghitung uang sakunya di telapak tangan."
     },
     {
      "who": "narasi",
      "text": "Karena tadi ia sudah bilang uangnya terbatas, menghitung di depan teman-teman tidak terasa malu. Rani malah ikut menghitung seperti bendahara.",
      "jika": "z02_ikut_jujur"
     },
     {
      "who": "narasi",
      "text": "Janji mentraktir tadi menggantung di udara warung. Mikayla menghitung uangnya dua kali, berharap koinnya beranak.",
      "jika": "z02_janji_traktir"
     },
     {
      "who": "Penjual jajan",
      "text": "Pilih yang bikin kenyang dulu, Nak. Habis latihan jangan cuma permen. Nanti di jalan lemas."
     },
     {
      "minigame": "jajan",
      "title": "Memilih Jajan di Warung Gang",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Di dinding warung ada kalender lama, daftar harga yang ditulis tangan, dan foto anak-anak sanggar bertahun-tahun lalu yang warnanya sudah pudar. Mikayla menatap foto itu lama; anak-anak di dalamnya sekarang mungkin sudah besar, tetapi warung ini masih mengingat mereka."
     },
     {
      "who": "Penjual jajan",
      "text": "Itu anak sanggar juga dulu. Sekarang yang satu sudah kerja, masih suka mampir kalau lewat."
     },
     {
      "choice": {
       "prompt": "Uang saku Mikayla cukup untuk pilihan yang bijak, bukan semua pilihan.",
       "options": [
        {
         "text": "Membeli roti dan air, lalu berbagi keripik bertiga",
         "arah": "sehat",
         "effects": {
          "kenyang": 5,
          "kelompok": 4,
          "mood": 4
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku roti sama air. Keripiknya kita patungan saja, biar semua dapat."
          },
          {
           "who": "Rani",
           "text": "Bijak sekali. Aku setuju, patungan itu budaya kita."
          },
          {
           "who": "narasi",
           "text": "Tiga kantong kecil uang saku bergabung, dan keripik singkong itu resmi jadi milik bersama."
          }
         ],
         "flag": "z02_berbagi_jajan"
        },
        {
         "text": "Memborong permen berkilau sampai uangnya habis",
         "arah": "abaikan",
         "effects": {
          "kenyang": -2,
          "mood": 3,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Permennya memang cantik, tetapi perut Mikayla tidak ikut senang. Salsa menatap bungkusan berkilau itu seperti menatap keputusan yang akan disesali."
          },
          {
           "who": "Salsa",
           "text": "Kamu habis latihan makan kilau."
          },
          {
           "who": "Mikayla",
           "text": "Kilaunya enak. Sebentar saja enaknya."
          }
         ]
        },
        {
         "text": "Tidak jajan sama sekali supaya uangnya utuh",
         "arah": "paksa",
         "effects": {
          "kenyang": -4,
          "stamina": -3,
          "mental": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku lihat saja. Uangku biar utuh."
          },
          {
           "who": "Penjual jajan",
           "text": "Habis latihan itu badan perlu isi, Nak. Yang kecil saja tidak apa-apa."
          },
          {
           "who": "narasi",
           "text": "Perut Mikayla berbunyi tepat waktu, membantah keputusan hematnya di depan umum."
          }
         ]
        }
       ]
      }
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
      "id": "salsa",
      "pos": "tengah",
      "expr": "sedih"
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
      "text": "Mereka duduk di bangku panjang depan warung, kaki bergelantungan karena bangkunya sedikit terlalu tinggi. Sore mulai turun, dan lampu warung menyala walaupun langit belum gelap."
     },
     {
      "who": "narasi",
      "text": "Salsa yang biasanya paling tenang ternyata dari tadi mengunyah pelan sekali. Keripik di tangannya sudah lama tidak berkurang."
     },
     {
      "who": "Mikayla",
      "text": "Sa, kamu kenapa? Keripiknya tidak enak?"
     },
     {
      "who": "Salsa",
      "text": "Enak. Aku cuma kepikiran tadi. Aku salah arah dua kali di gerakan yang sama. Kak Lia sampai berhentiin musik."
     },
     {
      "who": "Rani",
      "text": "Dia berhentiin buat semua, bukan buat kamu saja."
     },
     {
      "who": "Salsa",
      "text": "Tetap saja aku yang salah. Yang lain sudah bisa, aku masih muter ke kiri terus."
     },
     {
      "who": "narasi",
      "text": "Mikayla kenal perasaan itu. Di minggu-minggu pertama, ia sering pulang sambil mengulang kesalahan yang sama di kepala, seolah kesalahan itu akan berubah kalau dipikirkan cukup keras."
     },
     {
      "who": "Mikayla",
      "text": "Aku juga pernah. Masih sering malah. Tanganku suka telat setengah ketukan."
     },
     {
      "who": "Salsa",
      "text": "Tapi kamu cepat bisa. Aku lihat."
     },
     {
      "who": "Mikayla",
      "text": "Aku cepat bisa yang kelihatan. Yang tidak kelihatan, aku latihan hitungan di kamar sampai Ibu hafal."
     },
     {
      "who": "narasi",
      "text": "Rani berhenti mengunyah. Obrolan warung yang tadi soal jajan berubah jadi obrolan yang lebih pelan, dan tidak ada yang berusaha membuatnya ramai lagi dengan paksa."
     },
     {
      "who": "narasi",
      "text": "Di ujung bangku, Chevyta pura-pura sibuk dengan belanjaannya. Mikayla tahu Ibu mendengar, dan ia senang Ibu membiarkan mereka menyelesaikan ini sendiri."
     },
     {
      "who": "narasi",
      "text": "Angin sore menggerakkan rentengan camilan di pintu warung sampai berbunyi kresek-kresek. Tidak ada yang buru-buru mengisi diam itu, dan Mikayla belajar bahwa menemani teman kadang memang cuma duduk di bangku yang sama."
     },
     {
      "who": "Salsa",
      "text": "Makasih sudah tidak bilang aku lebay."
     },
     {
      "who": "Mikayla",
      "text": "Kamu tidak lebay. Kamu cuma capek salah di tempat yang sama."
     },
     {
      "choice": {
       "prompt": "Salsa masih menatap keripiknya yang tidak berkurang.",
       "options": [
        {
         "text": "Mengajaknya mengulang gerakan itu pelan-pelan besok",
         "arah": "sehat",
         "effects": {
          "kelompok": 5,
          "mental": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Besok sebelum latihan kita ulang bareng yang muter itu. Pelan-pelan, tanpa musik dulu. Aku juga perlu."
          },
          {
           "who": "Salsa",
           "text": "Kamu tidak perlu, kamu sudah bisa."
          },
          {
           "who": "Mikayla",
           "text": "Aku perlu teman muter. Biar kalau salah, salahnya bareng."
          }
         ],
         "flag": "z02_bantu_salsa"
        },
        {
         "text": "Bilang salah itu biasa lalu ganti topik",
         "arah": "abaikan",
         "effects": {
          "kelompok": -2,
          "mood": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Biasa itu. Eh, es mambo cokelat enak tidak?"
          },
          {
           "who": "Salsa",
           "text": "Enak."
          },
          {
           "who": "narasi",
           "text": "Topiknya ganti, tetapi wajah Salsa tidak. Mikayla merasa baru saja menutup buku yang belum selesai dibaca temannya."
          }
         ]
        },
        {
         "text": "Menceritakan kesalahannya sendiri yang lebih parah",
         "arah": "konflik",
         "effects": {
          "kelompok": -3,
          "mental": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku lebih parah, aku pernah nabrak barisan sendiri."
          },
          {
           "who": "Salsa",
           "text": "Ini bukan lomba salah, Kayla."
          },
          {
           "who": "narasi",
           "text": "Mikayla terdiam. Ia maksudnya menghibur, tetapi yang keluar malah pertandingan."
          }
         ]
        }
       ]
      }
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Rani, yang tidak tahan melihat suasana terlalu serius lebih dari lima menit, meletakkan bungkus keripiknya dan mengangkat kedua tangan."
     },
     {
      "who": "Rani",
      "text": "Sudah. Kita main sahut irama. Aku tepuk, kalian jawab. Yang salah tidak dihukum, cuma diketawain sedikit."
     },
     {
      "who": "Salsa",
      "text": "Itu hukuman juga."
     },
     {
      "who": "Rani",
      "text": "Sedikit. Beda."
     },
     {
      "who": "narasi",
      "text": "Tepukan Rani mulai sederhana: dua pelan, satu cepat. Salsa menjawab tanpa melihat, tangannya hafal lebih dulu daripada kepalanya. Mikayla menyusul, lalu giliran berikutnya jadi lebih rumit."
     },
     {
      "who": "narasi",
      "text": "Anak kecil dari pertandingan bola tadi berhenti di dekat warung untuk menonton. Penjual jajan ikut mengetuk meja dengan sendok, pura-pura tidak ikut main."
     },
     {
      "who": "Mikayla",
      "text": "Rani, ini irama atau kode rahasia?"
     },
     {
      "who": "Rani",
      "text": "Dua-duanya. Anak sanggar harus bisa dengar ketukan di mana saja. Di warung juga."
     },
     {
      "who": "narasi",
      "text": "Anehnya, di bangku warung ini hitungan terasa lebih mudah daripada di depan cermin sanggar. Tidak ada yang menilai bentuk tangan, hanya telinga yang bekerja dan teman yang menunggu giliran."
     },
     {
      "who": "Salsa",
      "text": "Yang tadi aku bisa. Coba yang lebih susah."
     },
     {
      "who": "narasi",
      "text": "Salsa mengatakannya pelan, tetapi Mikayla dan Rani sama-sama mendengar. Keripik yang tadi tidak berkurang sekarang sudah habis separuh."
     },
     {
      "minigame": "sahut-irama",
      "title": "Sahut Irama di Bangku Warung",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Penjual jajan akhirnya ikut menepuk meja dua kali di pola terakhir, lalu pura-pura sibuk lagi dengan toples kerupuk. Rani menunjuknya seperti menangkap peserta gelap, dan semua orang tertawa."
     },
     {
      "who": "Penjual jajan",
      "text": "Ibu cuma merapikan meja. Mejanya yang bunyi sendiri."
     },
     {
      "choice": {
       "prompt": "Permainan tepuk itu makin cepat dan Mikayla mulai ketinggalan.",
       "options": [
        {
         "text": "Minta diulangi lebih pelan, lalu mengejar",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "kelompok": 4,
          "fokus": 4
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ulangi yang itu, pelan dulu. Telingaku ketinggalan di tengah."
          },
          {
           "who": "Rani",
           "text": "Siap. Versi pelan buat Kak Sanggar."
          },
          {
           "who": "narasi",
           "text": "Di ulangan kedua Mikayla dapat semuanya, dan anak kecil penonton ikut bertepuk di akhir seperti wasit."
          }
         ],
         "flag": "z02_irama_pelan"
        },
        {
         "text": "Menepuk asal supaya kelihatan bisa",
         "arah": "abaikan",
         "effects": {
          "kelompok": -2,
          "fokus": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tepukannya ramai tetapi tidak nyambung. Salsa menatapnya dengan wajah datar yang lebih pedas dari keripik."
          },
          {
           "who": "Salsa",
           "text": "Itu bukan irama, itu hujan."
          },
          {
           "who": "Mikayla",
           "text": "Hujan juga punya irama. Mungkin."
          }
         ]
        },
        {
         "text": "Mengambil alih permainan dengan pola paling sulit",
         "arah": "paksa",
         "effects": {
          "kelompok": -3,
          "motivasi": 3,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Polanya terlalu rumit bahkan untuk dirinya sendiri. Di tengah jalan Mikayla lupa lanjutannya dan tangannya berhenti di udara."
          },
          {
           "who": "Rani",
           "text": "Nah kan. Senjata makan tuan."
          },
          {
           "who": "Mikayla",
           "text": "Itu pola rahasia. Memang tidak selesai."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "gang",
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
     },
     {
      "id": "rani",
      "pos": "tengah",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Gerimis turun tanpa pengumuman, jenis hujan Jakarta yang mulai dari bunyi di atap seng dulu baru terasa di kulit. Warung yang tadi santai langsung ramai oleh orang yang berteduh."
     },
     {
      "who": "Penjual jajan",
      "text": "Masuk sini dulu, Nak. Jangan hujan-hujanan habis latihan, nanti masuk angin, yang repot ibumu."
     },
     {
      "who": "narasi",
      "text": "Mereka berdesakan sopan di bawah teras warung bersama dua ibu, seorang bapak dengan motornya, dan Oyen yang entah bagaimana sudah sampai di sana lebih dulu dan memilih tempat paling kering."
     },
     {
      "who": "Mikayla",
      "text": "Oyen cepat juga ya kalau hujan."
     },
     {
      "who": "Salsa",
      "text": "Dia penguasa gang. Dia tahu semua jalan pintas."
     },
     {
      "who": "narasi",
      "text": "Chevyta membuka payungnya, tetapi payung itu hanya cukup untuk dua orang kalau dua orangnya akur. Rani dan Salsa rumahnya berlawanan arah di ujung gang, dan gerimisnya belum menunjukkan niat berhenti."
     },
     {
      "who": "Chevyta",
      "text": "Kita tunggu sebentar. Kalau tidak reda, Tante antar satu-satu sampai ujung gang."
     },
     {
      "who": "Rani",
      "text": "Tidak usah, Tante. Aku lari saja, dekat kok."
     },
     {
      "who": "Chevyta",
      "text": "Lari di semen basah habis latihan itu cara cepat ketemu lantai, Rani."
     },
     {
      "who": "narasi",
      "text": "Bau hujan di gang bercampur bau gorengan dari warung sebelah. Mikayla menatap air yang mengalir di selokan kecil, membawa daun dan bungkus permen seperti sungai versi gang."
     },
     {
      "who": "narasi",
      "text": "Karena tadi mereka berbagi keripik, menunggu hujan bertiga terasa seperti lanjutan jajan, bukan gangguan. Tidak ada yang merasa ditinggal.",
      "jika": "z02_berbagi_jajan"
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau hujannya lama, PR aku bagaimana?"
     },
     {
      "who": "Chevyta",
      "text": "PR-nya tidak akan basah. Dia di rumah, aman, menunggumu dengan sabar."
     },
     {
      "who": "narasi",
      "text": "Bapak yang berteduh dengan motornya bercerita gang ini kalau hujan besar airnya bisa semata kaki, tetapi warga sudah hafal mana yang harus diangkat lebih dulu. Mikayla mendengarkan sambil memeluk tasnya; gang kecil ternyata punya ingatan panjang soal hujan."
     },
     {
      "who": "Mikayla",
      "text": "Berarti Oyen juga sudah hafal ya, Bu?"
     },
     {
      "who": "Chevyta",
      "text": "Oyen yang paling hafal. Lihat saja tempatnya paling kering."
     },
     {
      "choice": {
       "prompt": "Gerimis belum reda dan sore makin turun.",
       "options": [
        {
         "text": "Menunggu sambil mengobrol, lalu pulang bergantian dengan payung",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "kelompok": 4,
          "stres": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Lima belas menit kemudian gerimisnya menyerah. Mereka berjalan pelan menghindari genangan, dan Ibu memastikan tidak ada yang pulang dengan kaus kaki basah."
          },
          {
           "who": "Rani",
           "text": "Tante hebat. Gang ini sekarang punya manajer hujan."
          },
          {
           "who": "Chevyta",
           "text": "Manajer hujan juga mau pulang, Rani."
          }
         ],
         "flag": "z02_tunggu_hujan"
        },
        {
         "text": "Menerobos gerimis supaya cepat sampai",
         "arah": "paksa",
         "effects": {
          "fisik": -4,
          "stamina": -3,
          "mood": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Gerimis yang kelihatan kecil ternyata rajin. Sampai ujung gang, rambut Mikayla lepek dan tasnya lembap di bagian atas."
          },
          {
           "who": "Chevyta",
           "text": "Nah. Cepat sampai, tapi basah. Besok kalau bersin jangan bilang tidak diperingatkan."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Gerimisnya menipu."
          }
         ]
        },
        {
         "text": "Mengeluh terus sampai semua ikut kesal",
         "arah": "konflik",
         "effects": {
          "mood": -4,
          "kelompok": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Hujannya lama banget. Aku capek, lapar lagi, PR belum."
          },
          {
           "who": "Salsa",
           "text": "Kamu mengeluh saja capek, apalagi kami yang dengar."
          },
          {
           "who": "narasi",
           "text": "Mikayla diam. Gerimisnya tidak berubah, tetapi ia belajar keluhan tidak membuat atap lebih lebar."
          }
         ]
        }
       ]
      }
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
      "text": "Di ujung gang, jalan besar menyambut mereka dengan suara motor dan lampu yang mulai menyala. Gang di belakang mereka kelihatan kecil lagi, padahal sore ini isinya banyak sekali."
     },
     {
      "who": "Rani",
      "text": "Besok latihan lagi. Kalian jangan lupa, kita ulang gerakan muter itu sebelum mulai."
     },
     {
      "who": "Salsa",
      "text": "Kamu yang jangan telat. Kemarin kamu datang pas hitungan pertama."
     },
     {
      "who": "Rani",
      "text": "Itu namanya datang tepat waktu versi dramatis."
     },
     {
      "who": "narasi",
      "text": "Karena tadi Mikayla mengajak Salsa mengulang gerakan bersama, janji besok itu bukan janji kosong. Salsa sendiri yang mengingatkannya, dan itu membuat Mikayla senang dengan cara yang tenang.",
      "jika": "z02_bantu_salsa"
     },
     {
      "who": "Mikayla",
      "text": "Aku datang lebih awal besok. Kita pakai pojok dekat rak selendang, yang tidak ramai."
     },
     {
      "who": "Salsa",
      "text": "Setuju. Pojok itu markas kita."
     },
     {
      "who": "narasi",
      "text": "Mereka berpisah di pertigaan dengan lambaian yang berlebihan untuk jarak yang sebenarnya masih bisa diteriaki. Rani berjalan mundur beberapa langkah sambil tetap melambai sampai hampir menabrak tiang."
     },
     {
      "who": "Chevyta",
      "text": "Teman-temanmu ramai ya."
     },
     {
      "who": "Mikayla",
      "text": "Rani ramai, Salsa diam, aku di tengah. Kayak formasi."
     },
     {
      "who": "Chevyta",
      "text": "Formasi yang bagus itu yang saling jaga. Tadi Ibu lihat kalian begitu."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap gang itu sekali lagi sebelum berbelok. Lampu warung masih kelihatan kecil di ujungnya, seperti tanda bahwa tempat itu akan ada lagi besok."
     },
     {
      "who": "narasi",
      "text": "Lampu jalan menyala satu-satu, dan bayangan mereka memanjang di aspal yang masih basah. Mikayla berjalan di samping Ibu dengan langkah yang tidak lagi terburu-buru, walaupun perutnya sudah membayangkan makan malam."
     },
     {
      "who": "Mikayla",
      "text": "Bu, gang tadi kecil, tapi isinya banyak ya."
     },
     {
      "who": "Chevyta",
      "text": "Tempat kecil memang sering begitu, Kayla. Yang penting orang-orangnya."
     },
     {
      "choice": {
       "prompt": "Di pertigaan itu, Mikayla memutuskan soal gang dan warung tadi.",
       "options": [
        {
         "text": "Menjadikannya kebiasaan kecil sesudah latihan, seperlunya",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mood": 4,
          "ibu": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, kadang-kadang mampir warung itu boleh kan? Tidak tiap hari. Kadang-kadang."
          },
          {
           "who": "Chevyta",
           "text": "Boleh. Kadang-kadang itu kata yang bagus. Uang saku dan PR tetap diatur."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk puas. Kebiasaan kecil yang diizinkan rasanya lebih enak daripada jajan sembunyi-sembunyi."
          }
         ],
         "flag": "z02_kebiasaan_warung"
        },
        {
         "text": "Berjanji akan mampir setiap hari tanpa kecuali",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "motivasi": 2,
          "kenyang": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Tiap habis latihan kita mampir ya, Bu. Tiap hari."
          },
          {
           "who": "Chevyta",
           "text": "Uang sakumu yang akan protes duluan, Kayla."
          },
          {
           "who": "narasi",
           "text": "Mikayla menghitung dalam hati dan janji itu langsung menyusut sendiri."
          }
         ]
        },
        {
         "text": "Menganggapnya kejadian sekali saja",
         "arah": "abaikan",
         "effects": {
          "mood": -2,
          "kelompok": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ya sudah, tadi seru. Besok pulang biasa saja."
          },
          {
           "who": "Chevyta",
           "text": "Kalau teman-temanmu ngajak lagi, kamu boleh berubah pikiran."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangkat bahu, padahal ia sudah hafal jalan ke warung itu."
          }
         ]
        }
       ]
      }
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
      "text": "Di rumah, bau masakan Ibu menyambut sebelum pintunya terbuka penuh. Mikayla menaruh tas, mencuci tangan dan kaki, lalu duduk di meja makan dengan cerita yang sudah tidak sabar keluar."
     },
     {
      "who": "Mikayla",
      "text": "Bu, tadi ada kucing penguasa gang, terus bola, terus Salsa sedih sedikit, terus tepuk irama, terus hujan. Itu semua cuma satu gang."
     },
     {
      "who": "Chevyta",
      "text": "Gang yang sibuk. Terus PR-mu kapan masuk cerita?"
     },
     {
      "who": "Mikayla",
      "text": "Sesudah makan. PR itu bab terakhir."
     },
     {
      "who": "narasi",
      "text": "Chevyta menyendokkan nasi dan lauk ke piring Mikayla. Jajan warung tadi tidak membuat makan malam batal; badan yang habis latihan memang perlu makan sungguhan, dan Ibu tidak pernah menjadikan itu bahan ceramah panjang."
     },
     {
      "who": "Chevyta",
      "text": "Salsa bagaimana sekarang?"
     },
     {
      "who": "Mikayla",
      "text": "Lebih baik. Besok kita ulang gerakannya bareng. Aku bilang aku juga sering salah. Itu beneran, bukan pura-pura."
     },
     {
      "who": "Chevyta",
      "text": "Itu yang membuat teman percaya. Bukan yang paling bisa, tapi yang jujur."
     },
     {
      "who": "narasi",
      "text": "Mikayla makan sambil memikirkan bangku warung yang kakinya bergelantungan. Di sanggar ia belajar gerakan, tetapi di gang tadi ia belajar hal lain: teman yang sedih tidak selalu butuh dihibur ramai-ramai, kadang cukup ditemani sampai keripiknya habis."
     },
     {
      "who": "narasi",
      "text": "Nama Kak Sanggar dari anak-anak bola tadi masih terngiang. Ia tersenyum sendiri ke piringnya.",
      "jika": "z02_bola_kembali"
     },
     {
      "who": "Mikayla",
      "text": "Bu, menurut Ibu aku sudah kayak anak sanggar beneran belum?"
     },
     {
      "who": "Chevyta",
      "text": "Kamu sudah punya gang, warung, dan teman yang mencarimu sesudah latihan. Itu tanda-tandanya."
     },
     {
      "who": "narasi",
      "text": "Sesudah makan, Mikayla membantu membawa piring ke dapur. Ia masih sempat menunjukkan cara Oyen tidur melintang dengan memakai bantal sofa, dan Ibu harus mengakui peragaannya cukup mirip."
     },
     {
      "who": "Chevyta",
      "text": "Sudah, penguasa gang. Sekarang bukumu menunggu."
     },
     {
      "choice": {
       "prompt": "Sesudah makan, PR menunggu dan badan Mikayla mulai mengantuk.",
       "options": [
        {
         "text": "Mengerjakan PR sebentar dengan fokus, lalu istirahat",
         "arah": "sehat",
         "effects": {
          "fokus": 5,
          "tidur": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "PR-nya ternyata tidak sebanyak yang ia takutkan. Dua puluh menit, satu penghapus yang hilang lalu ketemu, dan selesai."
          },
          {
           "who": "Mikayla",
           "text": "Ternyata PR itu lebih menakutkan sebelum dibuka."
          },
          {
           "who": "Chevyta",
           "text": "Hampir semua hal begitu, Kayla."
          }
         ],
         "flag": "z02_pr_selesai"
        },
        {
         "text": "Menunda PR dengan menceritakan gang sekali lagi",
         "arah": "abaikan",
         "effects": {
          "fokus": -3,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Cerita kedua kalinya lebih panjang dari yang pertama, lengkap dengan suara Oyen. PR-nya tetap menunggu dengan sabar yang menyebalkan."
          },
          {
           "who": "Chevyta",
           "text": "Gang-nya sudah Ibu hafal. Sekarang bukunya."
          },
          {
           "who": "Mikayla",
           "text": "Iya, iya. Bab terakhir."
          }
         ]
        },
        {
         "text": "Memaksa latihan gerakan lagi sebelum PR",
         "arah": "paksa",
         "effects": {
          "stamina": -4,
          "fokus": -3,
          "motivasi": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kakinya yang sudah latihan sore ini protes dengan cara jadi berat. Gerakan muter itu malah makin kabur."
          },
          {
           "who": "Chevyta",
           "text": "Besok sama Salsa saja. Badanmu sudah kerja hari ini."
          },
          {
           "who": "Mikayla",
           "text": "Iya deh. Besok di pojok rak."
          }
         ]
        }
       ]
      }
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
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sebelum tidur, Mikayla membuka buku catatan kecilnya. Buku itu awalnya untuk koreksi latihan, tetapi halaman-halaman belakangnya pelan-pelan jadi tempat hal-hal lain yang tidak muat di jadwal."
     },
     {
      "who": "narasi",
      "text": "Ia menulis: gang belakang sanggar, Oyen penguasa, warung di ujung, keripik patungan, Salsa dan gerakan muter, tepuk irama Rani. Tulisannya miring karena ia sudah mengantuk."
     },
     {
      "who": "Mikayla",
      "text": "Besok pojok rak selendang. Jangan telat."
     },
     {
      "who": "narasi",
      "text": "Ia mengatakannya ke kamar yang kosong, seperti menitipkan pesan pada dirinya yang besok pagi. Di dinding, jadwal sanggar dan jadwal sekolah berdampingan, dan sekarang di antara keduanya seperti ada gang kecil yang menghubungkan."
     },
     {
      "who": "narasi",
      "text": "Dulu ia kira sanggar hanya soal cermin, musik, dan gerakan yang benar. Ternyata sanggar juga soal jalan pulang, bangku warung, dan siapa yang menungguimu ketika hujan."
     },
     {
      "who": "narasi",
      "text": "Lampu kamar dimatikan Ibu dari pintu. Dalam gelap, bunyi tepuk irama Rani masih sempat lewat sekali di kepalanya, lalu kalah oleh kantuk."
     },
     {
      "who": "Chevyta",
      "text": "Tidur, Kayla. Besok gang-nya masih ada."
     },
     {
      "who": "Mikayla",
      "text": "Iya, Bu. Oyen juga masih ada. Dia yang punya."
     },
     {
      "who": "narasi",
      "text": "Mikayla menarik selimut sampai dagu. Kelompok 1 masih kelompok pemula, gerakannya masih sering salah, tetapi sore ini ia pulang dengan perasaan punya tempat, bukan cuma punya jadwal."
     },
     {
      "who": "narasi",
      "text": "Di luar jendela, suara gang dan jalan besar sudah jauh. Yang terdengar hanya kipas angin dan sesekali motor lewat. Mikayla memikirkan betapa banyak tempat baru yang ia punya sejak berani tes hari itu, dan semuanya dimulai dari satu pintu sanggar."
     },
     {
      "who": "Mikayla",
      "text": "Besok latihan lagi. Besoknya lagi juga. Ternyata aku suka yang berulang-ulang."
     },
     {
      "choice": {
       "prompt": "Mata Mikayla hampir tertutup. Pikiran terakhirnya malam ini...",
       "options": [
        {
         "text": "Besok ia akan datang lebih awal untuk Salsa",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "tidur": 4,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Janji kecil itu ia pegang seperti bantal tambahan. Tidak berat, justru membuat tidurnya lebih nyenyak."
          },
          {
           "who": "Mikayla",
           "text": "Pojok rak. Lebih awal."
          },
          {
           "who": "narasi",
           "text": "Dan ia tertidur sebelum sempat mengulang hitungan apa pun."
          }
         ],
         "flag": "z02_janji_besok"
        },
        {
         "text": "Ia harus jadi yang paling bisa di Kelompok 1",
         "arah": "paksa",
         "effects": {
          "motivasi": 3,
          "stres": 4,
          "tidur": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pikiran itu membuat matanya terbuka lagi sebentar. Paling bisa itu pekerjaan besar untuk anak yang baru saja kalah tepuk irama dari Rani."
          },
          {
           "who": "Mikayla",
           "text": "Besok aku latihan lebih keras."
          },
          {
           "who": "narasi",
           "text": "Selimutnya tidak menjawab, dan kantuk akhirnya menang juga."
          }
         ]
        },
        {
         "text": "Tidak memikirkan apa-apa, biar besok terserah",
         "arah": "abaikan",
         "effects": {
          "tidur": 2,
          "motivasi": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia membiarkan kepalanya kosong. Besok akan datang dengan caranya sendiri, seperti gerimis tadi."
          },
          {
           "who": "Mikayla",
           "text": "Terserah besok."
          },
          {
           "who": "narasi",
           "text": "Tetapi alarmnya tetap ia pasang, karena terserah pun butuh bangun pagi."
          }
         ]
        }
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "z03",
  "insertAfterKey": "y03",
  "fase": "Kelas 4 SD",
  "title": "Kain yang Jatuhnya Benar",
  "subtitle": "Kelas 4 SD — toko kain bersama Ibu dan Kak Lia",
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
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Selendang pinjaman itu sudah menemani banyak anak sebelum Mikayla. Warnanya pudar di tengah, ujungnya mulai berserabut, dan kalau dipakai berputar, jatuhnya selalu sedikit lebih lambat daripada musik."
     },
     {
      "who": "narasi",
      "text": "Di Kelompok 2, tempo lebih cepat dan koreksi Kak Lia lebih rinci. Mikayla baru sadar selendang bukan cuma kain yang dipegang; ia seperti teman menari yang harus sampai di tempat yang sama pada hitungan yang sama."
     },
     {
      "who": "Kak Lia",
      "text": "Mikayla, tanganmu sudah benar. Selendangnya yang ketinggalan. Coba lihat ujungnya."
     },
     {
      "who": "Mikayla",
      "text": "Serabutnya banyak, Kak. Ini selendang atau sapu kecil?"
     },
     {
      "who": "Kak Lia",
      "text": "Itu selendang latihan sanggar yang sudah kerja keras. Anak Kelompok 2 boleh punya selendang latihan sendiri kalau mau, yang sederhana saja. Tidak wajib, dan tidak perlu yang mahal."
     },
     {
      "who": "narasi",
      "text": "Kakak-kakak Kelompok 2 melipat selendang mereka masing-masing dengan cara yang berbeda-beda. Ada yang warnanya merah bata, ada yang hijau tua, ada yang sudah diberi label nama kecil di ujungnya."
     },
     {
      "who": "Mikayla",
      "text": "Kalau aku punya sendiri, aku bisa latihan di rumah tanpa pinjam punya Ibu yang kepanjangan."
     },
     {
      "who": "Kak Lia",
      "text": "Bisa. Tapi dengarkan dulu: selendang baru tidak membuat gerakanmu langsung bagus. Dia cuma tidak mengganggu."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengangguk, walaupun di kepalanya selendang baru itu sudah berkibar sangat indah dan semua gerakannya tiba-tiba rapi. Kepala anak kelas empat memang suka melompat lebih dulu daripada kakinya."
     },
     {
      "who": "narasi",
      "text": "Sesudah latihan, ia mengembalikan selendang pinjaman itu ke rak dengan hati-hati. Serabutnya ia rapikan sebisanya. Kain tua itu sudah mengantarnya dari Kelompok 1 sampai ke sini, dan ia tidak mau jadi anak yang lupa berterima kasih pada kain."
     },
     {
      "who": "Kak Lia",
      "text": "Sabtu ini Kakak mau ke toko kain langganan sanggar, beli keperluan. Kalau Ibumu setuju dan kalian mau ikut melihat, boleh ketemu di sana."
     },
     {
      "who": "Mikayla",
      "text": "Beneran, Kak? Aku tanya Ibu dulu. Aku tidak janji-janji sendiri."
     },
     {
      "who": "narasi",
      "text": "Di pojok sanggar ada cermin yang retak sedikit di sudut bawah, sudah lama begitu dan tidak mengganggu siapa-siapa. Mikayla menatap bayangannya di sana dan berpikir selendang pinjaman yang berserabut itu mirip cermin itu: masih bisa dipakai, tetapi ia mulai ingin yang benar-benar miliknya."
     },
     {
      "who": "Kak Lia",
      "text": "Pikirkan dulu di rumah. Jangan beli karena teman punya, beli karena kamu memang latihan."
     },
     {
      "choice": {
       "prompt": "Tawaran Kak Lia membuat Mikayla ingin langsung mengiyakan.",
       "options": [
        {
         "text": "Bertanya ke Ibu dulu, seperti yang ia katakan",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "pelatih": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Nanti aku kabari ya, Kak. Ibu yang pegang jadwal dan dompet."
          },
          {
           "who": "Kak Lia",
           "text": "Bagus. Penari yang baik juga tahu siapa yang harus ditanya."
          },
          {
           "who": "narasi",
           "text": "Mikayla pulang dengan kabar yang ia jaga seperti membawa telur: hati-hati, tetapi tidak sabar sampai."
          }
         ],
         "flag": "z03_tanya_ibu"
        },
        {
         "text": "Mengiyakan dulu, urusan Ibu belakangan",
         "arah": "paksa",
         "effects": {
          "motivasi": 3,
          "stres": 4,
          "ibu": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ikut, Kak! Sabtu ya. Ibu pasti boleh. Mungkin. Hampir pasti."
          },
          {
           "who": "Kak Lia",
           "text": "Mikayla, hampir pasti itu belum izin."
          },
          {
           "who": "narasi",
           "text": "Ia mengangguk cepat, tetapi sepanjang jalan pulang ia menyusun cara meminta izin yang paling sopan sedunia."
          }
         ],
         "flag": "z03_iya_dulu"
        },
        {
         "text": "Menolak karena takut merepotkan",
         "arah": "abaikan",
         "effects": {
          "mental": -3,
          "motivasi": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Tidak usah, Kak. Nanti merepotkan."
          },
          {
           "who": "Kak Lia",
           "text": "Kakak memang mau ke sana. Tapi kalau kamu tidak mau, tidak apa-apa."
          },
          {
           "who": "narasi",
           "text": "Mikayla langsung menyesal, tetapi mulutnya sudah terlanjur jadi anak yang tidak mau merepotkan."
          }
         ]
        }
       ]
      }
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
      "text": "Malamnya, Mikayla menyampaikan kabar itu sesudah makan, waktu Ibu sedang melipat pakaian. Ia sudah berlatih kalimatnya di kamar mandi, tetapi yang keluar tetap lebih panjang dari rencana."
     },
     {
      "who": "Mikayla",
      "text": "Bu, Kak Lia bilang anak Kelompok 2 boleh punya selendang latihan sendiri, tidak wajib, yang sederhana saja, dan Sabtu Kak Lia ke toko kain langganan sanggar, dan kita boleh ikut melihat kalau Ibu setuju, dan aku belum janji apa-apa."
     },
     {
      "who": "Chevyta",
      "text": "Napas, Kayla. Kalimatmu barusan lari maraton."
     },
     {
      "who": "Mikayla",
      "text": "Aku takut kalau berhenti, Ibu bilang tidak."
     },
     {
      "who": "Chevyta",
      "text": "Ibu belum bilang apa-apa. Coba ceritakan pelan-pelan. Selendang latihan itu perlunya apa?"
     },
     {
      "who": "narasi",
      "text": "Mikayla menjelaskan soal kain pinjaman yang berserabut, tempo Kelompok 2, dan latihan di rumah yang selama ini memakai kain Ibu yang kepanjangan sampai menyapu lantai. Chevyta mendengarkan sambil terus melipat, tetapi lipatannya makin pelan."
     },
     {
      "who": "Chevyta",
      "text": "Kalau begitu memang ada perlunya. Kita lihat Sabtu. Tapi ada batas harganya, dan kita cari yang awet, bukan yang paling berkilau."
     },
     {
      "who": "Mikayla",
      "text": "Batasnya berapa, Bu? Biar aku tidak jatuh cinta sama kain yang salah."
     },
     {
      "who": "Chevyta",
      "text": "Nanti Ibu kasih tahu di toko. Yang penting kamu dengarkan Kak Lia soal bahannya. Dia yang tahu kain mana yang jatuhnya benar."
     },
     {
      "who": "narasi",
      "text": "Mikayla membantu melipat sisa pakaian dengan semangat yang mencurigakan. Satu kaus dilipat tiga kali sampai jadi kotak kecil yang sangat rapi dan sangat tidak perlu."
     },
     {
      "who": "narasi",
      "text": "Karena tadi ia bertanya dulu sebelum mengiyakan, izin Ibu terasa bersih. Tidak ada yang harus ia sembunyikan atau perbaiki.",
      "jika": "z03_tanya_ibu"
     },
     {
      "who": "narasi",
      "text": "Mikayla akhirnya mengaku tadi hampir mengiyakan duluan. Ibu hanya menggeleng, dan pengakuan itu membuat izinnya terasa lebih jujur.",
      "jika": "z03_iya_dulu"
     },
     {
      "choice": {
       "prompt": "Izin sudah dapat, tetapi batas harga membuat Mikayla berpikir.",
       "options": [
        {
         "text": "Menerima batas itu dan berjanji memilih yang awet",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "mental": 4,
          "fokus": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Siap. Awet dulu, cantik belakangan. Tapi kalau bisa dua-duanya, aku tidak menolak."
          },
          {
           "who": "Chevyta",
           "text": "Itu baru anak Ibu."
          },
          {
           "who": "narasi",
           "text": "Mereka menyelesaikan lipatan pakaian bersama, dan Sabtu terasa lebih dekat daripada kalender."
          }
         ],
         "flag": "z03_batas_harga"
        },
        {
         "text": "Menyiapkan rayuan untuk kain yang lebih mahal",
         "arah": "konflik",
         "effects": {
          "ibu": -2,
          "stres": 3,
          "motivasi": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di kepala Mikayla, rayuan itu sudah tersusun lengkap dengan wajah memelas. Ibu, yang sudah kenal wajah itu sejak Mikayla kecil, hanya tersenyum."
          },
          {
           "who": "Chevyta",
           "text": "Wajah itu tidak mempan di toko kain, Kayla."
          },
          {
           "who": "Mikayla",
           "text": "Aku belum pakai, Bu. Itu wajah biasa."
          }
         ]
        },
        {
         "text": "Menganggap selendang apa pun sama saja",
         "arah": "abaikan",
         "effects": {
          "motivasi": -3,
          "fokus": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ya sudah, kain apa saja boleh."
          },
          {
           "who": "Chevyta",
           "text": "Kalau apa saja, kita tidak perlu ke toko sama Kak Lia. Kamu mau belajar memilih atau tidak?"
          },
          {
           "who": "narasi",
           "text": "Mikayla diam. Ia mau, sebenarnya. Ia hanya takut salah pilih."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "transportasi",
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
      "text": "Sabtu pagi, angkutan menuju pasar kain penuh oleh ibu-ibu membawa tas besar dan seorang bapak yang tidur dengan kepala bergoyang mengikuti jalan. Mikayla duduk dekat jendela, tas kecilnya dipeluk."
     },
     {
      "who": "Mikayla",
      "text": "Bu, toko kain itu kayak apa? Kayak toko baju tapi bajunya belum jadi?"
     },
     {
      "who": "Chevyta",
      "text": "Kurang lebih. Kainnya masih gulungan besar. Kamu bisa lihat warna dan motifnya, pegang bahannya, baru dipotong sesuai perlu."
     },
     {
      "who": "Mikayla",
      "text": "Dipotongnya pakai gunting besar?"
     },
     {
      "who": "Chevyta",
      "text": "Biasanya iya. Dan orang toko yang motong, bukan kamu. Jangan khawatir, tidak ada ujian gunting."
     },
     {
      "who": "narasi",
      "text": "Jalanan Sabtu lebih ramai dari hari sekolah. Ada rombongan sepeda, penjual tanaman di trotoar, dan anak-anak yang dibawa orang tuanya belanja dengan wajah mengantuk yang sama di mana-mana."
     },
     {
      "who": "narasi",
      "text": "Mikayla membayangkan selendangnya nanti. Kemarin ia membayangkan merah, tadi pagi hijau, sekarang setelah melihat jemuran orang dari jendela angkutan, ia goyah lagi."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau aku tidak bisa milih bagaimana? Kalau semua bagus?"
     },
     {
      "who": "Chevyta",
      "text": "Makanya ada Kak Lia dan ada batas harga. Pilihan yang terlalu banyak itu dikecilkan dulu, baru dipilih."
     },
     {
      "who": "narasi",
      "text": "Chevyta mengeluarkan daftar kecil dari tasnya: selendang latihan, kancing, benang. Ternyata Ibu juga punya keperluan sendiri di toko kain, dan Mikayla senang perjalanan ini bukan cuma tentang dirinya."
     },
     {
      "who": "Mikayla",
      "text": "Ibu mau jahit apa?"
     },
     {
      "who": "Chevyta",
      "text": "Kancing bajumu yang hilang satu itu. Yang kamu bilang hilang sendiri padahal kamu tarik."
     },
     {
      "who": "Mikayla",
      "text": "Kancingnya yang mulai duluan, Bu."
     },
     {
      "who": "narasi",
      "text": "Di persimpangan sebelum deretan toko, ada penjual bunga dan tukang sol sepatu yang bekerja di bawah payung besar. Mikayla melihat tangan tukang sol itu menjahit kulit sepatu dengan cepat dan rapi, dan ia teringat kata Kak Lia bahwa tangan yang terlatih itu kelihatan di pekerjaan apa pun."
     },
     {
      "who": "Mikayla",
      "text": "Bu, semua orang punya latihannya masing-masing ya."
     },
     {
      "who": "Chevyta",
      "text": "Iya. Bedanya panggungnya saja."
     },
     {
      "choice": {
       "prompt": "Angkutan berhenti tidak jauh dari deretan toko kain.",
       "options": [
        {
         "text": "Turun pelan-pelan dan mengecek tasnya",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tas ada, botol minum ada, daftar Ibu ada. Mikayla turun dengan langkah anak yang sudah belajar bahwa buru-buru itu mahal."
          },
          {
           "who": "Chevyta",
           "text": "Bagus. Sekarang cari tokonya. Kak Lia bilang yang papan namanya hijau."
          },
          {
           "who": "Mikayla",
           "text": "Itu, Bu! Yang kainnya sampai keluar pintu."
          }
         ],
         "flag": "z03_turun_rapi"
        },
        {
         "text": "Melompat turun dan berlari duluan",
         "arah": "paksa",
         "effects": {
          "fisik": -3,
          "stamina": -3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia hampir menabrak gerobak es di trotoar. Abang gerobaknya menggeser dagangannya dengan tenang seperti sudah sering menghadapi anak Sabtu pagi."
          },
          {
           "who": "Chevyta",
           "text": "Kayla. Toko kainnya tidak akan pindah."
          },
          {
           "who": "Mikayla",
           "text": "Maaf, Bang. Kainnya memanggil aku."
          }
         ]
        },
        {
         "text": "Mengeluh panas dan minta pulang saja",
         "arah": "abaikan",
         "effects": {
          "mood": -3,
          "stamina": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Panas, Bu. Toko kainnya jauh tidak?"
          },
          {
           "who": "Chevyta",
           "text": "Dua menit jalan. Kamu yang dari kemarin tidak sabar, sekarang kalah sama matahari?"
          },
          {
           "who": "narasi",
           "text": "Mikayla menghela napas panjang lalu jalan juga. Matahari memang menang banyak hal, tetapi tidak yang ini."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "toko-kain",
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
      "id": "penjual-kain",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Toko kain itu seperti perpustakaan, tetapi bukunya adalah gulungan warna. Merah berderet dengan merah yang lain, hijau punya sepuluh macam hijau, dan di bagian motif, bunga-bunga kecil berebut tempat dengan garis dan kotak."
     },
     {
      "who": "narasi",
      "text": "Bau kain baru memenuhi ruangan, bercampur bunyi kipas angin besar dan gunting yang sesekali beradu dengan meja potong. Mikayla berhenti di pintu sebentar, kewalahan dengan cara yang menyenangkan."
     },
     {
      "who": "Kak Lia",
      "text": "Nah, ini anaknya. Bu, ini Mikayla, Kelompok 2 kami. Dia mau lihat selendang latihan yang sederhana dan awet."
     },
     {
      "who": "Penjual kain",
      "text": "Selamat datang, Nak. Anak sanggar biasanya saya kasih lihat yang jatuhnya enak dulu, baru yang cantik. Cantik tapi kaku itu menyusahkan penari."
     },
     {
      "who": "Mikayla",
      "text": "Kain bisa kaku, Bu?"
     },
     {
      "who": "Penjual kain",
      "text": "Bisa. Ada yang dipegang nurut, ada yang melawan. Nanti kamu pegang sendiri, tanganmu yang menilai."
     },
     {
      "who": "narasi",
      "text": "Chevyta menyapa dan menunjukkan daftarnya. Penjual kain itu mengenal Kak Lia dengan cara orang yang sudah bertahun-tahun melayani sanggar: ia tahu keperluan sebelum disebutkan semua."
     },
     {
      "who": "narasi",
      "text": "Mikayla berjalan di antara rak dengan tangan di belakang punggung, takut menyentuh yang tidak boleh. Padahal semua orang di toko itu menyentuh kain; memang begitu caranya memilih."
     },
     {
      "who": "Kak Lia",
      "text": "Pegang saja, Mikayla. Kain tidak akan marah. Yang penting tanganmu bersih."
     },
     {
      "who": "Mikayla",
      "text": "Tanganku bersih. Tadi cuci tangan dua kali. Ibu saksinya."
     },
     {
      "who": "Chevyta",
      "text": "Ibu saksi. Silakan, penari."
     },
     {
      "who": "narasi",
      "text": "Gulungan pertama yang ia sentuh berwarna biru tua, halus dan dingin. Yang kedua kasar sedikit. Yang ketiga ringan sekali sampai Mikayla takut kainnya terbang kalau kipas angin mengarah ke sana."
     },
     {
      "choice": {
       "prompt": "Di antara ratusan gulungan kain, Mikayla mulai dari...",
       "options": [
        {
         "text": "Mendengarkan Kak Lia soal bahan yang cocok untuk latihan",
         "arah": "sehat",
         "effects": {
          "pelatih": 5,
          "fokus": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "Kak Lia",
           "text": "Buat latihan, cari yang tidak terlalu licin di tangan dan jatuhnya tidak berat. Kamu akan pegang ini ratusan kali."
          },
          {
           "who": "Mikayla",
           "text": "Ratusan kali. Kainnya harus sabar ya, Kak."
          },
          {
           "who": "Penjual kain",
           "text": "Yang sabar itu penarinya, Nak. Kainnya mengikuti."
          }
         ],
         "flag": "z03_dengar_bahan"
        },
        {
         "text": "Langsung ke kain paling berkilau di toko",
         "arah": "paksa",
         "effects": {
          "mood": 3,
          "fokus": -3,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kain berkilau itu memang cantik, tetapi di tangan terasa licin dan berat. Kak Lia membiarkannya sebentar, lalu mengangkat ujungnya."
          },
          {
           "who": "Kak Lia",
           "text": "Ini buat panggung orang dewasa, Mikayla. Buat latihan, tanganmu akan capek duluan."
          },
          {
           "who": "Mikayla",
           "text": "Cantiknya menipu ya, Kak."
          }
         ]
        },
        {
         "text": "Berdiri saja menunggu dipilihkan",
         "arah": "abaikan",
         "effects": {
          "motivasi": -3,
          "mental": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak Lia saja yang pilih. Aku takut salah."
          },
          {
           "who": "Kak Lia",
           "text": "Yang akan menari pakai kain ini kamu. Kakak bantu, tapi tanganmu harus ikut memutuskan."
          },
          {
           "who": "narasi",
           "text": "Mikayla maju selangkah. Rak kain itu tidak segarang yang ia bayangkan."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "toko-kain",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "kiri",
      "expr": "netral"
     },
     {
      "id": "penjual-kain",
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
      "text": "Penjual kain menggelar tiga pilihan di meja potong: katun lembut warna merah bata, kain hijau tua yang sedikit lebih berat, dan kain bermotif bunga kecil dengan dasar krem. Tiga-tiganya masuk batas harga Ibu."
     },
     {
      "who": "Penjual kain",
      "text": "Coba angkat ujungnya satu-satu, Nak. Lepaskan pelan-pelan. Lihat jatuhnya."
     },
     {
      "who": "narasi",
      "text": "Mikayla melakukannya dengan serius seperti sedang ujian. Yang merah bata jatuh lembut dan cepat tenang. Yang hijau jatuh lebih berat, seperti tirai kecil. Yang bermotif ringan dan bergerak paling lama."
     },
     {
      "who": "Mikayla",
      "text": "Yang ini jatuhnya kayak napas. Yang hijau kayak... keputusan."
     },
     {
      "who": "Kak Lia",
      "text": "Kamu mulai bisa membaca kain. Terus, tanganmu bilang apa?"
     },
     {
      "who": "Mikayla",
      "text": "Yang merah enak dipegang. Yang motif cantik, tapi licin sedikit. Yang hijau berat, tapi warnanya bagus."
     },
     {
      "who": "narasi",
      "text": "Penjual kain kemudian menunjukkan cara melihat motif dari dekat: bunga yang berulang, garis yang menjaga jarak, warna yang tidak bertengkar. Mikayla baru tahu kain bermotif itu punya aturan, seperti formasi tari."
     },
     {
      "minigame": "batik",
      "title": "Membaca Motif di Meja Potong",
      "difficulty": 2
     },
     {
      "who": "narasi",
      "text": "Sesudah itu, tiga kain di meja tidak lagi cuma warna. Masing-masing punya sifat, dan Mikayla harus memilih sifat mana yang mau ia ajak latihan setiap minggu."
     },
     {
      "who": "Chevyta",
      "text": "Tidak usah buru-buru, Kayla. Toko ini tidak tutup karena kamu berpikir."
     },
     {
      "who": "Mikayla",
      "text": "Aku berpikirnya keras, Bu. Ini keputusan besar."
     },
     {
      "who": "Penjual kain",
      "text": "Keputusan besar memang boleh dipikir, Nak. Ibu tunggu sambil carikan kancing ibumu."
     },
     {
      "choice": {
       "prompt": "Tiga kain menunggu di meja potong. Mikayla memilih berdasarkan...",
       "options": [
        {
         "text": "Jatuh dan pegangannya, bukan cuma warnanya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "pelatih": 4,
          "fokus": 4
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Yang merah bata. Di tangan enak, jatuhnya tenang. Aku bisa latihan lama pakai ini."
          },
          {
           "who": "Kak Lia",
           "text": "Pilihan penari. Bukan pilihan etalase."
          },
          {
           "who": "narasi",
           "text": "Mikayla memegang ujung kain itu sekali lagi, dan kali ini rasanya seperti berkenalan, bukan menilai."
          }
         ],
         "flag": "z03_pilih_jatuh"
        },
        {
         "text": "Yang paling cantik walaupun licin",
         "arah": "paksa",
         "effects": {
          "mood": 3,
          "fisik": -2,
          "stres": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Yang motif bunga. Licinnya nanti aku atasi."
          },
          {
           "who": "Kak Lia",
           "text": "Nanti itu kata yang sering membuat selendang lepas di tengah gerakan, Mikayla."
          },
          {
           "who": "narasi",
           "text": "Ia menatap bunga-bunga kecil itu. Cantik memang, tetapi tangan kecilnya sudah memberi peringatan."
          }
         ]
        },
        {
         "text": "Yang dipilihkan orang lain saja",
         "arah": "abaikan",
         "effects": {
          "mental": -3,
          "motivasi": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, Ibu saja yang tentukan."
          },
          {
           "who": "Chevyta",
           "text": "Ibu tidak akan menari pakai itu, Kayla. Tanganmu yang tahu."
          },
          {
           "who": "narasi",
           "text": "Mikayla kembali ke meja potong. Ternyata menghindar tidak membuat tiga kain itu berkurang."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "toko-kain",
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
      "id": "penjual-kain",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Di rak sebelah, ada kain dengan payet kecil yang menangkap cahaya setiap kali kipas angin bergerak. Mikayla sudah memilih, tetapi matanya tetap sempat mampir, seperti anak yang sudah kenyang tetapi melihat es krim orang."
     },
     {
      "who": "Mikayla",
      "text": "Bu, yang itu berkilau banget."
     },
     {
      "who": "Chevyta",
      "text": "Iya. Dan harganya juga berkilau. Kamu mau lihat labelnya?"
     },
     {
      "who": "narasi",
      "text": "Mikayla melihat label harganya dan langsung berdiri lebih tegak, seolah angka itu bisa menagih kalau ia terlalu dekat. Batas harga Ibu tiba-tiba terasa seperti pagar yang baik, bukan hukuman."
     },
     {
      "who": "Penjual kain",
      "text": "Yang itu buat keperluan lain, Nak. Selendang latihan yang bagus itu yang berani dicuci, dilipat, dan dipakai terus. Payet tidak suka kerja keras."
     },
     {
      "who": "Kak Lia",
      "text": "Di panggung pun kostum sanggar yang mengatur. Punyamu ini buat belajar. Belajar itu keringat, bukan kilau."
     },
     {
      "who": "Mikayla",
      "text": "Keringatku banyak, Kak. Kainnya harus kuat."
     },
     {
      "who": "narasi",
      "text": "Semua orang dewasa di meja itu tertawa, dan Mikayla ikut tertawa walaupun ia mengatakannya dengan serius. Ia mulai paham bahwa sederhana bukan berarti seadanya; sederhana bisa berarti tepat."
     },
     {
      "who": "narasi",
      "text": "Chevyta menemukan kancing yang ia cari dan benang yang warnanya cocok. Daftar kecil Ibu dicoret satu-satu dengan pensil, rapi seperti jadwal Mikayla di dinding kamar."
     },
     {
      "who": "Chevyta",
      "text": "Kamu yakin sama pilihanmu? Sekali dipotong, kainnya tidak bisa kembali jadi gulungan."
     },
     {
      "who": "Mikayla",
      "text": "Yakin. Tadi tanganku yang pilih, bukan mataku saja."
     },
     {
      "who": "narasi",
      "text": "Karena tadi ia memilih dari jatuh kainnya, keyakinan itu punya alasan. Ia bisa menjelaskannya kalau ditanya, dan itu rasanya dewasa sedikit.",
      "jika": "z03_pilih_jatuh"
     },
     {
      "choice": {
       "prompt": "Kain berkilau itu masih menangkap cahaya di rak sebelah.",
       "options": [
        {
         "text": "Mengaguminya sebentar, lalu kembali ke pilihannya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Cantik, tapi bukan buat aku sekarang. Punyaku yang di meja itu."
          },
          {
           "who": "Penjual kain",
           "text": "Anak yang bisa bilang begitu di toko kain itu jarang, Nak."
          },
          {
           "who": "narasi",
           "text": "Mikayla tersenyum malu. Ternyata tidak membeli juga bisa jadi prestasi kecil."
          }
         ],
         "flag": "z03_tidak_goyah"
        },
        {
         "text": "Meminta Ibu mempertimbangkan sekali lagi",
         "arah": "konflik",
         "effects": {
          "ibu": -2,
          "stres": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, kalau aku nabung... lama... banget?"
          },
          {
           "who": "Chevyta",
           "text": "Kita ke sini buat selendang latihan, Kayla. Yang itu tidak masuk rencana."
          },
          {
           "who": "narasi",
           "text": "Jawaban Ibu tenang dan selesai. Mikayla mengangguk, walaupun matanya pamit dulu ke payet itu."
          }
         ]
        },
        {
         "text": "Menyesali pilihannya sendiri",
         "arah": "abaikan",
         "effects": {
          "mental": -4,
          "mood": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kain di meja tiba-tiba kelihatan biasa saja dibanding kilau di rak. Kak Lia melihat wajahnya dan mengangkat ujung kain pilihannya."
          },
          {
           "who": "Kak Lia",
           "text": "Lihat jatuhnya. Itu yang akan kamu pakai menari, bukan label harganya."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Kak. Jatuhnya memang enak."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "toko-kain",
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
      "id": "penjual-kain",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sekarang soal panjang. Kak Lia meminta Mikayla berdiri tegak, lalu membentangkan kain contoh dari tangan ke tangan dengan jarak yang biasa dipakai latihan anak seumurnya."
     },
     {
      "who": "Kak Lia",
      "text": "Selendang yang kepanjangan akan kamu injak. Yang kependekan tidak sampai ke gerakan. Kita cari yang pas buat badanmu sekarang, dengan sedikit ruang buat tumbuh."
     },
     {
      "who": "Mikayla",
      "text": "Aku tumbuhnya cepat, Kak. Sepatuku saja sering kalah."
     },
     {
      "who": "Penjual kain",
      "text": "Makanya Ibu kasih lebih sedikit, Nak. Tapi jangan banyak-banyak, nanti kamu menari sambil menyapu lantai."
     },
     {
      "who": "narasi",
      "text": "Meteran kain meluncur di meja potong. Penjual menandai dengan kapur jahit, garisnya tipis dan yakin. Mikayla menahan napas waktu gunting besar itu mulai berjalan."
     },
     {
      "who": "narasi",
      "text": "Bunyi gunting memotong kain ternyata enak didengar: tegas, rata, tidak ragu-ragu. Dalam beberapa detik, gulungan besar itu punya anak kecil yang akan pulang bersama Mikayla."
     },
     {
      "who": "Mikayla",
      "text": "Sudah? Itu punyaku?"
     },
     {
      "who": "Penjual kain",
      "text": "Belum selesai. Ujungnya Ibu rapikan dulu biar tidak berserabut seperti yang di sanggar itu. Kain yang dirawat dari awal umurnya panjang."
     },
     {
      "who": "narasi",
      "text": "Sambil menunggu, Kak Lia menunjukkan cara melipat selendang supaya tidak kusut di tas: sejajarkan ujung, lipat memanjang, baru digulung pelan. Mikayla mencobanya dengan kain contoh dan gagal di percobaan pertama."
     },
     {
      "who": "Kak Lia",
      "text": "Lagi. Melipat juga latihan. Tangan yang sabar di kain, sabar juga di gerakan."
     },
     {
      "who": "Mikayla",
      "text": "Kak Lia, semua hal sama Kakak jadi latihan ya?"
     },
     {
      "who": "Kak Lia",
      "text": "Hampir semua. Itu rahasia pelatih."
     },
     {
      "choice": {
       "prompt": "Lipatan pertama Mikayla miring dan kusut di tengah.",
       "options": [
        {
         "text": "Membukanya dan mengulang pelan-pelan",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "pelatih": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Percobaan kedua lebih baik, ketiga hampir rapi. Kak Lia mengangguk pada yang ketiga, bukan karena sempurna, tetapi karena Mikayla tidak menyerah di yang pertama."
          },
          {
           "who": "Kak Lia",
           "text": "Nah. Begitu caranya semua hal di sanggar."
          },
          {
           "who": "Mikayla",
           "text": "Diulang sampai tangan hafal. Aku tahu, Kak."
          }
         ],
         "flag": "z03_lipat_rapi"
        },
        {
         "text": "Menggulungnya asal dan memasukkan ke tas",
         "arah": "abaikan",
         "effects": {
          "fokus": -3,
          "pelatih": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Gulungan asal itu langsung mengembang lagi di dalam tas seperti roti. Kak Lia menatapnya tanpa berkata apa-apa, dan diam itu lebih jelas dari teguran."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Kak, aku lipat ulang."
          },
          {
           "who": "Kak Lia",
           "text": "Pilihan bagus."
          }
         ]
        },
        {
         "text": "Meminta Kak Lia melipatkan setiap kali",
         "arah": "paksa",
         "effects": {
          "mental": -2,
          "pelatih": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Kakak saja yang lipat, Kakak cepat."
          },
          {
           "who": "Kak Lia",
           "text": "Kakak tidak ikut pulang ke rumahmu, Mikayla. Tanganmu yang harus bisa."
          },
          {
           "who": "narasi",
           "text": "Ia mencoba lagi dengan bibir terkatup. Ternyata bisa juga, hanya lebih lama."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "toko-kain",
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
      "id": "penjual-kain",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Di kasir, selendang itu dibungkus kertas cokelat dan diikat tali kecil. Kancing dan benang Ibu masuk kantong terpisah. Penjual kain menuliskan sesuatu di nota dengan tulisan tangan yang rapi."
     },
     {
      "who": "Penjual kain",
      "text": "Cuci pertama pisahkan dulu ya, Nak, biar warnanya tidak kaget. Jemurnya jangan kena matahari galak-galak. Kain juga bisa capek."
     },
     {
      "who": "Mikayla",
      "text": "Kain capek, penari capek. Kami istirahat bareng."
     },
     {
      "who": "Chevyta",
      "text": "Dengar itu, Kayla. Yang merawat selendang ini kamu, bukan Ibu. Ibu bantu cuci, kamu yang lipat dan simpan."
     },
     {
      "who": "narasi",
      "text": "Mikayla memegang bungkusan cokelat itu dengan dua tangan. Ringan sekali untuk benda yang dari kemarin ia pikirkan terus. Di luar toko, matahari Sabtu sudah tinggi dan deretan kain di pintu bergoyang kena angin."
     },
     {
      "who": "Kak Lia",
      "text": "Nanti di sanggar kita coba. Jangan latihan sendiri dulu pakai gerakan baru, kita lihat dulu jatuhnya di tanganmu."
     },
     {
      "who": "Mikayla",
      "text": "Siap, Kak. Aku cuma akan lihat-lihat di rumah. Dan lipat. Lipat boleh kan?"
     },
     {
      "who": "Kak Lia",
      "text": "Lipat boleh. Itu latihan yang aman."
     },
     {
      "who": "narasi",
      "text": "Chevyta berterima kasih pada penjual kain dan Kak Lia. Mikayla ikut membungkuk sopan, lalu hampir menabrak rak karena mundur tanpa melihat. Toko kain itu melepasnya dengan tawa kecil."
     },
     {
      "who": "narasi",
      "text": "Di trotoar, ia berjalan di antara Ibu dan Kak Lia sebentar sebelum berpisah arah. Dua orang dewasa yang paling tahu soal tarinya, dan pagi ini mereka sepakat soal satu kain sederhana."
     },
     {
      "who": "Mikayla",
      "text": "Bu, ternyata belanja kain itu lama ya. Aku kira datang, tunjuk, pulang."
     },
     {
      "who": "Chevyta",
      "text": "Yang dipilih dengan benar memang makan waktu di depan. Sesudahnya hemat."
     },
     {
      "who": "narasi",
      "text": "Penjual kain membungkus juga sisa potongan kecil kain pilihannya dan menyelipkannya ke bungkusan. Katanya buat jaga-jaga kalau suatu hari selendangnya perlu ditambal, warnanya sudah pasti sama. Mikayla merasa toko ini memikirkan masa depan kainnya lebih jauh daripada dirinya."
     },
     {
      "who": "Penjual kain",
      "text": "Kain yang dipakai latihan itu akan punya cerita, Nak. Tambalan kecil bukan aib."
     },
     {
      "choice": {
       "prompt": "Bungkusan cokelat itu ada di tangan Mikayla sepanjang jalan.",
       "options": [
        {
         "text": "Membawanya hati-hati dan mengingat cara merawatnya",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "ibu": 3,
          "fokus": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Cuci pisah, jemur teduh, lipat rapi. Ia mengulanginya dalam hati seperti hitungan tari yang baru."
          },
          {
           "who": "Mikayla",
           "text": "Aku tulis di buku catatan nanti, Bu. Biar tidak lupa."
          },
          {
           "who": "Chevyta",
           "text": "Buku catatanmu makin pintar saja isinya."
          }
         ],
         "flag": "z03_rawat_kain"
        },
        {
         "text": "Membukanya di jalan untuk dilihat lagi",
         "arah": "paksa",
         "effects": {
          "mood": 3,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tali kecilnya hampir lepas kena angin trotoar. Ibu menahan bungkusan itu sebelum isinya ikut jalan-jalan."
          },
          {
           "who": "Chevyta",
           "text": "Di rumah, Kayla. Kainnya tidak akan berubah warna di jalan."
          },
          {
           "who": "Mikayla",
           "text": "Aku cuma mau pastikan dia masih ada."
          }
         ]
        },
        {
         "text": "Menitipkannya ke Ibu dan melupakannya",
         "arah": "abaikan",
         "effects": {
          "motivasi": -2,
          "ibu": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, Ibu saja yang bawa."
          },
          {
           "who": "Chevyta",
           "text": "Ini selendangmu. Tanggung jawabnya mulai dari membawanya pulang."
          },
          {
           "who": "narasi",
           "text": "Mikayla memeluk bungkusan itu lagi. Ringan, sebenarnya. Yang berat cuma kata tanggung jawab."
          }
         ]
        }
       ]
      }
     }
    ]
   },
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
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Latihan berikutnya, selendang baru itu keluar dari tas Mikayla dengan lipatan yang masih rapi. Kakak-kakak Kelompok 2 melirik, satu orang mengangguk, dan tidak ada yang membuat keramaian. Ternyata benda penting tidak selalu perlu diumumkan."
     },
     {
      "who": "Kak Lia",
      "text": "Sebelum masuk gerakan, kita kenalan dulu sama kainnya. Pegang, ayun pelan, lihat dia sampai di mana."
     },
     {
      "who": "narasi",
      "text": "Kak Lia memutar musik pelan, bukan untuk koreografi penuh, hanya untuk memberi kain itu kesempatan bergerak mengikuti tangan Mikayla tanpa dituntut apa-apa."
     },
     {
      "minigame": "improvisasi-selendang",
      "title": "Berkenalan dengan Selendang Baru",
      "difficulty": 2
     },
     {
      "who": "Mikayla",
      "text": "Kak, jatuhnya beda. Dia sampai bareng tanganku."
     },
     {
      "who": "Kak Lia",
      "text": "Itu yang kita cari kemarin. Sekarang gerakanmu yang harus menyusul kainnya, jangan kainnya terus yang menunggumu."
     },
     {
      "who": "narasi",
      "text": "Di cermin, Mikayla melihat dirinya dengan selendang yang tidak berserabut. Ia tidak tiba-tiba jadi penari hebat, persis seperti kata Kak Lia, tetapi gangguannya hilang satu, dan itu membuat kesalahan yang tersisa adalah kesalahan yang bisa ia perbaiki."
     },
     {
      "who": "narasi",
      "text": "Waktu gerakan berputar, ujung selendang itu lewat dekat wajahnya dengan lembut, tidak menyambar. Mikayla tersenyum di tengah hitungan dan hampir lupa hitungan berikutnya."
     },
     {
      "who": "Kak Lia",
      "text": "Senyumnya boleh, hitungannya jangan ditinggal."
     },
     {
      "who": "Mikayla",
      "text": "Siap, Kak. Aku senyum sambil menghitung."
     },
     {
      "who": "narasi",
      "text": "Rani dan Salsa dari Kelompok 1 mengintip dari pintu waktu istirahat. Rani mengacungkan jempol besar-besar, Salsa mengangguk kecil. Selendang baru itu ternyata juga kabar baik buat teman-teman lama."
     },
     {
      "who": "narasi",
      "text": "Kakak Kelompok 2 yang biasanya paling diam melewati Mikayla waktu istirahat dan menunjuk selendangnya dengan dagu. Bagus, katanya singkat, lalu pergi mengambil minum. Dua kata itu Mikayla simpan baik-baik, karena dari orang yang jarang bicara, dua kata itu banyak."
     },
     {
      "who": "Mikayla",
      "text": "Makasih, Kak. Aku pilih sendiri kemarin."
     },
     {
      "choice": {
       "prompt": "Istirahat, teman-teman lama menatap selendang barunya.",
       "options": [
        {
         "text": "Menunjukkannya tanpa menyombongkan diri",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mental": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ini selendang latihan. Sederhana saja, yang penting jatuhnya enak. Kalian nanti juga pilih sendiri kalau sudah waktunya."
          },
          {
           "who": "Rani",
           "text": "Warna apa pun itu, yang penting kamu tidak nginjak ujungnya lagi."
          },
          {
           "who": "Salsa",
           "text": "Lipatanmu rapi. Ajari aku nanti."
          }
         ],
         "flag": "z03_tunjuk_teman"
        },
        {
         "text": "Menyembunyikannya supaya tidak ada yang iri",
         "arah": "abaikan",
         "effects": {
          "kelompok": -2,
          "mental": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia memasukkan selendang itu ke tas terlalu cepat. Rani menatapnya bingung, dan Mikayla sadar menyembunyikan kabar baik juga bisa menyakiti teman."
          },
          {
           "who": "Rani",
           "text": "Kayla, kami cuma mau lihat."
          },
          {
           "who": "Mikayla",
           "text": "Iya, maaf. Sini, lihat saja."
          }
         ]
        },
        {
         "text": "Memamerkannya sebagai tanda anak Kelompok 2",
         "arah": "konflik",
         "effects": {
          "kelompok": -4,
          "motivasi": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Anak Kelompok 2 memang punya sendiri."
          },
          {
           "who": "Salsa",
           "text": "Oh. Ya sudah."
          },
          {
           "who": "narasi",
           "text": "Kalimat itu jatuh lebih berat dari kain hijau kemarin. Mikayla ingin menariknya kembali, tetapi kata tidak bisa dilipat ulang."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "kamar",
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
      "text": "Malam itu, Chevyta menjahitkan label nama kecil di ujung selendang, di tempat yang tidak mengganggu gerakan. Jarumnya bergerak pelan dan pasti, dan Mikayla menonton seperti menonton pertunjukan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, jahitannya kecil banget. Ibu tidak takut ketusuk?"
     },
     {
      "who": "Chevyta",
      "text": "Takut sedikit, makanya pelan-pelan. Sama seperti kamu latihan."
     },
     {
      "who": "narasi",
      "text": "Label itu bertuliskan namanya dengan benang warna terang. Bukan untuk pamer, kata Ibu, tetapi supaya selendang itu tidak tertukar di rak sanggar yang isinya mirip-mirip."
     },
     {
      "who": "Mikayla",
      "text": "Sekarang dia resmi punyaku."
     },
     {
      "who": "Chevyta",
      "text": "Resmi. Dengan semua tugasnya: dilipat, disimpan, dicuci kalau kotor, dan tidak ditinggal di sanggar."
     },
     {
      "who": "narasi",
      "text": "Mikayla melipat selendang itu di atas kasur dengan cara yang diajarkan Kak Lia. Sejajarkan ujung, lipat memanjang, gulung pelan. Kali ini tangannya tidak perlu diulang tiga kali."
     },
     {
      "who": "narasi",
      "text": "Karena kemarin ia berlatih melipat sampai bisa, malam ini lipatan itu terasa seperti hadiah kecil dari dirinya yang kemarin.",
      "jika": "z03_lipat_rapi"
     },
     {
      "who": "narasi",
      "text": "Di buku catatannya ia menulis cara merawat kain dari penjual toko, lalu di bawahnya: kain yang baik tidak membuatku hebat, dia cuma tidak mengganggu. Ia menatap kalimat itu dan merasa Kak Lia akan setuju."
     },
     {
      "who": "Chevyta",
      "text": "Besok sekolah. Selendangnya istirahat, orangnya juga."
     },
     {
      "who": "Mikayla",
      "text": "Iya, Bu. Kami capek bareng, istirahat bareng."
     },
     {
      "choice": {
       "prompt": "Selendang baru itu tersimpan rapi di tas latihan Mikayla.",
       "options": [
        {
         "text": "Menutup tas dan tidur dengan tenang",
         "arah": "sehat",
         "effects": {
          "tidur": 4,
          "mental": 3,
          "ibu": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tas latihan berdiri di pojok kamar, siap untuk hari berikutnya. Mikayla tidur tanpa memeriksa isinya lagi."
          },
          {
           "who": "Mikayla",
           "text": "Selamat tidur, selendang."
          },
          {
           "who": "Chevyta",
           "text": "Selamat tidur juga, penarinya."
          }
         ],
         "flag": "z03_tas_rapi"
        },
        {
         "text": "Mengeluarkannya lagi untuk latihan malam",
         "arah": "paksa",
         "effects": {
          "stamina": -4,
          "tidur": -3,
          "motivasi": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Baru dua gerakan, Ibu sudah berdiri di pintu dengan tangan bersedekap. Selendang itu kembali ke tas lebih cepat dari keluarnya."
          },
          {
           "who": "Chevyta",
           "text": "Kak Lia bilang apa soal badan segar?"
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Besok saja."
          }
         ]
        },
        {
         "text": "Membiarkannya tergeletak di kursi",
         "arah": "abaikan",
         "effects": {
          "fokus": -3,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Selendang itu tertinggal di kursi, dan Mikayla tahu besok pagi ia akan mencarinya dengan panik kecil. Ia tetap naik ke kasur."
          },
          {
           "who": "Mikayla",
           "text": "Besok aku ingat. Pasti ingat."
          },
          {
           "who": "Chevyta",
           "text": "Ibu tidak akan mengingatkan, ya. Itu tugasmu."
          }
         ]
        }
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "z04",
  "insertAfterKey": "y04",
  "fase": "Kelas 4 SD",
  "title": "Resep yang Ditulis Tangan Kecil",
  "subtitle": "Kelas 4 SD — Minggu di dapur bersama Ibu",
  "scenes": [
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
      "text": "Minggu pagi, dapur belum ramai. Cahaya masuk dari jendela kecil di atas wastafel, dan daftar belanja minggu lalu masih tertempel di kulkas dengan catatan jangan cabai sekilo yang hurufnya paling besar."
     },
     {
      "who": "narasi",
      "text": "Mikayla berdiri di depan kulkas dengan buku catatan latihan di tangan. Hari ini buku itu tidak dibuka untuk koreksi tari, melainkan untuk halaman kosong di belakang yang sudah ia siapkan sejak semalam."
     },
     {
      "who": "Mikayla",
      "text": "Bu, hari ini aku mau masak satu resep penuh. Bukan cuma cuci buncis. Dari awal sampai jadi, tapi Ibu yang pegang pisau besar dan minyak panas."
     },
     {
      "who": "Chevyta",
      "text": "Satu resep penuh. Kamu sudah pikirkan mau masak apa, atau baru semangatnya saja?"
     },
     {
      "who": "Mikayla",
      "text": "Sup sayur sama perkedel kentang. Aku lihat bahan di kulkas ada. Wortel, kentang, kol, ayam sedikit. Seledrinya di pot belakang."
     },
     {
      "who": "narasi",
      "text": "Chevyta membuka kulkas dan memeriksa satu-satu seperti wasit. Mikayla menunggu dengan pensil siap, seolah keputusan Ibu akan diumumkan lewat pengeras suara."
     },
     {
      "who": "Chevyta",
      "text": "Bisa. Tapi masak itu seperti latihan, Kayla. Ada urutannya, ada nunggunya, ada bagian membosankannya. Kamu tidak boleh kabur di tengah waktu supnya belum matang."
     },
     {
      "who": "Mikayla",
      "text": "Aku tidak kabur. Aku tulis resepnya sambil jalan, jadi aku sibuk terus."
     },
     {
      "who": "narasi",
      "text": "Ia menulis judul di halaman kosong itu dengan huruf paling rapi: Sup Sayur dan Perkedel Kentang, Resep Pertama Mikayla. Di bawahnya ia menggambar panci kecil yang tutupnya miring."
     },
     {
      "who": "Chevyta",
      "text": "Tulis juga siapa yang mengajari. Nanti kalau kamu sudah besar, jangan bilang belajar sendiri dari langit."
     },
     {
      "who": "Mikayla",
      "text": "Diajari Ibu. Hurufnya aku besarkan."
     },
     {
      "who": "narasi",
      "text": "Di halaman resep itu ia juga menulis tanggal dan cuaca: Minggu, cerah, tidak ada latihan. Menurut Mikayla resep yang baik harus tahu hari apa ia lahir, seperti buku catatan tari yang selalu ia beri tanggal di setiap koreksi baru."
     },
     {
      "who": "Chevyta",
      "text": "Koki yang rapi memang begitu. Nanti kamu bisa lihat kapan pertama kali bisa."
     },
     {
      "choice": {
       "prompt": "Sebelum mulai, Mikayla menyiapkan dapurnya.",
       "options": [
        {
         "text": "Mencuci tangan, memakai celemek, dan mengeluarkan bahan",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "ibu": 4,
          "mental": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Celemeknya kepanjangan dan talinya diikat Ibu dua kali. Mikayla merasa seperti koki kecil yang seragamnya belum pas, tetapi semangatnya pas."
          },
          {
           "who": "Mikayla",
           "text": "Siap, Bu. Tangan bersih, celemek siap, pensil siap."
          },
          {
           "who": "Chevyta",
           "text": "Bagus. Koki yang rapi itu setengah resep."
          }
         ],
         "flag": "z04_siap_dapur"
        },
        {
         "text": "Langsung membuka semua bahan sekaligus",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "fokus": -3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Meja dapur langsung penuh seperti pasar kecil. Wortel menggelinding, kol mengambil tempat paling besar, dan Mikayla kehilangan pensilnya di antara kentang."
          },
          {
           "who": "Chevyta",
           "text": "Satu-satu, Kayla. Dapur bukan barisan yang harus keluar semua."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Pensilku di mana ya?"
          }
         ]
        },
        {
         "text": "Menunggu Ibu menyiapkan semuanya",
         "arah": "abaikan",
         "effects": {
          "motivasi": -3,
          "ibu": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ibu siapkan dulu, aku nanti bagian serunya."
          },
          {
           "who": "Chevyta",
           "text": "Resep penuh itu termasuk bagian tidak serunya. Itu perjanjiannya tadi."
          },
          {
           "who": "narasi",
           "text": "Mikayla menghela napas lalu mengambil celemeknya. Perjanjian Minggu pagi ternyata mengikat."
          }
         ]
        }
       ]
      }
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Bahan-bahan berbaris di meja: wortel oranye, kentang yang masih ada tanahnya sedikit, kol, buncis, potongan ayam, bawang putih, dan merica. Mikayla menuliskannya satu-satu, lengkap dengan jumlah yang disebutkan Ibu."
     },
     {
      "who": "Mikayla",
      "text": "Bu, garamnya secukupnya itu berapa? Di resep orang selalu secukupnya. Secukupnya siapa?"
     },
     {
      "who": "Chevyta",
      "text": "Secukupnya lidah yang makan. Makanya nanti kita cicipi pelan-pelan. Garam bisa ditambah, tidak bisa diambil lagi."
     },
     {
      "who": "Mikayla",
      "text": "Kayak kata-kata. Kalau sudah keluar tidak bisa ditarik."
     },
     {
      "who": "Chevyta",
      "text": "Nah, kamu dapat pelajaran dapur pertama."
     },
     {
      "who": "narasi",
      "text": "Chevyta menunjukkan cara membagi pekerjaan: ayam dan bawang urusan Ibu, sayur dicuci Mikayla, kentang dikupas dengan pengupas sambil diawasi, dan kompor hanya dinyalakan orang dewasa."
     },
     {
      "who": "Mikayla",
      "text": "Aku boleh aduk supnya?"
     },
     {
      "who": "Chevyta",
      "text": "Boleh, pakai sendok panjang, berdiri di samping, bukan di atas panci. Uap panas itu tidak kelihatan galak, tapi galak."
     },
     {
      "who": "narasi",
      "text": "Mikayla menulis aturan-aturan itu di pinggir halaman resepnya. Tangannya yang biasanya menulis koreksi tari sekarang menulis jangan dekat-dekat uap, dan rasanya sama pentingnya."
     },
     {
      "who": "narasi",
      "text": "Di luar jendela, tetangga menyiram tanaman dan radio kecil seseorang memutar lagu lama. Minggu pagi berjalan pelan, dan dapur mereka punya rencana yang tidak terburu-buru."
     },
     {
      "who": "Chevyta",
      "text": "Urutan pertama apa, Koki?"
     },
     {
      "who": "Mikayla",
      "text": "Cuci sayur. Terus potong-potong sama Ibu. Ayam direbus dulu biar kaldunya keluar. Aku hafal urutan besarnya."
     },
     {
      "who": "narasi",
      "text": "Ayamnya dicuci dan disiapkan Ibu di mangkuk terpisah, jauh dari sayuran. Ibu menjelaskan bahan mentah dan sayur bersih tidak boleh campur aduk, dan Mikayla menulisnya dengan huruf besar karena kedengarannya seperti aturan yang tidak boleh dilanggar."
     },
     {
      "who": "Mikayla",
      "text": "Kayak sepatu latihan dan sepatu sekolah ya, Bu. Ada tempatnya masing-masing."
     },
     {
      "who": "Chevyta",
      "text": "Persis. Dapur yang rapi itu dapur yang aman."
     },
     {
      "choice": {
       "prompt": "Sayur-sayuran menunggu di wastafel.",
       "options": [
        {
         "text": "Mencucinya satu-satu sampai airnya jernih",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mental": 3,
          "ibu": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Air cucian pertama keruh, kedua lebih jernih, ketiga bersih. Mikayla merasa puas dengan cara yang sederhana: kotoran memang bisa pergi kalau sabar."
          },
          {
           "who": "Mikayla",
           "text": "Bu, wortelnya sekarang oranye beneran."
          },
          {
           "who": "Chevyta",
           "text": "Tadi juga oranye, cuma pakai bedak tanah."
          }
         ],
         "flag": "z04_cuci_sayur"
        },
        {
         "text": "Membilasnya cepat-cepat asal basah",
         "arah": "abaikan",
         "effects": {
          "fokus": -3,
          "ibu": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ibu mengangkat satu kentang dan menunjukkan tanah yang masih menempel di lekukannya. Mikayla mengambil kembali kentang itu tanpa protes banyak."
          },
          {
           "who": "Chevyta",
           "text": "Sup kita bukan sup tanah, Kayla."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Ulangi."
          }
         ]
        },
        {
         "text": "Menyemprot air terlalu kencang sampai dapur basah",
         "arah": "paksa",
         "effects": {
          "mood": 3,
          "stres": 2,
          "fisik": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Cipratan air kena celemek, lantai, dan sedikit ke buku resep. Judul resepnya sekarang punya bintik-bintik seperti hujan."
          },
          {
           "who": "Mikayla",
           "text": "Resepnya basah sedikit, Bu. Tapi masih terbaca."
          },
          {
           "who": "Chevyta",
           "text": "Koki juga basah. Pelan-pelan saja airnya."
          }
         ]
        }
       ]
      }
     }
    ]
   },
   {
    "bg": "kebun",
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
      "text": "Di belakang rumah, pot-pot kecil berderet di tempat yang kena matahari pagi: seledri, daun bawang, cabai yang buahnya masih hijau, dan satu pot kemangi yang baunya keluar kalau daunnya disentuh."
     },
     {
      "who": "Mikayla",
      "text": "Bu, seledrinya ambil berapa? Jangan sampai potnya botak."
     },
     {
      "who": "Chevyta",
      "text": "Beberapa tangkai saja. Potong dari luar, yang tengah biarkan tumbuh. Tanaman itu seperti tabungan, jangan diambil semua."
     },
     {
      "who": "narasi",
      "text": "Mikayla berjongkok di depan pot seledri dengan gunting kecil. Daun-daunnya hijau dan rapi, dan ia tiba-tiba merasa harus minta izin dulu pada tanamannya."
     },
     {
      "who": "Mikayla",
      "text": "Permisi ya, buat sup. Nanti aku siram lagi."
     },
     {
      "who": "Chevyta",
      "text": "Tanaman yang diajak bicara biasanya tumbuh lebih senang. Ibu tidak punya buktinya, tapi Ibu percaya."
     },
     {
      "who": "narasi",
      "text": "Tanah di pot itu lembap dan bau hujan kemarin. Ada cacing kecil yang cepat-cepat bersembunyi waktu Mikayla menggeser potnya, dan ia memutuskan cacing itu pegawai kebun yang tidak boleh diganggu."
     },
     {
      "minigame": "berkebun",
      "title": "Memetik Seledri dan Daun Bawang",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Daun bawang dipotong seperlunya, seledri beberapa tangkai. Mikayla membawanya dengan dua tangan seperti membawa buket kecil yang bisa dimakan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau kita tanam wortel juga bisa? Biar supnya dari kebun semua."
     },
     {
      "who": "Chevyta",
      "text": "Wortel butuh tanah dalam dan waktu lama. Pot kita kecil. Tapi cabai dan daun-daunan ini sudah membantu banyak."
     },
     {
      "who": "narasi",
      "text": "Ia menatap pot-pot itu sekali lagi. Kebun kecil di belakang rumah ternyata ikut bekerja untuk makan siang mereka, diam-diam, setiap hari."
     },
     {
      "who": "narasi",
      "text": "Seekor kupu-kupu kecil hinggap di pot kemangi, lalu pergi lagi waktu Mikayla bergerak. Ia menatap pot-pot itu dan sadar kebun belakang bukan cuma tempat mengambil daun; ada yang tinggal dan mampir di sana setiap hari tanpa pernah ia perhatikan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kebun kita kecil tapi tamunya banyak ya."
     },
     {
      "who": "Chevyta",
      "text": "Yang rajin disiram memang banyak yang mampir."
     },
     {
      "choice": {
       "prompt": "Sebelum masuk, Mikayla melihat tanah pot yang mulai kering di pinggir.",
       "options": [
        {
         "text": "Menyiramnya seperlunya, tidak sampai banjir",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "mood": 4,
          "fokus": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Airnya turun pelan dan tanahnya berubah warna jadi cokelat tua. Mikayla berhenti sebelum airnya meluap."
          },
          {
           "who": "Mikayla",
           "text": "Cukup. Tanaman juga tidak suka dipaksa minum."
          },
          {
           "who": "Chevyta",
           "text": "Kamu belajar banyak dari pot kecil hari ini."
          }
         ],
         "flag": "z04_siram_pot"
        },
        {
         "text": "Menyiram sampai airnya tumpah ke lantai",
         "arah": "paksa",
         "effects": {
          "mood": 2,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Air cokelat mengalir ke lantai belakang. Ibu mengambil lap tanpa marah, tetapi Mikayla tahu lap itu sekarang tugasnya."
          },
          {
           "who": "Mikayla",
           "text": "Aku yang lap, Bu. Itu banjir buatanku."
          },
          {
           "who": "Chevyta",
           "text": "Bagus. Koki yang tanggung jawab."
          }
         ]
        },
        {
         "text": "Membiarkannya, nanti saja",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Nanti saja siramnya."
          },
          {
           "who": "Chevyta",
           "text": "Nanti itu sering lupa, Kayla. Tanaman tidak bisa ambil air sendiri."
          },
          {
           "who": "narasi",
           "text": "Ia akhirnya menyiram juga, walaupun dengan wajah anak yang kalah oleh pot seledri."
          }
         ]
        }
       ]
      }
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Kembali di dapur, ayam sudah direbus Ibu dengan bawang putih dan sedikit merica. Bau kaldunya pelan-pelan mengisi ruangan, bau yang membuat rumah terasa seperti hari Minggu sungguhan."
     },
     {
      "who": "narasi",
      "text": "Di meja, kentang menunggu dikupas. Mikayla memegang pengupas dengan cara yang diajarkan Ibu: jari jauh dari mata pisau kecilnya, gerakan menjauh dari badan, pelan saja."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kentang ini bentuknya kayak hati. Sayang dikupas."
     },
     {
      "who": "Chevyta",
      "text": "Kentang bentuk hati juga enak jadi perkedel. Kupas pelan-pelan, jangan sampai jarimu ikut dikupas."
     },
     {
      "who": "narasi",
      "text": "Kulit kentang jatuh tipis-tipis ke mangkuk. Pekerjaannya lambat, dan Mikayla yang biasanya tidak sabar menemukan bahwa lambat yang ada hasilnya itu tidak membosankan. Setiap kentang selesai, mangkuknya bertambah."
     },
     {
      "who": "Mikayla",
      "text": "Di sanggar, Kak Lia juga bilang pelan dulu baru cepat. Ternyata kentang juga begitu."
     },
     {
      "who": "Chevyta",
      "text": "Hampir semua yang bagus begitu, Kayla. Yang cepat dari awal biasanya mengulang dari awal juga."
     },
     {
      "who": "narasi",
      "text": "Chevyta memotong wortel dan kol dengan pisau besar, potongannya rata seperti penggaris. Mikayla menonton sesekali, mengagumi kecepatan yang datang dari tahun-tahun latihan yang tidak pernah diumumkan."
     },
     {
      "who": "Mikayla",
      "text": "Ibu dulu belajar masak dari siapa?"
     },
     {
      "who": "Chevyta",
      "text": "Dari dapur rumah, dari salah-salah, dari orang-orang yang sabar mengajari. Sama seperti kamu sekarang."
     },
     {
      "who": "narasi",
      "text": "Jawaban Ibu tidak panjang, tetapi Mikayla menyimpannya. Ternyata Ibu juga pernah jadi anak yang mengupas kentang pelan-pelan dan bertanya banyak."
     },
     {
      "minigame": "resep-bertahap",
      "title": "Sup dan Perkedel, Tahap demi Tahap",
      "difficulty": 2
     },
     {
      "who": "narasi",
      "text": "Buku resepnya mulai penuh coretan kecil: panah dari bahan ke urutan, bintang di samping kata kaldu, dan gambar kentang bentuk hati di pinggir halaman. Mikayla menatapnya dan merasa halaman itu mulai mirip halaman koreksi tarinya, ramai tetapi ia paham semua."
     },
     {
      "who": "Chevyta",
      "text": "Catatanmu hidup, Kayla. Itu bagus."
     },
     {
      "choice": {
       "prompt": "Kentang terakhir masih menunggu dan tangan Mikayla mulai pegal.",
       "options": [
        {
         "text": "Istirahat sebentar, lalu menyelesaikannya",
         "arah": "sehat",
         "effects": {
          "fisik": 3,
          "mental": 4,
          "fokus": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia menggerakkan jari-jarinya, minum air, lalu kembali. Kentang terakhir selesai lebih rapi dari yang pertama."
          },
          {
           "who": "Mikayla",
           "text": "Ternyata istirahat itu bagian dari resep juga ya, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Bagian dari semua resep, Kayla. Termasuk tari."
          }
         ],
         "flag": "z04_istirahat_tangan"
        },
        {
         "text": "Memaksa cepat sampai pengupasnya meleset",
         "arah": "paksa",
         "effects": {
          "fisik": -3,
          "stres": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pengupasnya meleset ke talenan, tidak kena jari, tetapi bunyinya membuat mereka berdua berhenti. Ibu memegang tangan Mikayla sebentar."
          },
          {
           "who": "Chevyta",
           "text": "Pelan. Kentangnya tidak lari."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Aku yang lari tadi."
          }
         ]
        },
        {
         "text": "Menyerahkan sisanya ke Ibu",
         "arah": "abaikan",
         "effects": {
          "motivasi": -3,
          "mental": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, yang terakhir Ibu saja."
          },
          {
           "who": "Chevyta",
           "text": "Resep penuh, Kayla. Ibu temani, tapi tanganmu yang selesaikan."
          },
          {
           "who": "narasi",
           "text": "Ia menyelesaikannya juga, dengan helaan napas yang panjang di awal dan senyum kecil di akhir."
          }
         ]
        }
       ]
      }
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Bawang adalah bagian yang tidak Mikayla duga. Ibu yang mengirisnya, tetapi matanya yang ikut pedih dari seberang meja, seolah bawang itu punya jangkauan yang tidak sopan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, aku menangis tapi aku tidak sedih. Bawangnya jahat."
     },
     {
      "who": "Chevyta",
      "text": "Bawang tidak jahat, dia cuma kuat. Mundur sedikit, kedip-kedip, jangan kucek mata pakai tangan yang habis pegang sayur."
     },
     {
      "who": "narasi",
      "text": "Mikayla mundur sampai dekat kulkas, mengedip seperti lampu. Dari sana ia menonton Ibu menumis bawang sampai harum, dan bau harum itu membayar semua air mata tadi."
     },
     {
      "who": "Mikayla",
      "text": "Sekarang baunya enak. Bawang itu kayak latihan: awalnya bikin nangis, akhirnya enak."
     },
     {
      "who": "Chevyta",
      "text": "Jangan tulis itu di resep. Nanti orang bingung."
     },
     {
      "who": "Mikayla",
      "text": "Aku tulis kecil di pinggir. Catatan koki."
     },
     {
      "who": "narasi",
      "text": "Sayuran masuk ke panci sesuai urutan kerasnya: wortel dan kentang sup lebih dulu, kol dan buncis belakangan supaya tidak lembek. Mikayla mencatat urutan itu dengan nomor, seperti hitungan tari."
     },
     {
      "who": "narasi",
      "text": "Ia mengaduk sup dengan sendok panjang, berdiri di samping panci seperti yang diajarkan. Uapnya naik membawa bau kaldu, dan ia tidak mencondongkan wajahnya ke sana walaupun ingin."
     },
     {
      "who": "Chevyta",
      "text": "Lihat warnanya. Sup yang sayurnya masih berwarna itu sup yang tidak ditinggal."
     },
     {
      "who": "Mikayla",
      "text": "Oranye, hijau, putih. Kayak formasi, Bu. Semua punya tempat."
     },
     {
      "who": "narasi",
      "text": "Di kompor sebelah, kentang perkedel dikukus Ibu sampai empuk. Dapur mereka sekarang punya dua pekerjaan sekaligus, dan Mikayla mulai paham kenapa Ibu selalu kelihatan sibuk walaupun katanya cuma masak sederhana."
     },
     {
      "who": "narasi",
      "text": "Dari jendela dapur terdengar anak-anak tetangga main sepeda dan seseorang menyapu halaman. Sup di panci bergolak pelan, dan Mikayla belajar bunyi masakan yang sedang baik-baik saja: tidak terlalu ramai, tidak diam sama sekali."
     },
     {
      "who": "Mikayla",
      "text": "Bu, supnya bunyi pelan. Itu tandanya dia senang?"
     },
     {
      "who": "Chevyta",
      "text": "Tandanya apinya pas. Kalau terlalu ramai, apinya kebesaran."
     },
     {
      "choice": {
       "prompt": "Supnya harus menunggu, dan menunggu adalah bagian tersulit.",
       "options": [
        {
         "text": "Menyiapkan bumbu perkedel sambil menunggu",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mental": 3,
          "ibu": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Bawang goreng, seledri cincang, garam, merica. Mikayla menyusunnya di piring kecil seperti menyiapkan properti sebelum tampil."
          },
          {
           "who": "Mikayla",
           "text": "Menunggu sambil siap-siap ternyata tidak lama."
          },
          {
           "who": "Chevyta",
           "text": "Itu rahasia dapur dan sanggar, Kayla."
          }
         ],
         "flag": "z04_tunggu_produktif"
        },
        {
         "text": "Membuka tutup panci tiap sebentar",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Setiap tutupnya dibuka, uapnya kabur dan supnya harus mulai panas lagi. Ibu akhirnya memegang tutup itu dengan tatapan."
          },
          {
           "who": "Chevyta",
           "text": "Supnya tidak akan matang lebih cepat karena ditonton."
          },
          {
           "who": "Mikayla",
           "text": "Aku cuma mau pastikan dia kerja, Bu."
          }
         ]
        },
        {
         "text": "Pergi ke kamar dan lupa dapur",
         "arah": "abaikan",
         "effects": {
          "ibu": -3,
          "fokus": -3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia baru sampai pintu kamar ketika Ibu memanggil. Perjanjian resep penuh itu ternyata punya ingatan yang baik."
          },
          {
           "who": "Chevyta",
           "text": "Koki tidak meninggalkan panci, Kayla."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Aku kembali. Pancinya kangen aku."
          }
         ]
        }
       ]
      }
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
      "text": "Kentang kukus yang masih hangat dihaluskan di mangkuk besar. Ibu yang memegang mangkuknya, Mikayla yang menumbuk pelan-pelan sampai kentangnya lembut tetapi tidak sampai jadi bubur."
     },
     {
      "who": "Mikayla",
      "text": "Bu, ini enak. Kayak main tanah liat tapi bisa dimakan."
     },
     {
      "who": "Chevyta",
      "text": "Jangan dimakan dulu. Itu belum dibumbui, rasanya seperti kentang yang belum bangun."
     },
     {
      "who": "narasi",
      "text": "Bumbu masuk satu-satu: bawang goreng yang harum, seledri cincang dari pot belakang, garam, merica. Mikayla mencampur dengan sendok, lalu dengan tangan bersih karena kata Ibu tangan lebih tahu."
     },
     {
      "who": "Mikayla",
      "text": "Seledri ini tadi aku yang petik. Sekarang dia di perkedel. Cepat juga perjalananmu."
     },
     {
      "who": "Chevyta",
      "text": "Dari pot ke piring. Itu perjalanan paling pendek dan paling enak."
     },
     {
      "who": "narasi",
      "text": "Membentuk perkedel ternyata soal rasa juga. Yang pertama terlalu besar, yang kedua terlalu pipih, yang ketiga mulai mirip perkedel yang biasa ia makan. Mikayla berbaris membuatnya di piring seperti barisan kecil yang belum kompak."
     },
     {
      "who": "Mikayla",
      "text": "Yang besar ini buat siapa, Bu?"
     },
     {
      "who": "Chevyta",
      "text": "Yang besar biasanya buat yang membuatnya. Tapi gorengnya lebih lama, jangan sampai luarnya cokelat dalamnya masih tidur."
     },
     {
      "who": "narasi",
      "text": "Telur kocok disiapkan untuk celupan. Ibu menjelaskan minyak panas adalah urusan orang dewasa, dan Mikayla bertugas menyerahkan piring dari jarak aman, tugas yang ia terima dengan sangat serius."
     },
     {
      "who": "narasi",
      "text": "Karena tadi ia beristirahat waktu tangannya pegal, sekarang tangannya masih enak dipakai membentuk. Pelajaran kecil itu ia catat juga di pinggir resep.",
      "jika": "z04_istirahat_tangan"
     },
     {
      "who": "narasi",
      "text": "Ibu mencicipi sedikit adonan perkedel yang sudah dibumbui dari ujung sendok, lalu mengangguk. Mikayla yang dari tadi menahan napas akhirnya bernapas lagi; ternyata menunggu penilaian Ibu soal adonan sama deg-degannya dengan menunggu koreksi Kak Lia."
     },
     {
      "who": "Chevyta",
      "text": "Pas. Tanganmu tahu takaran juga ternyata."
     },
     {
      "who": "Mikayla",
      "text": "Tanganku belajar dari Ibu. Dia cuma meniru."
     },
     {
      "choice": {
       "prompt": "Barisan perkedel itu bentuknya tidak sama besar.",
       "options": [
        {
         "text": "Merapikannya seperlunya tanpa mengulang semua",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fokus": 3,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Yang terlalu besar dikecilkan sedikit, yang pipih ditebalkan. Sisanya dibiarkan; perkedel rumahan memang punya kepribadian."
          },
          {
           "who": "Mikayla",
           "text": "Tidak sama persis, tapi satu keluarga."
          },
          {
           "who": "Chevyta",
           "text": "Itu perkedel yang jujur."
          }
         ],
         "flag": "z04_perkedel_rapi"
        },
        {
         "text": "Mengulang semuanya sampai sama persis",
         "arah": "paksa",
         "effects": {
          "stres": 4,
          "stamina": -3,
          "motivasi": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Adonannya makin lama makin lemas di tangan yang terus membentuk. Ibu akhirnya menghentikan proyek kesempurnaan itu."
          },
          {
           "who": "Chevyta",
           "text": "Perkedel bukan barisan lomba, Kayla. Yang penting matang dan enak."
          },
          {
           "who": "Mikayla",
           "text": "Iya, Bu. Tanganku juga sudah protes."
          }
         ]
        },
        {
         "text": "Membiarkannya berantakan sekali",
         "arah": "abaikan",
         "effects": {
          "fokus": -2,
          "mood": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ada yang bulat, ada yang lonjong, ada satu yang bentuknya seperti pulau. Ibu menatap piring itu lama."
          },
          {
           "who": "Chevyta",
           "text": "Yang pulau itu nanti kamu yang makan."
          },
          {
           "who": "Mikayla",
           "text": "Siap. Pulau perkedel punyaku."
          }
         ]
        }
       ]
      }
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Minyak di wajan mulai panas dan Ibu mengambil alih kompor. Mikayla berdiri di tempat aman yang sudah ditentukan, cukup dekat untuk melihat, cukup jauh dari cipratan."
     },
     {
      "who": "narasi",
      "text": "Perkedel pertama masuk dengan bunyi desis yang meriah. Telurnya mengembang di pinggir, dan bau gurihnya langsung bersaing dengan bau sup di panci sebelah."
     },
     {
      "who": "Mikayla",
      "text": "Bu, bunyinya kayak tepuk tangan kecil."
     },
     {
      "who": "Chevyta",
      "text": "Minyak panas memang ramai. Makanya tidak boleh dekat-dekat. Yang ramai belum tentu aman."
     },
     {
      "who": "narasi",
      "text": "Mikayla mencatat waktu di buku resepnya: perkedel dibalik sekali saja, jangan diutak-atik. Ia menahan diri untuk tidak meminta Ibu membaliknya lebih cepat."
     },
     {
      "who": "Mikayla",
      "text": "Kalau dibalik terlalu cepat hancur ya, Bu?"
     },
     {
      "who": "Chevyta",
      "text": "Iya. Dia butuh waktu buat jadi kuat dulu. Sama seperti gerakan yang baru kamu pelajari, jangan langsung dipaksa cepat."
     },
     {
      "who": "narasi",
      "text": "Satu-satu perkedel itu keluar cokelat keemasan dan ditiriskan di atas kertas. Yang bentuknya pulau tadi ternyata paling renyah pinggirnya, dan Mikayla merasa menang sedikit."
     },
     {
      "who": "narasi",
      "text": "Di panci sebelah, supnya sudah matang. Ibu mematikan kompor dan membiarkan sup itu diam sebentar, karena kata Ibu makanan juga perlu napas sebelum disajikan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, aku lapar beneran sekarang. Masak itu bikin lapar dua kali: capeknya sama baunya."
     },
     {
      "who": "Chevyta",
      "text": "Itu tanda masakannya benar. Sebentar lagi kita makan."
     },
     {
      "who": "narasi",
      "text": "Mikayla menata meja tanpa disuruh: dua piring, dua mangkuk, sendok, gelas air. Ia menaruh buku resepnya jauh dari meja makan supaya tidak kena sup, pelajaran dari cipratan tadi pagi."
     },
     {
      "who": "narasi",
      "text": "Nasi di penanak sudah matang dan bunyinya klik kecil yang Mikayla hafal. Ia membuka tutupnya hati-hati menjauhi uap, seperti yang diajarkan, dan mengaduk nasi itu pelan-pelan supaya tidak menggumpal."
     },
     {
      "who": "Mikayla",
      "text": "Nasinya siap, supnya siap, perkedelnya hampir. Semua barisan lengkap, Bu."
     },
     {
      "choice": {
       "prompt": "Perkedel terakhir masih di wajan dan perut Mikayla berbunyi.",
       "options": [
        {
         "text": "Menunggu sampai semua selesai dan meja siap",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "ibu": 3,
          "kenyang": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia menahan diri dengan cara merapikan sendok yang sebenarnya sudah rapi. Ketika piring perkedel akhirnya ke meja, rasanya seperti tirai dibuka."
          },
          {
           "who": "Mikayla",
           "text": "Lengkap. Sup, perkedel, nasi. Resep pertamaku jadi beneran."
          },
          {
           "who": "Chevyta",
           "text": "Jadi. Dan dapurnya masih berdiri."
          }
         ],
         "flag": "z04_tunggu_makan"
        },
        {
         "text": "Mencicipi perkedel panas langsung dari piring",
         "arah": "paksa",
         "effects": {
          "fisik": -3,
          "mood": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Lidahnya kepanasan sedikit dan ia kipas-kipas mulutnya dengan tangan. Ibu menyodorkan air tanpa ceramah panjang."
          },
          {
           "who": "Chevyta",
           "text": "Panas itu juga bagian resep, Kayla. Tunggu sebentar."
          },
          {
           "who": "Mikayla",
           "text": "Enak, Bu. Panas, tapi enak."
          }
         ]
        },
        {
         "text": "Mengeluh lapar sampai Ibu buru-buru",
         "arah": "konflik",
         "effects": {
          "mood": -3,
          "ibu": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, lama. Aku lapar banget."
          },
          {
           "who": "Chevyta",
           "text": "Ibu juga lapar, Kayla. Mengeluh tidak membuat minyak lebih cepat."
          },
          {
           "who": "narasi",
           "text": "Mikayla diam dan merapikan meja. Ternyata menunggu sambil bekerja memang lebih ringan."
          }
         ]
        }
       ]
      }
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
      "text": "Sebelum makan, ada momen kecil yang Mikayla tunggu sejak pagi: mencicipi sup untuk menentukan garamnya. Ibu menyendokkan sedikit ke sendok kecil, meniupnya, lalu memberikannya."
     },
     {
      "who": "Chevyta",
      "text": "Koki yang cicipi. Kurang apa?"
     },
     {
      "who": "narasi",
      "text": "Mikayla mencicipi pelan-pelan dengan wajah sangat serius, seperti juri yang tidak mau salah. Kaldunya gurih, sayurnya manis sedikit, tetapi ada yang kurang berani."
     },
     {
      "who": "Mikayla",
      "text": "Kurang garam sedikit. Sedikit saja. Jangan banyak, nanti tidak bisa diambil lagi."
     },
     {
      "who": "Chevyta",
      "text": "Kamu ingat pelajarannya. Tambah sejumput, aduk, cicipi lagi."
     },
     {
      "who": "narasi",
      "text": "Sejumput garam itu mengubah supnya dari enak menjadi pas. Mikayla menatap panci itu dengan kagum; benda sekecil itu, di waktu yang tepat, bisa mengubah semuanya."
     },
     {
      "who": "Mikayla",
      "text": "Bu, di tari juga begitu ya? Koreksi kecil bisa mengubah gerakan."
     },
     {
      "who": "Chevyta",
      "text": "Iya. Makanya Kak Lia rinci. Dia sedang menambahkan garam sejumput-sejumput ke gerakanmu."
     },
     {
      "who": "narasi",
      "text": "Mereka makan di meja dapur dengan jendela terbuka. Supnya hangat, perkedelnya gurih, dan nasi putihnya jadi penengah yang baik. Mikayla makan pelan-pelan karena ia tahu cerita setiap bahan di piringnya."
     },
     {
      "who": "Mikayla",
      "text": "Wortel ini aku yang cuci. Seledrinya aku petik. Kentangnya aku kupas. Bu, aku kenal semua makanan aku hari ini."
     },
     {
      "who": "Chevyta",
      "text": "Itu rasanya masak sendiri. Capeknya ikut, senangnya juga ikut."
     },
     {
      "who": "narasi",
      "text": "Chevyta menambah sup ke mangkuknya sendiri, dan Mikayla memperhatikan itu seperti melihat nilai ujian yang bagus. Ibu tambah berarti masakannya diterima."
     },
     {
      "choice": {
       "prompt": "Di tengah makan, Mikayla memikirkan resep pertamanya itu.",
       "options": [
        {
         "text": "Menulis hasil dan koreksinya di buku resep",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "mental": 4,
          "ibu": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Sesudah makan ia menulis: garam sejumput terakhir itu penting, perkedel jangan dibalik cepat-cepat, bawang bikin nangis tapi harum. Catatan koki yang jujur."
          },
          {
           "who": "Mikayla",
           "text": "Besok-besok kalau aku masak lagi, aku tidak mulai dari nol."
          },
          {
           "who": "Chevyta",
           "text": "Itu gunanya catatan. Di sanggar juga begitu, kan?"
          }
         ],
         "flag": "z04_catatan_resep"
        },
        {
         "text": "Menganggap dirinya sudah bisa semua masakan",
         "arah": "paksa",
         "effects": {
          "motivasi": 3,
          "mental": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Minggu depan aku masak yang lebih susah. Yang ada santannya."
          },
          {
           "who": "Chevyta",
           "text": "Pelan-pelan, Koki. Satu resep jadi bukan berarti semua dapur takluk."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk, walaupun di kepalanya ia sudah memakai topi koki yang tinggi."
          }
         ]
        },
        {
         "text": "Tidak mencatat apa-apa, merasa akan ingat",
         "arah": "abaikan",
         "effects": {
          "fokus": -3,
          "mental": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku ingat kok semua."
          },
          {
           "who": "Chevyta",
           "text": "Ingatan anak yang habis makan enak itu suka percaya diri. Tulis saja sedikit."
          },
          {
           "who": "narasi",
           "text": "Ia menulis juga akhirnya, tiga baris, karena Ibu benar soal ingatan."
          }
         ]
        }
       ]
      }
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
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Bagian yang tidak ada di foto masakan mana pun akhirnya datang: cucian. Panci sup, wajan, mangkuk adonan, talenan, dan piring-piring kecil yang tadi kelihatan tidak sebanyak ini."
     },
     {
      "who": "Mikayla",
      "text": "Bu, tadi bahan-bahannya sedikit. Kenapa cucianya banyak?"
     },
     {
      "who": "Chevyta",
      "text": "Itu misteri dapur sedunia. Yang masak juga yang bereskan, itu perjanjiannya."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengikat celemeknya lebih kencang dan mulai dari yang paling mudah: gelas dan sendok. Ibu mengurus wajan berminyak, dan mereka bekerja berdampingan tanpa banyak bicara."
     },
     {
      "who": "narasi",
      "text": "Air sabun dan bunyi piring ternyata menenangkan. Di luar, siang Minggu mulai panas, dan kipas angin dapur berputar dengan bunyi yang sudah seperti anggota keluarga."
     },
     {
      "who": "Mikayla",
      "text": "Bu, capeknya masak itu beda ya sama capek latihan."
     },
     {
      "who": "Chevyta",
      "text": "Bedanya apa menurutmu?"
     },
     {
      "who": "Mikayla",
      "text": "Latihan capeknya di kaki. Masak capeknya di tangan sama di kepala, karena mikir urutan terus."
     },
     {
      "who": "Chevyta",
      "text": "Makanya orang yang masak buat keluarga itu kerja beneran, Kayla. Bukan cuma ada makanan tiba-tiba di meja."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap Ibu yang sedang membilas wajan. Selama ini makanan memang seperti muncul sendiri di meja, dan hari ini ia melihat seluruh jalan di belakangnya."
     },
     {
      "who": "Mikayla",
      "text": "Makasih ya, Bu. Buat semua sup yang dulu-dulu juga."
     },
     {
      "who": "Chevyta",
      "text": "Sama-sama. Sekarang kamu tahu sup itu tidak jatuh dari langit."
     },
     {
      "who": "narasi",
      "text": "Lap dapur digantung, lantai yang kena cipratan dilap, dan sisa sayur masuk kulkas dengan rapi. Mikayla melihat dapur yang bersih itu dan mengerti kenapa Ibu selalu membereskan sebelum duduk: dapur yang selesai membuat kepala ikut selesai."
     },
     {
      "who": "Chevyta",
      "text": "Lihat? Besok pagi kita masuk dapur yang enak."
     },
     {
      "choice": {
       "prompt": "Cucian tinggal panci besar terakhir.",
       "options": [
        {
         "text": "Menyelesaikannya bersama Ibu sampai dapur bersih",
         "arah": "sehat",
         "effects": {
          "ibu": 5,
          "mental": 4,
          "mood": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Panci itu digosok, dibilas, dan ditiriskan. Dapur kembali seperti pagi tadi, hanya baunya lebih enak."
          },
          {
           "who": "Mikayla",
           "text": "Bersih. Kayak tidak habis apa-apa, padahal habis banyak."
          },
          {
           "who": "Chevyta",
           "text": "Itu dapur yang baik, Kayla."
          }
         ],
         "flag": "z04_dapur_bersih"
        },
        {
         "text": "Meninggalkan panci itu untuk nanti",
         "arah": "abaikan",
         "effects": {
          "ibu": -3,
          "stres": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Pancinya nanti saja ya, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Nanti pancinya makin susah, dan Ibu yang akan mengerjakannya. Itu bukan perjanjian kita."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengambil spons lagi. Panci besar itu ternyata tidak selama yang ia takutkan."
          }
         ]
        },
        {
         "text": "Menggosok terlalu keras sampai airnya muncrat",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "mood": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Celemeknya basah untuk kedua kalinya hari ini. Ibu menatapnya dan menggeleng sambil tersenyum."
          },
          {
           "who": "Chevyta",
           "text": "Kamu dan air memang punya hubungan yang ramai."
          },
          {
           "who": "Mikayla",
           "text": "Dapurnya bersih, Bu. Kokinya yang basah."
          }
         ]
        }
       ]
      }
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
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sore harinya, buku catatan Mikayla terbuka di halaman resep. Di samping koreksi tari yang rinci, sekarang ada sup sayur dan perkedel kentang dengan gambar panci yang tutupnya miring."
     },
     {
      "who": "narasi",
      "text": "Ia membaca ulang catatannya: cuci sampai jernih, urutan sayur dari yang keras, garam sejumput, jangan balik perkedel cepat-cepat, istirahat itu bagian resep. Anehnya, semuanya juga terdengar seperti pelajaran sanggar."
     },
     {
      "who": "Mikayla",
      "text": "Bu, menurut Ibu aku bisa masak ini lagi sendiri nanti?"
     },
     {
      "who": "Chevyta",
      "text": "Dengan Ibu di dekatmu, bisa. Sendiri beneran nanti kalau sudah lebih besar. Kompor dan minyak panas tetap urusan orang dewasa dulu."
     },
     {
      "who": "Mikayla",
      "text": "Aku tidak buru-buru. Ditemani Ibu lebih enak, ada yang cicipi."
     },
     {
      "who": "narasi",
      "text": "Di kulkas masih ada sisa sup untuk malam, dan dua perkedel yang sengaja disimpan. Mikayla sudah mengumumkan perkedel bentuk pulau itu miliknya, dan Ibu tidak mengajukan keberatan."
     },
     {
      "who": "narasi",
      "text": "Karena tadi ia mencatat koreksi resepnya, halaman itu tidak cuma berisi bahan. Isinya pengalaman, dan pengalaman itu yang membuat resep bisa diulang.",
      "jika": "z04_catatan_resep"
     },
     {
      "who": "Chevyta",
      "text": "Besok sekolah dan latihan lagi. Badanmu sudah makan enak hari ini, itu bekal yang bagus."
     },
     {
      "who": "Mikayla",
      "text": "Aku masak bekalku sendiri. Walaupun bekalnya dimakan di rumah."
     },
     {
      "who": "narasi",
      "text": "Mikayla menutup buku catatannya dan menyandarkan kepala ke sofa. Minggu yang pelan ini tidak punya cermin, tidak ada hitungan, tetapi tangannya belajar banyak hal yang akan ia bawa ke sanggar besok."
     },
     {
      "who": "narasi",
      "text": "Di dapur, bau sup masih tinggal sedikit. Di pot belakang, seledri yang tadi dipetik sudah disiram dan sedang tumbuh lagi, pelan-pelan, seperti semua hal yang dirawat."
     },
     {
      "choice": {
       "prompt": "Malam Minggu itu, Mikayla menyiapkan besok dengan...",
       "options": [
        {
         "text": "Menyiapkan tas dan bekal, lalu tidur cukup",
         "arah": "sehat",
         "effects": {
          "tidur": 4,
          "fokus": 4,
          "kenyang": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tas sekolah rapi, tas latihan di pojok, botol minum dicuci. Dapur dan sanggar sama-sama mengajarkannya menyiapkan sebelum buru-buru."
          },
          {
           "who": "Mikayla",
           "text": "Bu, aku siap buat besok. Perutku juga siap."
          },
          {
           "who": "Chevyta",
           "text": "Itu persiapan paling lengkap, Kayla."
          }
         ],
         "flag": "z04_siap_besok"
        },
        {
         "text": "Berlatih gerakan baru sampai malam",
         "arah": "paksa",
         "effects": {
          "stamina": -4,
          "tidur": -3,
          "motivasi": 3
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tangannya yang habis mengupas kentang dan menggosok panci protes lebih dulu dari kakinya. Ia berhenti sebelum Ibu menegur."
          },
          {
           "who": "Mikayla",
           "text": "Besok saja di sanggar. Hari ini tanganku sudah kerja."
          },
          {
           "who": "Chevyta",
           "text": "Keputusan koki yang bijak."
          }
         ]
        },
        {
         "text": "Menunda semua persiapan sampai pagi",
         "arah": "abaikan",
         "effects": {
          "stres": 3,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Sofa terlalu nyaman dan Minggu terlalu pelan. Tasnya belum disiapkan, dan ia tahu besok pagi akan ramai."
          },
          {
           "who": "Mikayla",
           "text": "Besok pagi aku cepat, Bu."
          },
          {
           "who": "Chevyta",
           "text": "Ibu dengar itu tiap Minggu, Kayla."
          }
         ]
        }
       ]
      }
     }
    ]
   }
  ]
 }
];
