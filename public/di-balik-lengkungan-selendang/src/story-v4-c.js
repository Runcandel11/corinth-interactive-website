window.STORY_V4_C = [
 {
  "id": "z09",
  "insertAfterKey": "y09",
  "fase": "Kelas 5 SD",
  "title": "Pot Kecil di Ujung Teras",
  "subtitle": "Kelas 5 SD — hari-hari cedera di rumah, tanaman yang tidak bisa dipercepat, dan tangan yang menemukan pekerjaan baru",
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
      "text": "Hari keempat di rumah, Mikayla hafal bunyi rumahnya sendiri. Kipas berdecit setiap berputar ke kiri, kulkas mendengung lalu diam, dan di luar jendela ada burung yang selalu ribut tepat ketika ia baru saja berhasil tidak memikirkan sanggar."
     },
     {
      "who": "narasi",
      "text": "Buku cerita di pangkuannya terbuka di halaman yang sama sejak sarapan. Bukan bukunya yang membosankan. Matanya saja terus melompat ke kalender, menghitung hari yang sudah lewat lalu hari yang masih harus dilewati, seolah hitungan itu akan berubah kalau sering dilihat."
     },
     {
      "who": "Chevyta",
      "text": "Kayla, Ibu mau bereskan teras sebentar. Kamu mau ikut duduk di luar? Kursinya Ibu taruh dekat pintu, kamu tidak usah angkat apa-apa. Udara pagi lumayan enak sebelum panas."
     },
     {
      "who": "Mikayla",
      "text": "Duduk doang terus, Bu. Di kamar duduk, di dapur duduk, sekarang di teras juga duduk. Lama-lama aku jadi kursi sekalian."
     },
     {
      "who": "Chevyta",
      "text": "Kalau kamu jadi kursi, Ibu yang repot. Kursi di rumah ini tidak ada yang bisa menghabiskan sup dua mangkuk. Ayo, bawa bukunya juga boleh. Tidak ikut juga boleh, Ibu tidak maksa."
     },
     {
      "who": "narasi",
      "text": "Chevyta tidak berdiri menunggu jawaban seperti guru yang menagih PR. Ia mengambil sapu dan keluar lebih dulu, meninggalkan pintu terbuka. Dari kamar, Mikayla bisa mendengar suara sapu menyentuh lantai teras, teratur dan tidak terburu-buru."
     },
     {
      "choice": {
       "prompt": "Pintu kamar terbuka. Teras cuma beberapa langkah, tapi bangun berarti mengakui hari ini tetap berjalan tanpa latihan.",
       "options": [
        {
         "text": "Keluar ke teras dan bilang bosan itu yang paling berat",
         "arah": "sehat",
         "effects": {
          "ibu": 3,
          "mental": 2,
          "stres": -2
         },
         "flag": "z09_bosan_jujur",
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, yang paling nggak enak tuh bukan cuma sakitnya. Bosannya. Kayak semua orang jalan, aku disuruh nunggu di pinggir."
          },
          {
           "who": "Chevyta",
           "text": "Ibu dengar. Menunggu memang pekerjaan yang kelihatan gampang dari luar. Kita cari cara supaya hari-harimu tidak cuma berisi menunggu, ya."
          }
         ]
        },
        {
         "text": "Tetap di kamar dan menghitung kalender sekali lagi",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla menghitung lagi dari awal, memakai ujung kuku supaya tidak ada hari yang terlewat. Hasilnya sama persis. Kalender ternyata benda paling keras kepala di kamarnya."
          },
          {
           "who": "narasi",
           "text": "Lima belas menit kemudian ia tetap keluar, bukan karena bosannya kalah, melainkan karena bau tanah basah dari teras masuk lewat pintu dan terasa lebih menarik daripada angka."
          }
         ]
        },
        {
         "text": "Bilang mau membantu menyapu saja sekalian",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "ibu": -1,
          "stres": 2
         },
         "flag": "z09_minta_sapu",
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku sapu yang dekat pintu aja, Bu. Sebentar doang. Masa nyapu juga nggak boleh?"
          },
          {
           "who": "Chevyta",
           "text": "Hari ini belum. Bukan karena Ibu anggap kamu tidak bisa, tapi karena kita sudah janji ikut arahan sampai kontrol. Kamu boleh jadi mandor, itu jabatan penting."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di teras, kursi plastik biru sudah menghadap deretan pot. Ada cabai yang daunnya keriting, lidah buaya yang tampak tidak peduli pada siapa pun, dan satu pot tanah kosong yang belum ditanami apa-apa sejak lama."
     },
     {
      "who": "Mikayla",
      "text": "Yang kosong itu kenapa nggak dibuang aja, Bu? Tanahnya udah keras kayak kue gagal."
     },
     {
      "who": "Chevyta",
      "text": "Ibu selalu bilang nanti ditanami, lalu lupa. Mungkin memang menunggu orang yang punya waktu dan sedang bosan setengah mati."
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
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Chevyta membawa kotak bekas biskuit yang isinya bukan biskuit. Ada benih dalam amplop kecil, gunting, tali rafia, dan label tanaman dari stik es krim yang tulisannya sudah pudar kena matahari bertahun-tahun."
     },
     {
      "who": "Chevyta",
      "text": "Ini benih kangkung dari tetangga, ini cabai, yang ini Ibu lupa. Jangan pilih yang Ibu lupa, nanti tumbuhnya kejutan. Kangkung paling cepat kelihatan, cocok buat orang yang tidak sabaran."
     },
     {
      "who": "Mikayla",
      "text": "Aku nggak nggak-sabaran. Aku cuma suka kalau usaha kelihatan hasilnya. Latihan kan gitu, hari ini nggak bisa, minggu depan bisa."
     },
     {
      "who": "Chevyta",
      "text": "Tanaman juga begitu, cuma dia tidak mau diajak latihan tambahan malam-malam. Disiram dua kali lipat bukan berarti tumbuh dua kali lebih cepat. Malah bisa busuk."
     },
     {
      "who": "narasi",
      "text": "Mikayla memegang amplop benih kangkung dengan dua tangan. Isinya ringan sekali, hampir tidak terasa. Sulit dipercaya benda sekecil itu bisa jadi sayur yang nanti masuk wajan Ibu dan dimakan orang serumah."
     },
     {
      "who": "narasi",
      "text": "Chevyta melonggarkan tanah di pot dan menaruhnya di atas bangku kecil, sejajar pangkuan Mikayla, supaya ia tidak perlu membungkuk atau jongkok. Semua alat ditaruh dalam jangkauan tangan. Tidak ada yang perlu dikejar."
     },
     {
      "choice": {
       "prompt": "Amplop benih terbuka. Mikayla bisa menabur semuanya sekaligus, atau menanam dengan jarak seperti yang Ibu contohkan.",
       "options": [
        {
         "text": "Tanam berjarak dan sisakan benih untuk pot kedua",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fokus": 3,
          "mood": 2
         },
         "flag": "z09_benih_berjarak",
         "response": [
          {
           "who": "narasi",
           "text": "Ia membuat lubang kecil dengan ujung pensil, satu-satu, lalu menghitung jaraknya dengan jari. Pekerjaan itu lambat, tetapi untuk pertama kali dalam beberapa hari, lambat terasa seperti cara yang benar."
          },
          {
           "who": "Chevyta",
           "text": "Nah, begitu. Nanti kalau tumbuh, mereka tidak rebutan tempat. Yang sisa kita simpan, siapa tahu kamu ketagihan jadi petani teras."
          }
         ]
        },
        {
         "text": "Tabur banyak-banyak supaya cepat kelihatan ramai",
         "arah": "paksa",
         "effects": {
          "mental": -1,
          "stres": 2,
          "fokus": -1
         },
         "flag": "z09_benih_ramai",
         "response": [
          {
           "who": "narasi",
           "text": "Benih jatuh bergerombol di tengah pot seperti penonton yang berebut baris depan. Mikayla langsung menyesal, tetapi benih kecil yang sudah tercampur tanah tidak bisa dipanggil pulang."
          },
          {
           "who": "Chevyta",
           "text": "Tidak apa-apa, nanti kita pindahkan sebagian kalau sudah tumbuh. Tanaman pertama memang jarang rapi. Yang penting kita ingat pelajarannya, bukan marahi potnya."
          }
         ]
        },
        {
         "text": "Minta Ibu saja yang menanam, takut salah",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -1
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Ibu aja deh. Nanti kalau nggak tumbuh, salah aku lagi."
          },
          {
           "who": "Chevyta",
           "text": "Kalau tidak tumbuh, itu benih, tanah, cuaca, banyak sebab. Tapi Ibu temani. Tangan kamu yang tanam, Ibu yang pegang potnya. Deal?"
          }
         ]
        }
       ]
      }
     },
     {
      "minigame": "berkebun",
      "title": "Pot Pertama di Teras",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Sesudah tanah diratakan dan disiram pelan-pelan, pot itu kelihatan sama kosongnya seperti sebelumnya. Mikayla menatapnya agak lama, menunggu sesuatu yang ia tahu tidak akan terjadi dalam lima menit."
     },
     {
      "who": "Mikayla",
      "text": "Bu, ini beneran bakal tumbuh? Kelihatannya kayak nggak ngapa-ngapain."
     },
     {
      "who": "Chevyta",
      "text": "Di dalam tanah lagi kerja, kita saja yang tidak lihat. Sama seperti kamu sekarang. Ibu tahu kalimat itu kedengaran seperti nasihat, tapi tetap benar."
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
     },
     {
      "id": "tukang-kebun",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sore berikutnya, bapak yang biasa merawat tanaman di gang lewat membawa gunting pangkas dan karung kecil daun kering. Ia berhenti karena Mikayla sedang menatap pot kangkungnya dari kursi dengan wajah sangat serius."
     },
     {
      "who": "Tukang Kebun",
      "text": "Ditungguin terus juga nggak bakal malu lalu tumbuh, Dek. Benih itu kayak anak sekolah, diliatin terus malah grogi."
     },
     {
      "who": "Mikayla",
      "text": "Aku cuma ngecek tanahnya kering apa nggak. Kemarin disiram, sekarang atasnya udah pucat. Berarti haus, kan?"
     },
     {
      "who": "Tukang Kebun",
      "text": "Belum tentu. Coba tusuk stik kayu pelan, lihat bagian bawahnya. Atas kering, bawah masih lembap, berarti tunggu. Nyiram itu bukan soal rajin, tapi soal pas."
     },
     {
      "who": "narasi",
      "text": "Mikayla mencoba dengan stik es krim. Ujungnya keluar dengan tanah gelap yang menempel. Ternyata pot itu menyimpan air lebih banyak daripada yang kelihatan dari permukaan, dan ia hampir saja menyiramnya lagi karena tidak sabar."
     },
     {
      "who": "narasi",
      "text": "Bapak itu menunjukkan daun cabai Ibu yang keriting, lalu menjelaskan ada daun yang memang harus dibuang supaya tenaga tanaman tidak habis untuk bagian yang sudah rusak. Ia memotongnya cepat, tanpa drama."
     },
     {
      "choice": {
       "prompt": "Gunting pangkas ada di dekat pot cabai. Mikayla ingin ikut merapikan, tapi tangannya belum tentu tahu mana yang harus dipotong.",
       "options": [
        {
         "text": "Tanya dulu mana yang boleh dipotong, baru mencoba satu",
         "arah": "sehat",
         "effects": {
          "fokus": 3,
          "mental": 2,
          "mood": 2
         },
         "flag": "z09_belajar_pangkas",
         "response": [
          {
           "who": "Mikayla",
           "text": "Yang ini boleh? Yang kuning di bawah? Aku nggak mau salah potong yang sehat."
          },
          {
           "who": "Tukang Kebun",
           "text": "Nah, nanya dulu itu tanda tukang kebun beneran. Yang kuning itu boleh. Pelan aja, guntingnya tajam, pegang batangnya jauh dari mata pisau."
          }
         ]
        },
        {
         "text": "Potong semua daun yang kelihatan jelek sekalian",
         "arah": "paksa",
         "effects": {
          "stres": 2,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Baru dua daun jatuh, bapak itu sudah mengangkat tangan. Satu daun yang Mikayla kira rusak ternyata cuma kena bayangan dan masih sehat betul."
          },
          {
           "who": "Tukang Kebun",
           "text": "Pelan, Dek. Tanaman bukan rambut yang bisa tumbuh lagi seminggu. Kita lihat satu-satu, ya. Yang sudah kepotong, ya sudah, jadi pelajaran."
          }
         ]
        },
        {
         "text": "Menolak memegang gunting dan cuma menonton",
         "arah": "abaikan",
         "effects": {
          "mood": -1,
          "fokus": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla menggeleng dan melipat tangan. Bapak itu tidak tersinggung; ia tetap menjelaskan sambil bekerja, menyebut nama tiap tanaman di teras seperti sedang mengabsen murid lama."
          },
          {
           "who": "narasi",
           "text": "Anehnya, menonton orang bekerja dengan tenang membuat sore itu lewat lebih cepat daripada menatap kalender. Mikayla hafal tiga nama tanaman baru tanpa merasa sedang belajar."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "Tukang Kebun",
      "text": "Kamu yang nari itu, ya? Biasanya sore begini lari bawa tas. Sekarang jaga pot. Nggak apa-apa, Dek. Pohon mangga di ujung gang juga pernah saya pangkas habis, tahun depannya buahnya paling banyak."
     },
     {
      "who": "narasi",
      "text": "Mikayla tidak menjawab banyak, tetapi kalimat itu tinggal di kepalanya sampai malam. Bukan karena ia mau jadi pohon mangga. Hanya saja enak mendengar orang dewasa bicara soal berhenti tanpa nada kasihan."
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
      "text": "Menjelang siang, dapur berbau bawang putih dan jahe. Chevyta sedang membuat sup ayam, dan Mikayla kebagian tugas yang menurut Ibu paling penting: duduk di meja, memetik daun seledri, dan memastikan tidak ada yang lolos."
     },
     {
      "who": "Mikayla",
      "text": "Bu, seledri ini dari pot kita? Yang di pojok itu? Kok daunnya kecil-kecil."
     },
     {
      "who": "Chevyta",
      "text": "Dari pasar. Seledri kita masih pemulihan juga, kemarin Ibu petik kebanyakan. Kamu lihat kan, Ibu juga bisa kelewatan. Makanya sekarang dia istirahat dulu."
     },
     {
      "who": "narasi",
      "text": "Mikayla tertawa kecil, lalu kaget sendiri karena sudah beberapa hari ia tidak tertawa tanpa direncanakan. Daun seledri di tangannya wangi. Pekerjaan memetik itu sederhana, tetapi tangannya senang punya sesuatu untuk dikerjakan."
     },
     {
      "who": "narasi",
      "text": "Chevyta menaruh wortel yang sudah dikupas dan memotongnya sendiri, lalu menyerahkan mangkuk jagung pipil untuk dihitung Mikayla. Menghitung jagung ternyata mustahil dan mereka berdua tahu itu sejak awal."
     },
     {
      "who": "Chevyta",
      "text": "Nanti kangkungmu kalau sudah besar, kita tumis pakai bawang putih. Kamu yang tentukan pedas atau tidak. Petani punya hak suara di dapur ini."
     },
     {
      "who": "Mikayla",
      "text": "Kalau kangkungnya nggak tumbuh, aku tetap punya hak suara nggak?"
     },
     {
      "who": "Chevyta",
      "text": "Tetap. Hak suara tidak tergantung panen. Tapi Ibu yakin tumbuh, asal kita tidak menyiramnya karena panik."
     },
     {
      "choice": {
       "prompt": "Sup mulai mendidih. Ibu bertanya Mikayla mau membantu membumbui atau cukup mencicipi dari kursi.",
       "options": [
        {
         "text": "Bantu membumbui pelan-pelan dan cicipi dua kali",
         "arah": "sehat",
         "effects": {
          "ibu": 3,
          "mood": 3,
          "kenyang": 2
         },
         "flag": "z09_bumbu_sup",
         "response": [
          {
           "who": "narasi",
           "text": "Garam ditambah sedikit, dicicipi, ditambah lagi lebih sedikit. Mikayla belajar bahwa sup yang enak tidak dibuat dengan menuang semuanya karena ingin cepat selesai."
          },
          {
           "who": "Mikayla",
           "text": "Bu, ini udah enak. Jangan ditambah apa-apa lagi. Aku yang tanggung jawab kalau ada yang protes nanti."
          }
         ]
        },
        {
         "text": "Minta berdiri mengaduk panci besar sendiri",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "stres": 2,
          "ibu": -1
         },
         "response": [
          {
           "who": "Chevyta",
           "text": "Pancinya berat dan panas, Kayla. Bukan hari ini. Kamu komando dari kursi, Ibu yang aduk. Komando juga capek, kok."
          },
          {
           "who": "narasi",
           "text": "Mikayla manyun, lalu benar-benar memberi komando dengan suara seperti pelatih: aduk kiri, pelan, jangan sampai wortelnya kabur. Ibu menurut sambil menahan tawa."
          }
         ]
        },
        {
         "text": "Bilang tidak lapar padahal perutnya berbunyi",
         "arah": "abaikan",
         "effects": {
          "kenyang": -2,
          "mood": -2,
          "ibu": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Perutnya berbunyi tepat sesudah kalimat itu selesai, keras dan tidak bisa disangkal. Chevyta pura-pura tidak dengar dan tetap menaruh mangkuk di depannya."
          },
          {
           "who": "Chevyta",
           "text": "Ibu taruh sini saja. Kalau nanti lapar datang, supnya tidak usah dicari jauh-jauh."
          }
         ]
        }
       ]
      }
     },
     {
      "minigame": "resep-bertahap",
      "title": "Sup Ayam dan Seledri Terakhir",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Mereka makan berdua di meja dapur, bukan di depan televisi. Chevyta bercerita soal harga cabai yang naik lagi dan tetangga yang kucingnya melahirkan di gudang. Hal-hal kecil, tetapi Mikayla mendengarkan sampai supnya habis."
     }
    ]
   },
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "sedih"
     },
     {
      "id": "chevyta",
      "pos": "kiri",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sore itu pesan dari grup sanggar masuk ke ponsel Ibu. Ada foto teman-temannya latihan, selendang warna-warni di tengah ruangan yang Mikayla hafal setiap retaknya. Chevyta tidak buru-buru menyembunyikan ponselnya, tetapi juga tidak menyodorkannya."
     },
     {
      "who": "Chevyta",
      "text": "Kak Lia kirim foto latihan hari ini. Kamu mau lihat sekarang, nanti, atau tidak usah? Semua boleh, Ibu tidak akan bilang ke siapa-siapa."
     },
     {
      "who": "Mikayla",
      "text": "Mereka latihan apa, Bu? Formasi yang kemarin itu? Yang aku di tengah?"
     },
     {
      "who": "Chevyta",
      "text": "Ibu belum buka besar. Kalau kamu mau, kita lihat bareng. Kalau tidak, Ibu simpan saja. Foto tidak akan basi."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap pot kangkung lewat jendela. Tanahnya masih diam. Di sanggar, musik pasti sedang jalan tanpa dia, dan bagian paling menyebalkan adalah musik itu memang bisa jalan tanpa dia."
     },
     {
      "who": "narasi",
      "text": "Ia teringat tempatnya di formasi, hitungan masuknya, dan cara Kak Lia selalu menepuk tangan dua kali sebelum bagian sulit. Semua itu masih ada di kepalanya, rapi seperti kostum di lemari yang tidak boleh dipakai dulu."
     },
     {
      "choice": {
       "prompt": "Ponsel Ibu tergeletak di meja. Foto latihan ada di dalamnya, menunggu keputusan Mikayla sendiri.",
       "options": [
        {
         "text": "Lihat fotonya bareng Ibu, lalu berhenti kalau sudah cukup",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "ibu": 2,
          "kelompok": 2
         },
         "flag": "z09_lihat_foto",
         "response": [
          {
           "who": "narasi",
           "text": "Di foto itu tempat Mikayla kosong dan memang sengaja dikosongkan. Tidak ada yang menggantikannya. Kak Lia menaruh selendang lipat di lantai sebagai penanda, dan itu membuat mata Mikayla panas dengan cara yang baik."
          },
          {
           "who": "Mikayla",
           "text": "Udah, Bu. Segitu aja. Besok kalau ada foto lagi, aku pikir lagi mau lihat apa nggak."
          }
         ]
        },
        {
         "text": "Minta Ibu menghapus semua foto latihan",
         "arah": "konflik",
         "effects": {
          "mental": -2,
          "kelompok": -2,
          "stres": 2
         },
         "flag": "z09_tolak_foto",
         "response": [
          {
           "who": "Mikayla",
           "text": "Hapus aja, Bu. Aku nggak mau lihat mereka latihan tanpa aku. Nggak adil."
          },
          {
           "who": "Chevyta",
           "text": "Ibu tidak hapus, tapi Ibu sembunyikan dari kamu. Perasaanmu hari ini nyata, Kayla, tapi jangan kita buang barang yang mungkin besok kamu cari."
          }
         ]
        },
        {
         "text": "Pura-pura tidak peduli dan ganti topik",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Terserah. Bu, kucing tetangga anaknya berapa? Yang di gudang itu."
          },
          {
           "who": "narasi",
           "text": "Chevyta menjawab soal kucing dengan sungguh-sungguh, seolah topik itu memang yang paling penting sore ini. Ponselnya dibalik, layar menghadap meja, dan Mikayla berterima kasih dalam hati."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Malamnya, sebelum tidur, Mikayla menulis di buku kecil yang biasanya untuk catatan gerakan. Isinya cuma dua baris: hari ini tanam kangkung, hari ini tidak latihan. Ia menatap baris kedua lama, lalu tidak mencoretnya."
     },
     {
      "who": "Mikayla",
      "text": "Bu, besok aku boleh ngecek potnya pagi-pagi? Nggak disiram kalau belum perlu. Cuma ngecek."
     },
     {
      "who": "Chevyta",
      "text": "Boleh. Petani teras memang bangun pagi. Tapi sesudah sarapan, ya. Tanaman juga tidak suka orang yang belum makan."
     }
    ]
   },
   {
    "bg": "teras",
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
      "text": "Tiga hari kemudian, tanah di pot itu retak kecil di beberapa tempat, dan dari retakannya muncul lengkungan hijau pucat yang masih membawa kulit benih di kepalanya. Mikayla melihatnya dan langsung memanggil Ibu dengan suara yang terlalu keras untuk jam tujuh pagi."
     },
     {
      "who": "Mikayla",
      "text": "Bu! Bu, tumbuh! Yang ini, lihat, ada tiga! Eh, empat! Yang di pinggir itu juga!"
     },
     {
      "who": "Chevyta",
      "text": "Iya, iya, Ibu lihat. Jangan ditiup, Kayla, dia bukan lilin ulang tahun. Pelan-pelan, nanti dia buka daunnya sendiri."
     },
     {
      "who": "narasi",
      "text": "Tunas-tunas itu kecil sekali dan agak lucu, membungkuk seperti orang yang baru bangun tidur. Mikayla menghitungnya dua kali dan mendapat angka berbeda, karena satu tunas bersembunyi di balik gumpalan tanah."
     },
     {
      "who": "narasi",
      "text": "Ia ingin memotretnya dan mengirim ke Rani, lalu ragu. Teman-temannya sedang sibuk latihan dan sekolah. Siapa yang peduli kangkung empat tunas? Tapi tangannya sudah memegang ponsel Ibu sebelum raguya selesai."
     },
     {
      "who": "Chevyta",
      "text": "Kirim saja kalau mau. Rani itu anak yang bisa senang lihat stiker baru. Kangkungmu pasti dihargai."
     },
     {
      "choice": {
       "prompt": "Foto tunas sudah diambil, agak miring tapi jelas. Mikayla menatap tombol kirim di ponsel Ibu.",
       "options": [
        {
         "text": "Kirim ke Rani dengan cerita jujur soal bosan di rumah",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "mental": 3,
          "mood": 3
         },
         "flag": "z09_kirim_tunas",
         "response": [
          {
           "who": "narasi",
           "text": "Rani membalas dalam lima menit dengan huruf besar semua, menanyakan nama kangkungnya dan apakah kangkung boleh punya nama panggung. Mikayla tertawa sampai Ibu menengok dari dapur."
          },
          {
           "who": "Mikayla",
           "text": "Bu, kata Rani kangkungku harus dikasih nama. Dia usul Selendang Hijau. Lebay banget, tapi... lucu sih."
          }
         ]
        },
        {
         "text": "Simpan fotonya sendiri, takut dianggap lebay",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "mood": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Foto itu masuk galeri tanpa dikirim ke mana-mana. Mikayla tetap membukanya tiga kali hari itu, setiap kali dengan senyum kecil yang tidak ia tunjukkan ke siapa pun."
          },
          {
           "who": "narasi",
           "text": "Kadang kabar baik memang cukup disimpan sendiri dulu. Tunasnya tidak keberatan; ia tumbuh sama saja, dilihat orang atau tidak."
          }
         ]
        },
        {
         "text": "Kirim ke grup sanggar dan minta mereka jangan latihan terlalu jauh",
         "arah": "konflik",
         "effects": {
          "kelompok": -1,
          "stres": 2,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pesan itu terkirim sebelum Mikayla sempat berpikir ulang. Grup diam beberapa menit yang terasa sangat panjang, lalu Kak Lia membalas dengan tenang bahwa tempat Mikayla tetap dijaga dan tidak ada yang berlari meninggalkannya."
          },
          {
           "who": "Mikayla",
           "text": "Bu, aku tadi ngomongnya jelek ya? ...Tapi Kak Lia nggak marah. Aku bales makasih aja deh."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Siang itu Mikayla membuat label baru dari stik es krim. Tulisannya miring karena stiknya sempit, tetapi terbaca: kangkung Kayla, jangan disiram karena panik. Ibu membaca label itu dan mengangguk seperti membaca peraturan resmi."
     },
     {
      "who": "narasi",
      "text": "Untuk pertama kalinya sejak cedera, kalender di kamar tidak dibuka sampai malam. Bukan karena ia sudah lupa sanggar. Hanya saja hari itu ada hal lain yang tumbuh, dan hal itu butuh diperhatikan juga.",
      "jika": "z09_kirim_tunas"
     },
     {
      "who": "narasi",
      "text": "Malamnya ia tetap melirik kalender, tetapi hitungannya tidak lagi terasa seperti hukuman. Ada tanggal tanam yang ia lingkari dengan pensil, kecil saja, di antara hari-hari yang sebelumnya kosong.",
      "tanpa": "z09_kirim_tunas"
     }
    ]
   },
   {
    "bg": "hujan",
    "chars": [
     {
      "id": "mikayla-sd",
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
      "text": "Hujan turun mendadak sesudah magrib, deras seperti ditumpahkan dari ember raksasa. Mikayla yang sedang membaca langsung teringat pot di teras. Tunas kangkungnya masih setinggi kuku dan hujan sebesar ini bisa menguburnya hidup-hidup."
     },
     {
      "who": "Mikayla",
      "text": "Bu, potku! Di ujung teras, kena hujan langsung itu! Nanti tunasnya patah!"
     },
     {
      "who": "Chevyta",
      "text": "Ibu ambilkan. Kamu tetap di sini, lantainya licin. Ibu tahu kamu panik, tapi justru karena panik kita tidak lari-lari di lantai basah."
     },
     {
      "who": "narasi",
      "text": "Chevyta keluar dengan payung dan kembali membawa pot yang meneteskan air, tanahnya becek, satu tunas rebah menempel di tanah. Mikayla menatap tunas yang rebah itu seperti menatap kabar buruk yang sangat pribadi."
     },
     {
      "who": "narasi",
      "text": "Hujan memukul atap keras sekali. Di dalam, pot itu ditaruh di atas lap tebal dekat pintu. Air keruh menetes dari lubang bawahnya, pelan-pelan, dan Mikayla menghitung tetesannya tanpa sadar seperti menghitung ketukan musik."
     },
     {
      "who": "Chevyta",
      "text": "Yang rebah belum tentu mati, Kayla. Besok pagi kita lihat. Tanaman kecil itu lentur, lebih lentur dari kelihatannya. Kita jangan utak-atik malam ini."
     },
     {
      "choice": {
       "prompt": "Satu tunas rebah di tanah becek. Tangan Mikayla gatal ingin membetulkannya sekarang juga.",
       "options": [
        {
         "text": "Biarkan sampai pagi dan tulis kekhawatirannya di buku",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fokus": 2,
          "stres": -2
         },
         "flag": "z09_tunas_tunggu",
         "response": [
          {
           "who": "narasi",
           "text": "Ia menulis: hujan besar, satu tunas rebah, besok dicek. Menulisnya tidak memperbaiki tunas itu, tetapi kekhawatirannya jadi punya tempat selain kepalanya."
          },
          {
           "who": "Mikayla",
           "text": "Bu, kalau besok dia nggak bangun, aku sedih boleh ya? Nggak usah dibilang cuma kangkung."
          },
          {
           "who": "Chevyta",
           "text": "Boleh. Ibu tidak akan bilang cuma. Yang kamu rawat bukan cuma apa-apa."
          }
         ]
        },
        {
         "text": "Tegakkan tunasnya pakai tusuk gigi malam itu juga",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tusuk gigi itu malah menggeser tanah dan membuat tunas sebelahnya ikut miring. Mikayla berhenti dengan tangan gemetar, kesal pada dirinya sendiri yang tidak bisa menunggu."
          },
          {
           "who": "Chevyta",
           "text": "Sudah, letakkan. Kita perbaiki besok kalau perlu. Malam ini tugas kita cuma berhenti membuat keadaan lebih ramai."
          }
         ]
        },
        {
         "text": "Masuk kamar dan tidak mau tahu lagi",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Di kamar, suara hujan justru lebih keras. Mikayla menutup bantal ke telinga, tetapi pikirannya tetap di teras, di pot kecil yang kehujanan tanpa dia."
          },
          {
           "who": "narasi",
           "text": "Sebelum tidur ia keluar sebentar cuma untuk melihat. Potnya masih di sana, menetes pelan. Ternyata tidak mau tahu itu capek juga."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Pagi berikutnya tunas yang rebah sudah mengangkat kepalanya lagi, miring sedikit tetapi hidup. Mikayla hampir berjongkok, lalu ingat, dan duduk di kursi kecil yang Ibu geser tanpa komentar."
     },
     {
      "who": "Mikayla",
      "text": "Dia bangun sendiri, Bu. Nggak dibantu apa-apa. Cuma ditungguin."
     },
     {
      "who": "Chevyta",
      "text": "Iya. Kadang bantuan terbaik memang tidak mengutak-atik. Ibu juga lagi belajar itu, omong-omong."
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
      "text": "Buku catatan gerakan Mikayla pelan-pelan berubah isi. Di antara hitungan tari yang lama, sekarang ada tanggal tanam, hari hujan, dan gambar tunas yang tidak terlalu mirip tunas tetapi ia tahu maksudnya."
     },
     {
      "who": "narasi",
      "text": "Guru kelas mengirimkan tugas lewat Ibu: karangan pendek tentang kegiatan di rumah. Teman-teman sekelas pasti menulis soal bermain atau pergi ke mana-mana. Mikayla menatap kertas kosongnya dan merasa kegiatannya tidak cukup seru untuk diceritakan."
     },
     {
      "who": "Mikayla",
      "text": "Masa aku nulis soal kangkung? Nanti dibacain di kelas, semua ketawa. Yang lain ke mall, aku jaga pot."
     },
     {
      "who": "narasi",
      "text": "Ia mengarang di kepala versi yang lebih hebat: ia menolong tanaman dari badai, ia pahlawan teras. Versi itu terdengar palsu bahkan sebelum ditulis, dan pensilnya tidak mau bergerak."
     },
     {
      "who": "narasi",
      "text": "Dari jendela, pot kangkung kelihatan kecil dan biasa saja. Tetapi Mikayla ingat pagi ketika tunas pertama muncul dan ia berteriak memanggil Ibu. Itu tidak biasa. Itu pagi yang sungguhan."
     },
     {
      "choice": {
       "prompt": "Kertas karangan masih kosong. Mikayla bisa menulis yang sebenarnya, atau mengarang hari yang lebih keren.",
       "options": [
        {
         "text": "Tulis soal kangkung apa adanya, termasuk bosannya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fokus": 3,
          "mood": 2
         },
         "flag": "z09_karangan_jujur",
         "response": [
          {
           "who": "narasi",
           "text": "Kalimat pertamanya: saya sedang cedera dan tidak boleh latihan, jadi saya menanam kangkung. Sesudah kalimat itu, sisanya mengalir seperti air siraman yang pas, tidak kebanyakan, tidak kurang."
          },
          {
           "who": "narasi",
           "text": "Ia menulis soal hujan dan tunas yang rebah lalu bangun sendiri. Di akhir, ia menulis bahwa menunggu itu ternyata juga kegiatan, dan ia tidak menghapus kalimat itu."
          }
         ]
        },
        {
         "text": "Karang cerita pergi jalan-jalan supaya tidak kalah seru",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Karangan karangan itu selesai cepat dan terasa hambar. Setiap kalimat seperti menyalin liburan orang lain, dan Mikayla tahu gurunya mungkin tidak akan tahu, tetapi ia tahu."
          },
          {
           "who": "narasi",
           "text": "Malamnya ia menulis versi kangkung di buku catatannya sendiri, bukan untuk dikumpulkan. Versi itu lebih pendek, tetapi tangannya berhenti gemetar saat menulisnya."
          }
         ]
        },
        {
         "text": "Tulis karangan marah soal tidak adilnya cedera",
         "arah": "konflik",
         "effects": {
          "mental": -1,
          "stres": 1,
          "mood": -1
         },
         "flag": "z09_karangan_marah",
         "response": [
          {
           "who": "narasi",
           "text": "Kertas itu penuh kalimat pendek yang keras. Menulisnya lega seperti membanting pintu, tetapi sesudah selesai Mikayla membaca ulang dan merasa karangan itu cuma separuh benar."
          },
          {
           "who": "narasi",
           "text": "Ia menambahkan satu paragraf terakhir soal pot di teras. Marahnya tetap ada, tetapi sekarang marah itu tidak sendirian di halaman."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore harinya Ibu membaca karangan itu sambil minum teh. Ia tidak membetulkan ejaan apa pun, yang biasanya tidak pernah terjadi, dan mengembalikan kertasnya dengan hati-hati seperti benda yang bisa sobek."
     },
     {
      "who": "Chevyta",
      "text": "Ibu suka yang ini. Bukan karena kangkungnya. Karena kamu tidak pura-pura jadi orang lain di kertas."
     },
     {
      "who": "Mikayla",
      "text": "Ejaannya ada yang salah tuh, Bu. Aku lihat sendiri. Ibu nggak benerin?"
     },
     {
      "who": "Chevyta",
      "text": "Besok kita benerin bareng. Malam ini Ibu mau jadi pembaca dulu, bukan guru."
     }
    ]
   },
   {
    "bg": "klinik",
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
      "text": "Hari kontrol datang dengan bau antiseptik dan kursi tunggu yang dingin. Mikayla membawa buku catatannya, bukan karena diminta, melainkan karena Ibu bilang catatan hari-hari di rumah bisa membantu menjelaskan apa yang ia rasakan."
     },
     {
      "who": "narasi",
      "text": "Di ruang tunggu ada anak laki-laki dengan tangan digendong dan ibu-ibu yang mengipasi bayi. Mikayla sadar ia tidak satu-satunya orang yang hidupnya sedang dijeda, dan kesadaran itu tidak menyembuhkan apa-apa, tetapi membuat kursinya terasa kurang sepi."
     },
     {
      "who": "Chevyta",
      "text": "Nanti kalau ditanya rasanya bagaimana, jawab yang sebenarnya ya, Kayla. Bukan jawaban yang menurutmu bikin kita cepat boleh latihan."
     },
     {
      "who": "Mikayla",
      "text": "Kalau aku jujur terus disuruh nunggu lebih lama gimana, Bu?"
     },
     {
      "who": "Chevyta",
      "text": "Kalau kamu tidak jujur lalu kambuh, nunggunya lebih lama lagi. Ibu tahu ini tidak enak didengar. Tapi kita sudah sejauh ini karena jujur."
     },
     {
      "who": "narasi",
      "text": "Pemeriksaan berjalan pelan dan tidak dramatis. Pertanyaan-pertanyaannya sederhana: kapan terasa tidak enak, kapan enak, tidur bagaimana, makan bagaimana. Mikayla menjawab sambil memegang buku catatannya seperti contekan yang legal."
     },
     {
      "choice": {
       "prompt": "Pertanyaan terakhir: akhir-akhir ini, apa yang paling berat? Jawabannya bisa soal badan, atau soal yang lain.",
       "options": [
        {
         "text": "Jawab jujur: bosan dan takut ketinggalan",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "ibu": 2,
          "stres": -2
         },
         "flag": "z09_kontrol_jujur",
         "response": [
          {
           "who": "narasi",
           "text": "Ruangan itu tidak menertawakannya. Ia malah dipuji karena punya kegiatan di rumah dan catatan yang rapi, dan diingatkan bahwa arahan berikutnya tetap bertahap, bukan lompat."
          },
          {
           "who": "Mikayla",
           "text": "Bu, tadi kangkungku disebut-sebut. Kayak dia ikut kontrol juga. Pulang nanti aku ceritain ke potnya."
          }
         ]
        },
        {
         "text": "Bilang semua baik-baik saja dan sudah siap latihan",
         "arah": "paksa",
         "effects": {
          "mental": -2,
          "stres": 3,
          "ibu": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kalimat itu keluar terlalu cepat dan tidak meyakinkan siapa pun, termasuk Mikayla sendiri. Pemeriksaan tetap berjalan berdasarkan keadaan badannya, bukan berdasarkan semangatnya."
          },
          {
           "who": "Chevyta",
           "text": "Ibu tahu kamu pengin cepat. Tapi badanmu tidak bisa diajak bohong bareng, Kayla. Untungnya begitu."
          }
         ]
        },
        {
         "text": "Diam dan biarkan Ibu yang menjawab semua",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "ibu": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Chevyta menjawab seperlunya, lalu berhenti dan menatap Mikayla, memberi ruang. Diam yang panjang itu akhirnya diisi Mikayla dengan satu kalimat pendek soal pagi yang masih kaku."
          },
          {
           "who": "narasi",
           "text": "Satu kalimat ternyata cukup untuk memulai. Sisanya keluar pelan-pelan, seperti tunas yang tidak bisa dipaksa membuka daun."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Hasilnya bukan keajaiban dan bukan kabar buruk: pemulihan berjalan, arahan dilanjutkan bertahap, belum waktunya kembali latihan. Mikayla mengangguk mendengarnya, kecewa dan lega dalam takaran yang anehnya seimbang."
     },
     {
      "who": "Mikayla",
      "text": "Bu, pulangnya beli roti yang di pojok itu ya? Aku udah jujur, masa nggak ada hadiahnya."
     },
     {
      "who": "Chevyta",
      "text": "Roti bukan hadiah jujur, roti itu karena kita lapar. Tapi boleh, dua sekalian."
     }
    ]
   },
   {
    "bg": "teras",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "chevyta",
      "pos": "kiri",
      "expr": "senang"
     },
     {
      "id": "tukang-kebun",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Seminggu lebih sejak ditanam, kangkung Mikayla sudah punya daun sungguhan yang hijau dan agak sombong. Bapak tukang kebun yang lewat berhenti lebih lama dari biasanya dan mengangguk-angguk seperti juri yang pelit nilai."
     },
     {
      "who": "Tukang Kebun",
      "text": "Nah, ini baru tanaman. Nggak kekeringan, nggak kebanjiran. Yang ngerawat pasti belajar nahan diri."
     },
     {
      "who": "Mikayla",
      "text": "Yang ngerawat sempat panik pas hujan. Sama sempat mau nyiram terus. Tapi sekarang aku cek tanahnya dulu pakai stik."
     },
     {
      "who": "Tukang Kebun",
      "text": "Itu namanya bisa, Dek. Bukan nggak pernah panik, tapi paniknya nggak langsung jadi tindakan. Pohon besar juga gitu cara hidupnya."
     },
     {
      "who": "narasi",
      "text": "Chevyta membawa pot kedua yang sudah dibersihkan dan amplop benih sisa. Teras mereka pelan-pelan berubah jadi kebun kecil yang tidak direncanakan siapa pun, dengan kursi biru sebagai kantor pusatnya."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap kalender yang sekarang tergantung di dapur, bukan lagi di depan wajahnya setiap bangun. Hari-hari cedera masih ada, tetapi di antaranya sekarang ada tanggal tanam, hari hujan, dan hari daun pertama."
     },
     {
      "choice": {
       "prompt": "Pot kedua kosong dan siap. Mikayla bisa menanam lagi, atau merasa satu pot sudah cukup untuk orang yang sedang menunggu.",
       "options": [
        {
         "text": "Tanam pot kedua dan rencanakan giliran panennya",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "motivasi": 3,
          "mood": 3
         },
         "flag": "z09_pot_kedua",
         "response": [
          {
           "who": "narasi",
           "text": "Kali ini tangannya tidak ragu. Lubang kecil, benih berjarak, tanah diratakan, air secukupnya. Ia bahkan mengajari Ibu cara mengecek kelembapan dengan stik, dan Ibu pura-pura baru tahu."
          },
          {
           "who": "Mikayla",
           "text": "Yang ini panennya belakangan, Bu. Jadi dapur kita nggak kehabisan kangkung. Aku udah mikir kayak petani beneran."
          }
         ]
        },
        {
         "text": "Tanam banyak sekalian supaya teras cepat penuh",
         "arah": "paksa",
         "effects": {
          "stres": 2,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Semangatnya hampir mengulang kesalahan pertama, tetapi tangannya berhenti di atas pot. Ia tertawa sendiri, lalu menanam dengan jarak yang benar, lebih lambat dan lebih bangga."
          },
          {
           "who": "Chevyta",
           "text": "Ibu lihat itu. Kamu hampir ngebut, lalu ingat sendiri. Itu kemajuan yang tidak kelihatan di foto."
          }
         ]
        },
        {
         "text": "Tolak, takut nanti ditinggal latihan lagi",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "mood": -1
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Nanti kalau aku udah latihan lagi, siapa yang ngerawat? Kasihan kalau ditinggal."
          },
          {
           "who": "Chevyta",
           "text": "Ibu. Dan kamu tetap bisa cek pagi-pagi. Latihan lagi bukan berarti semua yang lain dibuang, Kayla. Itu justru pelajarannya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore itu mereka minum teh di teras, dan bapak tukang kebun menolak duduk lama-lama tetapi menghabiskan tehnya. Kangkung bergoyang kena angin kecil, dan untuk sesaat goyangannya mirip selendang yang sangat pendek dan sangat hijau."
     },
     {
      "who": "Mikayla",
      "text": "Bu, nanti kalau aku udah boleh nari lagi, potnya jangan dipindah ya. Biar di situ aja. Dia saksi."
     },
     {
      "who": "Chevyta",
      "text": "Saksi apa?"
     },
     {
      "who": "Mikayla",
      "text": "Saksi aku pernah nunggu dan nggak hancur. Lama sih. Tapi nggak hancur."
     }
    ]
   }
  ]
 },
 {
  "id": "z10",
  "insertAfterKey": "y10",
  "fase": "Kelas 5 SD",
  "title": "Tiga Kotak Bekal di Lantai",
  "subtitle": "Kelas 5 SD — Rani dan Salsa datang membawa bekal, kabar sekolah, dan tempo yang tidak perlu dikejar",
  "scenes": [
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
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
      "text": "Pesan Rani datang Jumat malam, isinya huruf besar semua seperti biasa: besok kami ke rumahmu, jangan kabur, bawa bekal masing-masing. Mikayla membacanya tiga kali. Senang dan gugup datang bersamaan, berebut tempat di perutnya."
     },
     {
      "who": "Mikayla",
      "text": "Bu, Rani sama Salsa mau datang besok. Tapi aku nggak bisa ngapa-ngapain. Nanti mereka bosan, terus pulang cepet, terus nggak mau datang lagi."
     },
     {
      "who": "Chevyta",
      "text": "Mereka datang mau ketemu kamu, Kayla, bukan mau nonton pertunjukan. Kalau bosan, ya bosan bareng. Itu juga namanya main."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap ruang keluarga dengan mata baru. Sofa kelihatan biasa, karpet ada noda teh lama, pot kangkung di teras tidak bisa dibawa masuk sebagai hiburan utama. Rumahnya terasa kurang seru untuk tamu."
     },
     {
      "who": "narasi",
      "text": "Chevyta mengusulkan bekal piknik di lantai ruang keluarga, pakai tikar seperti di taman. Mikayla boleh memilih menunya sendiri, dengan syarat tidak ada yang perlu digoreng sambil berdiri lama-lama."
     },
     {
      "who": "Chevyta",
      "text": "Kamu tuan rumahnya. Ibu cuma bagian dapur dan angkat-angkat. Mau menu apa, silakan putuskan, asal masuk akal dan kita punya bahannya."
     },
     {
      "choice": {
       "prompt": "Besok ada tamu. Mikayla bisa menyiapkan semuanya berlebihan, atau membuat rencana yang memang sanggup ia jalani.",
       "options": [
        {
         "text": "Buat rencana sederhana: bekal, PR sebentar, lalu permainan",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "kelompok": 2,
          "stres": -2
         },
         "flag": "z10_rencana_sederhana",
         "response": [
          {
           "who": "narasi",
           "text": "Ia menulis rencana itu di kertas kecil dan menempelnya di kulkas. Tiga kegiatan, tidak ada yang butuh lari. Melihatnya tertulis membuat besok terasa seperti hari biasa yang baik, bukan ujian."
          },
          {
           "who": "Mikayla",
           "text": "Kalau mereka mau pulang cepet juga nggak apa-apa ya, Bu? Yang penting datang dulu."
          }
         ]
        },
        {
         "text": "Rencanakan hari penuh supaya mereka tidak sempat bosan",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "mental": -1,
          "stamina": -2
         },
         "flag": "z10_rencana_penuh",
         "response": [
          {
           "who": "narasi",
           "text": "Kertasnya penuh sampai sore: masak, main, foto, cerita, permainan kedua, camilan penutup. Membacanya saja sudah membuat Mikayla capek, dan Ibu menatap kertas itu lama sekali."
          },
          {
           "who": "Chevyta",
           "text": "Ini jadwal tamu atau jadwal panggung? Kita coret separuh, ya. Temanmu datang untuk santai, bukan untuk dikejar-kejar acara."
          }
         ]
        },
        {
         "text": "Bilang ke Rani jangan datang dulu, tunggu sembuh",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "kelompok": -2,
          "mood": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pesan itu diketik lalu dihapus, diketik lagi lebih pendek, lalu dihapus lagi. Mikayla sebenarnya ingin mereka datang. Ia cuma takut jadi versi dirinya yang membosankan."
          },
          {
           "who": "Chevyta",
           "text": "Tidak jadi kirim? Bagus. Takut boleh, Kayla, tapi jangan takut yang menulis pesan untukmu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Malam itu Mikayla memilih baju untuk besok, yang nyaman dan bukan baju tidur. Hal kecil, tetapi ia ingin menyambut teman-temannya seperti orang yang memang menunggu tamu, bukan pasien yang dikunjungi."
     },
     {
      "who": "Mikayla",
      "text": "Bu, besok jangan cerita-cerita soal kontrolku ke mereka ya. Kalau aku mau cerita, aku cerita sendiri."
     },
     {
      "who": "Chevyta",
      "text": "Siap. Badanmu, ceritamu. Ibu bagian teh dan kerupuk saja."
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
      "text": "Sabtu pagi dapur berbau nasi baru matang dan telur dadar. Mikayla duduk di meja dengan kotak bekalnya yang bergambar bintang, menyusun nasi memakai cetakan kecil supaya bentuknya rapi seperti bekal anak-anak di video."
     },
     {
      "who": "Mikayla",
      "text": "Bu, telur dadarnya dipotong segitiga ya. Terus timunnya jangan nempel nasi, nanti basah. Rani pasti bawa yang heboh, aku nggak mau kalah rapi."
     },
     {
      "who": "Chevyta",
      "text": "Bekal bukan lomba, tapi Ibu mengerti soal timun. Ini sekatnya. Ayam suwirnya mau banyak atau sedang?"
     },
     {
      "who": "narasi",
      "text": "Di teras, kangkungnya sudah cukup besar untuk dipetik sedikit. Chevyta memetikkan segenggam kecil dan menumisnya cepat dengan bawang putih, dan bau tumisan itu membuat Mikayla bangga dengan cara yang sulit dijelaskan."
     },
     {
      "who": "narasi",
      "text": "Kangkung hasil pot sendiri masuk ke kotak bekal di sekat paling kelihatan. Mikayla menatanya dua kali. Ini bukan sayur biasa; ini bukti hari-hari menunggu bisa dimakan juga akhirnya."
     },
     {
      "who": "Chevyta",
      "text": "Kamu mau cerita ke mereka ini kangkungmu, atau tunggu mereka nanya?"
     },
     {
      "who": "Mikayla",
      "text": "Aku cerita duluan. Kalau nunggu ditanya, Rani keburu cerita soal kucing sekolah dan kangkungku nggak dapat giliran."
     },
     {
      "choice": {
       "prompt": "Kotak bekal hampir penuh. Masih ada ruang kecil untuk camilan penutup yang bisa dibagi.",
       "options": [
        {
         "text": "Taruh jeruk kupas cukup untuk bertiga",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "mood": 2,
          "kenyang": 1
         },
         "flag": "z10_jeruk_bertiga",
         "response": [
          {
           "who": "narasi",
           "text": "Jeruk dikupas dan dipisah per ruas, dihitung supaya adil. Mikayla bahkan menyisakan dua ruas ekstra untuk rebutan yang sopan, karena ia kenal teman-temannya."
          },
          {
           "who": "Chevyta",
           "text": "Tuan rumah yang mikir sampai rebutan. Ibu catat, kamu memang anak sanggar, semua ada formasinya."
          }
         ]
        },
        {
         "text": "Penuhi bekal sendiri sampai tidak bisa ditutup",
         "arah": "paksa",
         "effects": {
          "stres": 2,
          "mood": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tutup kotaknya menyerah di percobaan pertama. Nasi menonjol, telur tertekan, dan Mikayla harus mengurangi isinya sambil manyun seperti pelatih yang memotong gerakan kesayangan."
          },
          {
           "who": "Chevyta",
           "text": "Bekal yang tidak bisa ditutup itu bukan bekal, itu gunung. Kita rapikan, sisanya jadi sarapanmu sekarang."
          }
         ]
        },
        {
         "text": "Lewatkan camilan, merasa tidak perlu repot",
         "arah": "abaikan",
         "effects": {
          "mood": -1,
          "kelompok": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kotaknya ditutup dengan ruang kosong kecil di pojok. Mikayla menatap ruang itu dan merasa ada yang kurang, seperti lagu yang berhenti sebelum nada terakhir."
          },
          {
           "who": "narasi",
           "text": "Ibu tidak komentar, hanya menaruh tiga jeruk di meja dekat tikar. Kadang ibu-ibu memang punya rencana cadangan yang tidak diumumkan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Tikar digelar di ruang keluarga, bantal-bantal disusun melingkar, dan kursi biru Mikayla ditaruh dekat kalau-kalau duduk di lantai mulai tidak enak. Tidak ada yang perlu diumumkan; kursi itu ada saja, seperti teman yang siaga."
     },
     {
      "who": "narasi",
      "text": "Jam sepuluh kurang lima, Mikayla sudah menengok pintu empat kali. Pada tengokan kelima, bel berbunyi dan suara Rani terdengar bahkan sebelum pintu dibuka."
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
      "who": "Rani",
      "text": "KAYLA. Aku bawa bekal, Salsa bawa bekal, dan aku juga bawa kabar. Kabarnya banyak. Kamu duduk aja, kami yang heboh."
     },
     {
      "who": "Salsa",
      "text": "Rani, sepatumu. Lepas dulu. Maaf ya, Kayla, dia dari jalan udah kayak gini. Aku bawa puding, tapi pudingnya miring di jalan. Masih puding sih."
     },
     {
      "who": "narasi",
      "text": "Rumah yang berminggu-minggu tenang mendadak penuh suara. Tas ditaruh, kotak bekal dibuka-buka, Rani mengagumi tikar seperti mengagumi panggung, dan Salsa langsung menanyakan pot kangkung yang fotonya pernah ia lihat."
     },
     {
      "who": "narasi",
      "text": "Mikayla menunggu rasa canggung yang ia takutkan semalam. Rasa itu tidak datang. Yang datang justru Rani yang duduk terlalu dekat dan Salsa yang membetulkan bantal di punggungnya tanpa diminta, lalu pura-pura tidak melakukan apa-apa."
     },
     {
      "who": "Rani",
      "text": "Ini kangkung yang itu? Yang kehujanan? Wah, dia selamat terus sekarang dimakan. Kejam juga kamu, Kayla."
     },
     {
      "who": "Mikayla",
      "text": "Dia memang ditanam buat dimakan, Rani. Itu cita-citanya. Coba dulu, baru komentar."
     },
     {
      "choice": {
       "prompt": "Tiga kotak bekal terbuka di tikar. Isinya beda-beda dan semua kelihatan ingin dicicipi orang lain.",
       "options": [
        {
         "text": "Usulkan tukar lauk resmi, semua dapat semua",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mood": 3,
          "kenyang": 2
         },
         "flag": "z10_tukar_lauk",
         "response": [
          {
           "who": "narasi",
           "text": "Aturannya dibuat Salsa: satu sendok dari tiap kotak, tidak boleh ambil yang paling besar dua kali. Kangkung Mikayla habis duluan, dan ia pura-pura biasa saja padahal hatinya berisik."
          },
          {
           "who": "Rani",
           "text": "Kangkungmu enak. Aku nggak nyangka bakal bilang gini ke sayur. Catat tanggalnya, Salsa."
          }
         ]
        },
        {
         "text": "Jaga bekal sendiri, takut kangkungnya habis",
         "arah": "konflik",
         "effects": {
          "kelompok": -1,
          "mood": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Mikayla menarik kotaknya sedikit lebih dekat. Rani melihatnya dan langsung menawarkan ayamnya duluan, tanpa tersinggung, dan pertahanan Mikayla runtuh dalam tiga detik."
          },
          {
           "who": "Mikayla",
           "text": "...Ya udah, tukar. Tapi kangkungku jangan dihabisin semua. Sisain buat yang nanam."
          }
         ]
        },
        {
         "text": "Makan pelan-pelan sambil mendengarkan mereka ribut",
         "arah": "abaikan",
         "effects": {
          "mood": 2,
          "mental": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kadang jadi penonton teman sendiri itu enak. Mikayla makan sambil mendengar Rani dan Salsa berdebat soal puding miring, dan perutnya kenyang oleh dua hal sekaligus."
          },
          {
           "who": "narasi",
           "text": "Salsa tetap menyelipkan sepotong puding ke kotaknya tanpa bertanya. Teman yang baik tahu kapan tidak usah bertanya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Chevyta datang membawa teh dan kerupuk, lalu pergi lagi ke dapur dengan kecepatan orang yang tahu diri. Dari dapur terdengar ia bersenandung pelan, dan Mikayla tahu Ibu juga senang rumahnya ramai lagi."
     },
     {
      "who": "Salsa",
      "text": "Kayla, kamu kelihatan lebih seger dari yang aku bayangin. Aku kira bakal... nggak tahu, lebih sedih gitu."
     },
     {
      "who": "Mikayla",
      "text": "Kadang sedih juga. Tapi hari ini ada puding miring, jadi libur dulu sedihnya."
     }
    ]
   },
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "netral"
     },
     {
      "id": "rani",
      "pos": "kiri",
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
      "text": "Kabar sekolah dituang seperti kerupuk dari toples: kucing yang tidur di perpustakaan, guru yang salah sebut nama, ulangan yang ternyata tidak seseram pengumumannya, dan bangku Mikayla yang tetap kosong dan tidak boleh diduduki siapa pun."
     },
     {
      "who": "Rani",
      "text": "Bangku kamu aku jagain. Kemarin ada yang mau taruh tas di situ, aku bilang itu bangku orang, orangnya lagi cuti. Cuti, Kayla. Kayak pegawai."
     },
     {
      "who": "Salsa",
      "text": "PR-nya aku catatin semua. Yang matematika halaman empat puluh dua, yang bahasa bikin kalimat. Nggak usah dikerjain semua hari ini, aku cuma bawa biar kamu nggak kaget nanti."
     },
     {
      "who": "narasi",
      "text": "Mikayla menatap catatan Salsa yang rapi, lengkap dengan tanggal dan tanda bintang untuk yang penting. Di sekolah, hidup berjalan dan menumpuk PR untuknya, tetapi tumpukan itu ternyata sudah dirapikan orang lain lebih dulu."
     },
     {
      "who": "narasi",
      "text": "Ada rasa aneh di dadanya, campuran terima kasih dan tidak enak hati. Ia tidak suka merepotkan. Tetapi wajah Salsa tidak menunjukkan repot sama sekali; mencatat PR memang bahasa sayangnya."
     },
     {
      "choice": {
       "prompt": "Catatan PR ada di tangan Mikayla. Teman-temannya menunggu, tidak menekan, sambil mengunyah kerupuk.",
       "options": [
        {
         "text": "Kerjakan yang paling ringan bareng-bareng sekarang",
         "arah": "sehat",
         "effects": {
          "fokus": 3,
          "kelompok": 3,
          "mental": 2
         },
         "flag": "z10_pr_bareng",
         "response": [
          {
           "who": "narasi",
           "text": "Mereka mengerjakan soal bahasa bertiga, dan kalimat contoh Rani selalu soal kucing. Mikayla tertawa lebih banyak daripada menulis, tetapi halamannya tetap selesai."
          },
          {
           "who": "Salsa",
           "text": "Tuh kan, bisa. Besok-besok kalau ada PR lagi aku catatin, kamu nggak usah panik duluan."
          }
         ]
        },
        {
         "text": "Minta kerjakan semua PR hari ini juga supaya beres",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "stamina": -2,
          "fokus": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Baru satu halaman, kepala Mikayla sudah penuh dan tulisan Rani mulai miring. Salsa menutup buku itu dengan tegas seperti menutup pintu yang berangin."
          },
          {
           "who": "Salsa",
           "text": "Nggak. Kita datang buat main, bukan buat bikin kamu pusing. Sisanya besok-besok, dicicil. Kata ibumu juga gitu, aku dengar tadi."
          }
         ]
        },
        {
         "text": "Simpan catatannya dan bilang nanti saja",
         "arah": "abaikan",
         "effects": {
          "stres": 1,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Catatan itu masuk tas dengan rapi, tetapi pikiran Mikayla tetap mengunjunginya beberapa kali sore itu, seperti gigi goyang yang tidak bisa tidak disentuh lidah."
          },
          {
           "who": "narasi",
           "text": "Rani menyadari dan mengalihkan pembicaraan ke kucing perpustakaan dengan detail yang sangat tidak penting dan sangat membantu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "Mikayla",
      "text": "Makasih ya udah dicatatin. Aku kira pulang sekolah nanti aku bakal kaget sendirian."
     },
     {
      "who": "Salsa",
      "text": "Nggak bakal. Kamu punya kami. Kami ini sistem peringatan dini, cuma Rani alarmnya kekencangan."
     },
     {
      "who": "Rani",
      "text": "Alarm kencang itu berguna. Buktinya bangku Kayla aman sampai sekarang."
     }
    ]
   },
   {
    "bg": "teras",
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
      "text": "Sesudah makan, mereka pindah ke teras karena Rani menuntut melihat pot kangkung secara langsung, seperti mengunjungi artis. Pot kedua sudah bertunas, dan Rani berlutut di depannya dengan hormat yang berlebihan."
     },
     {
      "who": "Rani",
      "text": "Ini adiknya? Yang tadi kita makan kakaknya? Keluarga ini cepat sekali besarnya. Kayla, kamu petani beneran sekarang."
     },
     {
      "who": "Mikayla",
      "text": "Jangan ditiup, jangan disentuh daunnya. Cek tanahnya pakai stik kalau mau tahu dia haus apa nggak. Sini aku ajarin."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengajari mereka cara mengecek kelembapan tanah, dan untuk pertama kalinya dalam berminggu-minggu ia jadi orang yang mengajari, bukan yang dijaga. Rasanya seperti menemukan kembali sepatu lama yang masih pas."
     },
     {
      "who": "narasi",
      "text": "Salsa bertanya soal label stik es krim dan tertawa membaca tulisannya: jangan disiram karena panik. Ia bilang kalimat itu harusnya ditempel juga di kelas, di dekat papan pengumuman ulangan."
     },
     {
      "who": "Salsa",
      "text": "Kamu nulis itu buat kangkung atau buat kamu sendiri, Kayla?"
     },
     {
      "who": "Mikayla",
      "text": "...Dua-duanya kayaknya. Tapi jangan bilang-bilang."
     },
     {
      "choice": {
       "prompt": "Rani ingin menanam sesuatu juga di pot kosong terakhir. Benihnya ada, waktunya ada, keputusannya di Mikayla.",
       "options": [
        {
         "text": "Tanam pot teman bertiga, labelnya ditulis bersama",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mood": 3,
          "mental": 2
         },
         "flag": "z10_pot_teman",
         "response": [
          {
           "who": "narasi",
           "text": "Labelnya berbunyi: pot Rani Salsa Kayla, jangan panik. Tulisannya tiga gaya huruf berbeda dan tidak ada yang lurus. Mikayla menancapkannya seperti bendera kecil."
          },
          {
           "who": "Rani",
           "text": "Nanti panennya aku datang lagi. Ini janji resmi, ada tanamannya, nggak bisa kabur."
          }
         ]
        },
        {
         "text": "Tolak, takut potnya nanti tidak terawat",
         "arah": "abaikan",
         "effects": {
          "kelompok": -1,
          "mood": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rani kecewa tiga detik, lalu sudah sibuk menamai tunas pot kedua. Mikayla lega sekaligus menyesal, dua rasa yang akhir-akhir ini sering datang berbarengan."
          },
          {
           "who": "Salsa",
           "text": "Nggak apa-apa. Nanti kalau kamu udah mau, kami datang lagi. Potnya nggak ke mana-mana."
          }
         ]
        },
        {
         "text": "Biarkan Rani menanam sendiri tanpa diajari",
         "arah": "konflik",
         "effects": {
          "stres": 2,
          "kelompok": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rani menabur benih seperti memberi makan ayam. Mikayla menahan diri empat detik penuh sebelum akhirnya turun tangan membetulkan jaraknya sambil mengomel."
          },
          {
           "who": "Rani",
           "text": "Nah gitu dong, petani aslinya keluar. Aku memang nunggu kamu ngomel, Kayla. Kangen tahu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Angin siang menggerakkan daun kangkung dan ujung rambut mereka bertiga. Di teras yang kecil itu, tidak ada yang membicarakan latihan selama hampir satu jam, dan Mikayla baru sadar sesudahnya bahwa ia tidak merindukan topik itu sama sekali."
     },
     {
      "who": "narasi",
      "text": "Pot teman itu akan butuh berminggu-minggu, dan anehnya pikiran itu menyenangkan: ada alasan tertulis di stik es krim untuk mereka datang lagi.",
      "jika": "z10_pot_teman"
     },
     {
      "who": "narasi",
      "text": "Salsa memotret teras itu sebelum masuk, katanya untuk bukti bahwa Kayla punya kebun dan mereka saksinya.",
      "tanpa": "z10_pot_teman"
     }
    ]
   },
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "senang"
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
      "text": "Permainan kata dimulai dari Salsa yang bosan kalah main kartu. Aturannya: sebut kata dari huruf terakhir kata sebelumnya, tidak boleh nama orang, dan yang mikir kelamaan harus makan jeruk ekstra sebagai hukuman yang tidak terasa seperti hukuman."
     },
     {
      "who": "Rani",
      "text": "Selendang. G. Ayo Kayla, G itu gampang. Gajah, gitar, guling—eh aku nggak boleh bantu ya."
     },
     {
      "who": "Mikayla",
      "text": "Guling. Terus Salsa, G lagi. Maaf ya, aku jahat."
     },
     {
      "who": "Salsa",
      "text": "Kalian berdua sengaja. G... gerimis! S. Rani, silakan menderita."
     },
     {
      "who": "narasi",
      "text": "Permainan itu berjalan jauh dari sanggar: gerimis, sate, ember, rendang, gorden, nasi, ikan, nanas. Mikayla tertawa sampai perutnya sakit dengan cara yang sehat, dan tidak ada yang mengingatkannya untuk hati-hati tertawa."
     },
     {
      "minigame": "bahasa",
      "title": "Sambung Kata di Atas Tikar",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Di tengah permainan, Rani keceplosan menyebut latihan kemarin, lalu berhenti seperti menabrak pintu kaca. Ruangan jadi sunyi setengah detik yang panjang. Salsa menatap karpet. Semua orang menunggu Mikayla."
     },
     {
      "choice": {
       "prompt": "Kata latihan sudah terucap. Teman-temannya menahan napas, takut salah bicara di rumah orang yang sedang cedera.",
       "options": [
        {
         "text": "Bilang tidak apa-apa dan tanya kabar latihan secukupnya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "kelompok": 3,
          "stres": -2
         },
         "flag": "z10_tanya_latihan",
         "response": [
          {
           "who": "Mikayla",
           "text": "Nggak apa-apa, Rani. Aku tahu latihan tetap jalan. Cerita dikit aja, yang lucu-lucu. Yang bikin aku pengin lari ke sanggar, skip dulu."
          },
          {
           "who": "narasi",
           "text": "Rani bercerita soal musik yang sempat mati di tengah dan Kak Lia yang tetap menghitung dengan tepuk tangan. Mikayla mendengarkan dan ternyata ia sanggup. Sanggup itu kabar besar yang datang dengan suara kecil."
          }
         ]
        },
        {
         "text": "Minta jangan bahas sanggar sama sekali hari ini",
         "arah": "konflik",
         "effects": {
          "mental": -1,
          "kelompok": -1,
          "stres": 1
         },
         "flag": "z10_tutup_sanggar",
         "response": [
          {
           "who": "Mikayla",
           "text": "Hari ini jangan bahas sanggar ya. Aku lagi nggak bisa dengar. Besok-besok mungkin bisa, tapi hari ini nggak."
          },
          {
           "who": "Salsa",
           "text": "Oke. Gampang itu. Kita punya topik kucing, puding, sama kangkung. Cukup buat seminggu."
          }
         ]
        },
        {
         "text": "Pura-pura tidak dengar dan lanjut permainan",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Permainan lanjut, tetapi ada yang menggantung di udara seperti bau hujan yang tidak jadi turun. Rani jadi lebih hati-hati, dan hati-hati itu justru terasa lebih jauh."
          },
          {
           "who": "narasi",
           "text": "Mikayla menyesal tidak bilang apa-apa, tetapi momennya sudah lewat. Ia mencatat dalam hati: lain kali, bilang saja."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "Rani",
      "text": "Kayla, aku mau bilang sesuatu tapi jangan ketawa. Sanggar tanpa kamu tuh... hitungannya sama, tapi rasanya beda. Udah, itu aja. Jangan dibahas."
     },
     {
      "who": "Mikayla",
      "text": "Nggak ketawa kok. Makasih, Rani. Aku juga kangen. Tapi aku nggak mau balik sebelum waktunya, nanti malah lama lagi."
     },
     {
      "who": "narasi",
      "text": "Salsa membagikan jeruk terakhir tanpa komentar, seperti wasit yang tahu pertandingan barusan penting dan tidak perlu dirayakan berlebihan."
     }
    ]
   },
   {
    "bg": "warung",
    "chars": [
     {
      "id": "chevyta",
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
      "text": "Sore harinya camilan di rumah menipis dan tiga anak di tikar mulai menatap toples kosong dengan penuh arti. Chevyta menawarkan diri ke warung, dengan syarat daftar titipannya jelas dan tidak berubah di tengah jalan."
     },
     {
      "who": "Chevyta",
      "text": "Ibu ke warung pojok. Tulis mau apa, yang masuk akal. Rani, masuk akal itu artinya tidak semua rak."
     },
     {
      "who": "Rani",
      "text": "Aku cuma mau satu hal, Tante. Satu hal yang besar. Bercanda. Es teh sama keripik, itu dua hal kecil."
     },
     {
      "who": "narasi",
      "text": "Mikayla menulis daftar titipan dengan rapi, lengkap dengan uang patungan yang dihitung Salsa dua kali. Ada rasa seru yang sederhana dalam menitip jajan, seperti hari-hari biasa sebelum cedera, cuma kakinya tidak ikut pergi."
     },
     {
      "minigame": "jajan",
      "title": "Daftar Titipan Warung Pojok",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Di warung, penjualnya menanyakan kabar Mikayla yang sudah lama tidak mampir sore-sore. Chevyta menjawab secukupnya: sedang istirahat dulu, di rumah ada teman-temannya, dan titipan hari ini bukti seleranya tidak ikut cedera."
     },
     {
      "who": "Penjual",
      "text": "Titip salam ya, Bu. Bilang warungnya nggak ke mana-mana, es tehnya juga. Sembuh pelan-pelan aja, nggak usah buru-buru."
     },
     {
      "choice": {
       "prompt": "Ibu pulang membawa titipan dan salam dari warung. Mikayla mendengar salam itu sambil memegang es teh dingin.",
       "options": [
        {
         "text": "Terima salamnya dan titip terima kasih untuk besok",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "mood": 3,
          "ibu": 1
         },
         "flag": "z10_salam_warung",
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, besok kalau ke warung lagi bilang makasih ya. Bilang aku lagi ngumpulin tenaga, nanti mampir sendiri."
          },
          {
           "who": "narasi",
           "text": "Enak rasanya diingat oleh warung pojok. Dunia ternyata menyimpan tempatnya di banyak tempat kecil, bukan cuma di formasi sanggar."
          }
         ]
        },
        {
         "text": "Merasa sedih karena semua orang tahu ia cedera",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "mood": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Es tehnya tetap enak, tetapi ada pahit kecil yang bukan dari teh. Mikayla tidak suka jadi kabar di gang, bahkan kabar yang disampaikan dengan sayang."
          },
          {
           "who": "Salsa",
           "text": "Orang nanya karena peduli, Kayla. Tapi kalau kamu nggak suka, besok-besok ibumu bisa jawab pendek aja. Ya kan, Tante?"
          }
         ]
        },
        {
         "text": "Bilang besok mau ke warung sendiri apa pun katanya",
         "arah": "paksa",
         "effects": {
          "fisik": -1,
          "stres": 2,
          "ibu": -1
         },
         "response": [
          {
           "who": "Chevyta",
           "text": "Ke warungnya nanti kalau memang sudah waktunya dan kita tanya dulu arahannya. Bukan karena gengsi sama es teh."
          },
          {
           "who": "narasi",
           "text": "Mikayla manyun ke sedotannya. Rani, yang biasanya membela semua rencana nekat, kali ini diam saja dan mengunyah keripik. Itu tanda yang jelas."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Jajan sore itu habis dengan kecepatan yang membanggakan. Tikar penuh remah, dan tidak ada yang peduli. Chevyta pura-pura tidak melihat remah itu dari dapur, hadiah kecil untuk hari yang berjalan baik."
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
      "id": "rani",
      "pos": "tengah",
      "expr": "netral"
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
      "text": "Menjelang pulang, Rani dan Salsa mampir ke kamar Mikayla untuk melihat buku catatan yang sekarang isinya campuran hitungan tari dan tanggal tanaman. Rani membacanya seperti membaca novel, lengkap dengan suara dramatis."
     },
     {
      "who": "Rani",
      "text": "Hari hujan. Satu tunas rebah. Besok dicek. Kayla, ini tegang banget. Terus halamannya mana, tunasnya hidup nggak?"
     },
     {
      "who": "Mikayla",
      "text": "Hidup. Yang tadi kamu makan itu dia. Udah besar, udah dipanen, udah masuk perut kamu."
     },
     {
      "who": "Rani",
      "text": "Aku makan tokoh utama?! Salsa, aku jahat banget hari ini."
     },
     {
      "who": "narasi",
      "text": "Salsa melihat selendang yang terlipat rapi di kursi dan tidak menyentuhnya. Ia cuma bertanya apakah selendang itu pernah dicuci selama Mikayla istirahat, pertanyaan praktis yang anehnya membuat Mikayla lega."
     },
     {
      "who": "Salsa",
      "text": "Nanti kalau kamu balik, selendangnya harus wangi. Itu aja saranku. Sisanya urusan Kak Lia sama badan kamu."
     },
     {
      "choice": {
       "prompt": "Buku catatan terbuka di halaman kosong. Rani memegang pensil dan menatap Mikayla dengan mata memohon.",
       "options": [
        {
         "text": "Biarkan mereka menulis satu halaman untuk hari ini",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mental": 3,
          "mood": 3
         },
         "flag": "z10_halaman_teman",
         "response": [
          {
           "who": "narasi",
           "text": "Rani menulis dengan huruf besar: hari ini kami datang, kangkungnya enak, Kayla tetap Kayla. Salsa menambahkan tulisan kecil di bawahnya: PR sudah dicatat, jangan panik."
          },
          {
           "who": "narasi",
           "text": "Mikayla membaca halaman itu dua kali sesudah mereka pulang. Bukunya sekarang punya saksi lain selain pot di teras."
          }
         ]
        },
        {
         "text": "Tutup bukunya, itu catatan pribadi",
         "arah": "konflik",
         "effects": {
          "kelompok": -1,
          "mental": -1
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Jangan, itu punyaku. Isinya ada yang jelek-jelek juga, hari aku marah-marah."
          },
          {
           "who": "Rani",
           "text": "Oke, oke. Tapi hari ini tetap hari bagus, mau ditulis apa nggak. Aku saksinya, Salsa saksinya."
          }
         ]
        },
        {
         "text": "Tulis sendiri nanti malam, sekarang main dulu",
         "arah": "abaikan",
         "effects": {
          "mood": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Buku itu ditutup dan mereka kembali ke tikar untuk babak terakhir permainan kata. Halaman kosongnya menunggu dengan sabar, seperti semua hal baik akhir-akhir ini."
          },
          {
           "who": "narasi",
           "text": "Malamnya Mikayla benar-benar menulisnya, dan tulisannya lebih panjang dari biasanya karena hari itu memang panjang dengan cara yang baik."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di pintu, Rani memeluk Mikayla hati-hati sekali, seperti memeluk barang pecah belah, lalu kesal sendiri karena terlalu hati-hati dan memeluknya sekali lagi dengan normal."
     },
     {
      "who": "Rani",
      "text": "Minggu depan kami datang lagi. Giliran Salsa bawa yang heboh. Kamu siapin kangkung babak dua."
     },
     {
      "who": "Mikayla",
      "text": "Kangkung nggak bisa dijadwal kayak gitu, Rani. Tapi aku usahain. Dia yang mutusin."
     }
    ]
   },
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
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
      "text": "Rumah kembali sunyi sesudah pintu ditutup, tetapi sunyinya berbeda. Ada remah di tikar, gelas kosong tiga, dan bau puding yang tertinggal. Mikayla duduk di sofa dan merasa capek yang enak, capek orang yang harinya penuh."
     },
     {
      "who": "Chevyta",
      "text": "Capek? Ibu lihat kamu ketawa terus. Badanmu bagaimana, jujur."
     },
     {
      "who": "Mikayla",
      "text": "Capek dikit. Tapi capeknya kayak habis main, bukan kayak habis nahan. Aku mau mandi terus tidur cepet."
     },
     {
      "who": "narasi",
      "text": "Chevyta membereskan tikar tanpa menyuruh Mikayla membantu, dan kali ini Mikayla tidak protes. Ia belajar bahwa menerima bantuan di hari yang baik sama pentingnya dengan di hari yang buruk."
     },
     {
      "who": "narasi",
      "text": "Di kulkas, kertas rencana pagi tadi masih menempel. Tiga kegiatan, semuanya terlaksana, tidak ada yang berlari. Mikayla menatapnya dan merasa seperti pelatih yang rencananya berhasil tanpa drama."
     },
     {
      "who": "narasi",
      "text": "Ia teringat ketakutannya semalam bahwa teman-temannya akan bosan dan pulang cepat. Kenyataannya mereka harus diingatkan jam pulang dua kali, dan Rani masih sempat mencuri satu keripik terakhir dari toples yang katanya sudah kosong."
     },
     {
      "choice": {
       "prompt": "Malam datang. Mikayla bisa langsung tidur, atau menulis dulu selagi harinya masih hangat di kepala.",
       "options": [
        {
         "text": "Tulis tiga baris saja, lalu tidur lebih awal",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "tidur": 3,
          "stres": -2
         },
         "flag": "z10_tiga_baris",
         "response": [
          {
           "who": "narasi",
           "text": "Tiga barisnya: Rani dan Salsa datang. Kangkungku dimakan dan dipuji. Aku tetap Kayla walaupun belum latihan. Ia menutup buku sebelum sempat menambahkan yang sedih-sedih."
          },
          {
           "who": "narasi",
           "text": "Tidurnya malam itu nyenyak dengan cara yang sudah lama tidak ia kenal, tanpa menghitung hari sebelum mata terpejam."
          }
         ]
        },
        {
         "text": "Begadang membalas pesan dan melihat foto hari ini",
         "arah": "paksa",
         "effects": {
          "tidur": -3,
          "stamina": -2,
          "mood": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Foto-foto itu lucu dan pesan Rani tidak ada habisnya. Jam sepuluh, mata Mikayla sudah berat tetapi tangannya masih menggulir, takut hari baik itu selesai kalau ia tidur."
          },
          {
           "who": "Chevyta",
           "text": "Harinya tidak akan kabur, Kayla. Besok fotonya masih ada. Tidur, ya. Badanmu lagi kerja malam ini."
          }
         ]
        },
        {
         "text": "Tidur tanpa menulis apa-apa",
         "arah": "abaikan",
         "effects": {
          "tidur": 2,
          "mental": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia tidur cepat dan bangun dengan ingatan yang masih jelas: puding miring, alarm Rani, catatan Salsa. Tidak semua hari baik harus ditulis supaya nyata."
          },
          {
           "who": "narasi",
           "text": "Pagi harinya ia menulis juga akhirnya, karena beberapa hari memang sayang kalau cuma disimpan di kepala."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "Mikayla",
      "text": "Bu, tadi aku takut mereka bosan. Ternyata yang bosan itu cuma pikiranku semalam."
     },
     {
      "who": "Chevyta",
      "text": "Pikiran malam memang suka melebih-lebihkan. Makanya kita cek pakai hari yang sebenarnya. Hari ini buktinya."
     },
     {
      "who": "narasi",
      "text": "Di teras, pot-pot itu diam di bawah lampu gang. Di dalam, Mikayla tidur dengan perut kenyang dan jadwal minggu depan yang untuk pertama kalinya berisi sesuatu selain menunggu."
     }
    ]
   },
   {
    "bg": "teras",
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
      "text": "Minggu pagi, Mikayla mengecek pot-potnya dengan stik seperti biasa, lalu duduk di kursi biru sambil minum susu. Gang masih sepi. Ada suara sapu tetangga dan burung yang sama, yang dulu terdengar seperti ejekan dan sekarang cuma terdengar seperti pagi."
     },
     {
      "who": "Chevyta",
      "text": "Hari ini rencananya apa, petani? Ibu mau ke pasar sebentar, kamu di rumah sama buku dan potmu."
     },
     {
      "who": "Mikayla",
      "text": "Aku mau cicil PR yang matematika. Dikit aja. Terus baca. Terus mungkin nulis surat buat Kak Lia? Nggak usah dikirim juga nggak apa-apa."
     },
     {
      "who": "narasi",
      "text": "Ia memikirkan surat itu sejak kemarin. Bukan surat minta izin latihan, bukan surat sedih. Cuma kabar: ia di rumah, menanam kangkung, teman-temannya datang, dan ia mengikuti arahan walaupun kadang kesal."
     },
     {
      "who": "narasi",
      "text": "Chevyta tidak buru-buru menyuruh mengirim. Ia tahu beberapa tulisan memang untuk penulisnya dulu, dan keputusan mengirim bisa datang belakangan seperti daun yang membuka sendiri."
     },
     {
      "who": "narasi",
      "text": "Di meja teras ada sisa jeruk kemarin dan buku catatan yang halamannya bertambah satu. Mikayla membuka halaman teman-temannya sekali lagi sebelum mulai PR, seperti pemanasan sebelum hari yang biasa."
     },
     {
      "choice": {
       "prompt": "Kertas surat ada di meja teras. Mikayla memegang pensil dan memikirkan kalimat pertama untuk Kak Lia.",
       "options": [
        {
         "text": "Tulis kabar jujur dan minta Ibu kirimkan fotonya",
         "arah": "sehat",
         "effects": {
          "pelatih": 4,
          "mental": 3,
          "motivasi": 2
         },
         "flag": "z10_surat_kaklia",
         "response": [
          {
           "who": "narasi",
           "text": "Suratnya pendek dan tulisannya miring di akhir karena capek, tetapi isinya jelas. Kak Lia membalas sore itu: terima kasih kabarnya, tempatmu aman, dan kangkungmu terkenal sekarang di sanggar."
          },
          {
           "who": "Mikayla",
           "text": "Bu, kangkungku terkenal. Aku belum balik aja tanaman aku udah duluan. Nggak apa-apa deh, dia memang kerja keras."
          }
         ]
        },
        {
         "text": "Tulis tapi simpan di buku, belum berani kirim",
         "arah": "abaikan",
         "effects": {
          "mental": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Surat itu dilipat dan diselipkan di buku catatan, di antara hari hujan dan hari teman datang. Menulisnya saja sudah membuat dadanya lebih longgar."
          },
          {
           "who": "narasi",
           "text": "Suatu hari nanti mungkin ia akan menceritakannya langsung. Untuk sekarang, kertas itu cukup jadi bukti bahwa ia pernah ingin bercerita."
          }
         ]
        },
        {
         "text": "Tulis surat minta boleh latihan lebih cepat",
         "arah": "paksa",
         "effects": {
          "pelatih": -1,
          "stres": 2,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kalimat-kalimatnya terdengar seperti merengek bahkan di telinganya sendiri. Mikayla membaca ulang, manyun, lalu mencoret separuh dan menulis ulang bagian kangkungnya saja."
          },
          {
           "who": "Mikayla",
           "text": "Nggak jadi yang itu, Bu. Kak Lia pasti tahu aku pengin cepat. Nggak usah ditulis besar-besar."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Siang itu PR matematika tercicil dua halaman, tidak lebih. Mikayla menutup bukunya sebelum pusing, dan merasa bangga dengan cara yang baru: bangga karena berhenti tepat waktu, bukan karena memaksa sampai habis."
     },
     {
      "who": "Mikayla",
      "text": "Bu, ternyata berhenti itu juga bisa direncanain ya. Bukan cuma kalau udah nggak kuat."
     },
     {
      "who": "Chevyta",
      "text": "Itu pelajaran yang orang dewasa saja banyak yang belum bisa, Kayla. Kamu belajarnya dari kangkung dan PR. Lumayan juga gurumu."
     }
    ]
   }
  ]
 },
 {
  "id": "z11",
  "insertAfterKey": "y11",
  "fase": "Kelas 6 SD",
  "title": "Pemanasan Bukan Pembuka",
  "subtitle": "Kelas 6 SD — kembali berlatih dengan porsi yang jelas, sinyal berhenti yang dihormati, dan tubuh yang diajak bicara",
  "scenes": [
   {
    "bg": "kamar",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "tekad"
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
      "text": "Pagi pertama kelas enam, Mikayla bangun sebelum alarm lagi, tetapi kali ini bukan karena cemas. Seragamnya sudah tergantung rapi, tas sekolah dan tas sanggar berdiri berdampingan di dekat pintu seperti dua janji yang sama-sama penting."
     },
     {
      "who": "narasi",
      "text": "Di meja ada kertas jadwal minggu ini yang dibuat bersama Ibu dan Kak Lia: hari sekolah, hari latihan, hari kosong yang sengaja dikosongkan. Dulu hari kosong terasa seperti kekalahan. Sekarang hari kosong punya kotak sendiri dan tidak perlu minta maaf."
     },
     {
      "who": "Chevyta",
      "text": "Sarapan dulu yang benar, Kayla. Kelas enam tidak akan mulai tanpa kamu, tapi perut kosong bisa membuat pagi terasa lebih panjang dari aslinya."
     },
     {
      "who": "Mikayla",
      "text": "Bu, hari ini latihan pertamaku yang porsinya naik lagi. Aku senang, tapi perutku kayak ada kupu-kupu yang latihan formasi."
     },
     {
      "who": "Chevyta",
      "text": "Kupu-kupu boleh ikut, asal tidak pegang kemudi. Kamu sudah tahu aturannya: pemanasan penuh, minum, berhenti kalau badan memberi sinyal, dan cerita ke Kak Lia, bukan disimpan."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengangguk sambil mengikat rambut. Aturan itu sudah ia dengar berkali-kali, tetapi pagi ini aturan itu terdengar seperti perlengkapan, sama seperti selendang dan botol minum. Bukan pagar yang mengurungnya, melainkan tali pengaman yang membuat ia berani naik."
     },
     {
      "who": "narasi",
      "text": "Ia memeriksa tas sanggarnya sekali lagi: selendang, baju ganti, botol minum penuh, bekal kecil, dan buku catatan yang sekarang punya halaman khusus untuk mencatat rasanya badan sesudah latihan."
     },
     {
      "choice": {
       "prompt": "Tas sudah siap, sarapan menunggu. Mikayla bisa berangkat dengan kepala penuh target, atau dengan rencana yang lebih sederhana.",
       "options": [
        {
         "text": "Tetapkan target hari ini: pulang dengan badan enak",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fisik": 2,
          "stres": -2
         },
         "flag": "z11_target_enak",
         "response": [
          {
           "who": "Mikayla",
           "text": "Targetku hari ini bukan gerakan paling susah, Bu. Targetku pulang masih bisa senyum dan besok masih pengin latihan lagi."
          },
          {
           "who": "Chevyta",
           "text": "Itu target penari yang mau menari lama. Ibu suka. Sekarang makan, kupu-kupunya juga perlu sarapan."
          }
         ]
        },
        {
         "text": "Janji pada diri sendiri harus mengejar semua ketertinggalan",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "mental": -2,
          "fisik": -1
         },
         "flag": "z11_kejar_semua",
         "response": [
          {
           "who": "narasi",
           "text": "Di kepalanya daftar ketertinggalan berbaris panjang seperti antrean kantin. Mikayla menatap daftar khayalan itu dan perutnya makin ramai, bukan oleh kupu-kupu, melainkan oleh beban yang ia buat sendiri."
          },
          {
           "who": "Chevyta",
           "text": "Wajahmu seperti mau ujian, bukan mau latihan. Ingat, Kayla, tidak ada yang menagih ketertinggalan hari ini. Kecuali kamu sendiri, dan kamu bisa berhenti menagih."
          }
         ]
        },
        {
         "text": "Tidak usah mikir apa-apa, jalani saja nanti",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "stres": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia makan sambil menatap jendela, membiarkan pikirannya kosong dengan sengaja. Kosong itu tidak bertahan lama, tetapi cukup untuk menghabiskan sarapan tanpa drama."
          },
          {
           "who": "narasi",
           "text": "Kadang tidak merencanakan perasaan juga perlu. Yang penting tasnya siap, perutnya isi, dan aturannya ia ingat."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di teras, kangkung pot kedua bergoyang kena angin pagi. Mikayla mengecek tanahnya dengan stik sebelum berangkat, kebiasaan yang sekarang sama otomatisnya dengan memakai sepatu."
     },
     {
      "who": "Mikayla",
      "text": "Aku berangkat ya. Kamu tumbuh pelan-pelan, aku latihan pelan-pelan. Nanti ketemu sore, kita bandingin siapa yang lebih sabar."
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
      "text": "Kelas enam ternyata ruangannya sama terangnya, hanya anak-anaknya merasa lebih besar. Bangku Mikayla dekat jendela, dan Rani langsung mengklaim bangku sebelahnya dengan kecepatan yang sudah dilatih bertahun-tahun."
     },
     {
      "who": "Rani",
      "text": "Kelas enam, Kayla. Tahun terakhir. Nanti kita ujian, lulus, terus jadi anak SMP yang misterius. Tapi hari ini kamu latihan dulu kan? Porsi baru?"
     },
     {
      "who": "Mikayla",
      "text": "Iya. Naik dikit. Kak Lia yang atur, aku yang lapor rasanya. Kayak kerja kelompok, tapi badanku anggotanya."
     },
     {
      "who": "narasi",
      "text": "Guru kelas membagikan jadwal semester dan berbicara soal tahun yang padat: ujian, tugas, perpisahan. Mikayla mencatat tanggal-tanggal pentingnya di buku yang sama dengan jadwal latihan, supaya dua hidupnya tidak saling menabrak diam-diam."
     },
     {
      "who": "narasi",
      "text": "Salsa mencondongkan badan dan membisikkan bahwa ia sudah membuat tabel belajar bersama untuk semester ini, dan nama Mikayla ada di dalamnya dengan hari-hari yang tidak bentrok sanggar. Salsa memang menganggap jadwal sebagai bentuk kasih sayang."
     },
     {
      "who": "Salsa",
      "text": "Kalau latihanmu berubah, bilang ya. Tabelnya bisa digeser. Tabel itu pelayan, bukan raja."
     },
     {
      "choice": {
       "prompt": "Jadwal semester penuh dan latihan sore menunggu. Mikayla menatap dua kalender yang harus hidup berdampingan.",
       "options": [
        {
         "text": "Tandai hari padat dan rencanakan istirahatnya sekalian",
         "arah": "sehat",
         "effects": {
          "fokus": 3,
          "mental": 3,
          "stres": -2
         },
         "flag": "z11_tandai_padat",
         "response": [
          {
           "who": "narasi",
           "text": "Ia memberi lingkaran kecil pada minggu ujian dan menulis di pinggirnya: tidur cukup, latihan ringan, tanya Kak Lia. Merencanakan istirahat terasa aneh dan dewasa sekaligus."
          },
          {
           "who": "Rani",
           "text": "Kamu sekarang menjadwalkan tidur. Kelas enam memang mengubah orang."
          }
         ]
        },
        {
         "text": "Bilang semua bisa dijalani tanpa mengurangi apa pun",
         "arah": "konflik",
         "effects": {
          "stres": 3,
          "mental": -1
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Bisa kok semua. Ujian bisa, latihan bisa, tugas bisa. Orang lain juga bisa."
          },
          {
           "who": "Salsa",
           "text": "Orang lain itu siapa? Yang aku kenal sih capek semua kalau sok bisa semua. Nanti kita lihat tabelnya bareng ya, jangan nekat sendirian."
          }
         ]
        },
        {
         "text": "Tutup jadwalnya, urusan nanti saja",
         "arah": "abaikan",
         "effects": {
          "stres": 1,
          "fokus": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Jadwal itu masuk tas dan Mikayla menatap papan tulis dengan tekad untuk memikirkan satu hari saja. Hari ini saja memang cukup, asal besok ia mau membuka jadwal itu lagi."
          },
          {
           "who": "narasi",
           "text": "Rani menyelipkan salinan jadwalnya sendiri ke buku Mikayla, berjaga-jaga, katanya, seperti payung di musim yang belum jelas."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Istirahat siang, Mikayla makan bekalnya sampai habis dan minum cukup, bukan karena disuruh, melainkan karena ia tahu sore nanti tubuhnya akan diminta bekerja dan tubuh yang bekerja berhak diberi bahan bakar."
     },
     {
      "who": "Rani",
      "text": "Dulu kamu suka skip makan kalau gugup. Sekarang bekalmu habis duluan dari aku. Siapa kamu dan ke mana Kayla yang lama?"
     },
     {
      "who": "Mikayla",
      "text": "Kayla yang lama capek, Rani. Yang ini mau nari lama, jadi makannya bener."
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
      "id": "rani",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sanggar sore itu berbau kayu, keringat anak-anak, dan minyak telon dari tas seseorang. Bau yang dulu membuat Mikayla sedih kalau teringat dari rumah, sekarang menyambutnya seperti ruangan yang memang menunggunya kembali."
     },
     {
      "who": "Kak Lia",
      "text": "Kumpul dulu sebelum musik. Hari ini kita bicara pemanasan. Bukan ceramah, tapi Kakak mau semua paham: pemanasan itu bukan pembuka yang bisa diskip kalau waktu mepet. Pemanasan itu bagian dari tari."
     },
     {
      "who": "narasi",
      "text": "Kak Lia menjelaskan dengan bahasa sederhana: badan yang dingin disuruh gerakan besar itu seperti karet yang ditarik mendadak. Ia tidak menatap Mikayla saat mengatakannya, dan Mikayla berterima kasih karena pelajaran itu untuk semua orang, bukan pengumuman tentang dirinya."
     },
     {
      "who": "Kak Lia",
      "text": "Mulai sekarang pemanasan kita punya urutan tetap dan tidak ada yang datang telat lalu langsung masuk formasi. Telat boleh, hidup memang begitu, tapi pemanasan tetap dikerjakan di pinggir sampai selesai."
     },
     {
      "who": "narasi",
      "text": "Anak-anak mengangguk, sebagian karena paham, sebagian karena suara Kak Lia memang tidak menyediakan pilihan lain. Mikayla berdiri di tempatnya dan merasakan lantai sanggar di telapak kakinya, dingin dan akrab."
     },
     {
      "minigame": "pemanasan",
      "title": "Urutan Pemanasan yang Tidak Diskip",
      "difficulty": 2
     },
     {
      "who": "narasi",
      "text": "Pemanasan berjalan pelan: napas, leher, bahu, lengan, lalu turun bertahap. Musiknya pelan dan Kak Lia menghitung dengan suara yang tidak mengejar siapa pun. Mikayla mengikuti tanpa menambah-nambah, dan itu ternyata butuh konsentrasi tersendiri."
     },
     {
      "choice": {
       "prompt": "Di tengah pemanasan, gerakan terasa gampang dan Mikayla tergoda melakukannya lebih besar dari contoh.",
       "options": [
        {
         "text": "Ikuti porsi contoh persis, simpan tenaga untuk latihan",
         "arah": "sehat",
         "effects": {
          "fisik": 3,
          "pelatih": 3,
          "mental": 2
         },
         "flag": "z11_porsi_persis",
         "response": [
          {
           "who": "narasi",
           "text": "Tangannya bergerak sebesar yang diminta, tidak lebih. Di cermin, ia melihat dirinya tidak paling heboh di ruangan, dan untuk pertama kalinya itu terasa seperti prestasi."
          },
          {
           "who": "Kak Lia",
           "text": "Bagus, Kayla. Itu namanya mengerti tugas gerakan. Pemanasan yang benar memang kelihatan sederhana."
          }
         ]
        },
        {
         "text": "Buat gerakannya lebih besar supaya kelihatan siap",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "stres": 2,
          "pelatih": -1
         },
         "response": [
          {
           "who": "Kak Lia",
           "text": "Kayla. Kecilkan. Kakak tahu kamu kangen, tapi pemanasan bukan tempat membuktikan apa-apa. Badanmu lagi diajak bangun, bukan disuruh kaget."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengecilkan gerakannya dengan pipi panas. Tidak ada yang menertawakannya. Rani bahkan ikut mengecilkan gerakannya sendiri, solidaritas tanpa kata."
          }
         ]
        },
        {
         "text": "Lakukan setengah hati sambil melamun",
         "arah": "abaikan",
         "effects": {
          "fisik": -1,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Pikirannya melayang ke PR dan kangkung dan bekal besok. Gerakannya jadi asal, dan Kak Lia menyadarinya lebih cepat daripada Mikayla sendiri."
          },
          {
           "who": "Kak Lia",
           "text": "Hadir, Kayla. Badanmu di sini, kepalamu juga diajak. Pemanasan yang dilamunkan itu sama saja tidak pemanasan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sesudah pemanasan, ruangan terasa lebih hangat dan anak-anak lebih siap. Mikayla menggerakkan bahunya sekali lagi dan menyadari tubuhnya menjawab dengan enak, seperti pintu yang engselnya baru diberi minyak."
     },
     {
      "who": "Mikayla",
      "text": "Kak, ternyata pemanasan yang bener itu enak ya. Dulu aku anggap itu bagian membosankan sebelum yang seru."
     },
     {
      "who": "Kak Lia",
      "text": "Yang seru cuma aman kalau yang membosankan dikerjakan. Catat itu di bukumu, kalimat Kakak yang ini boleh dikutip."
     }
    ]
   },
   {
    "bg": "sanggar",
    "chars": [
     {
      "id": "mikayla-sd",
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
      "text": "Sebelum masuk materi, Kak Lia memanggil Mikayla ke pinggir sebentar, bukan untuk merahasiakan sesuatu, melainkan untuk mengecek dengan cara yang sudah mereka sepakati: singkat, jelas, tanpa penonton."
     },
     {
      "who": "Kak Lia",
      "text": "Skala hari ini bagaimana? Badan, tidur, makan. Jawab pendek saja, Kakak tidak butuh karangan."
     },
     {
      "who": "Mikayla",
      "text": "Tidur cukup, makan habis, badan enak. Gugup dikit karena porsinya naik. Tapi gugupnya gugup senang, Kak."
     },
     {
      "who": "Kak Lia",
      "text": "Bagus. Hari ini kamu ikut materi utama, tapi pengulangan terakhir kamu lihat dari pinggir sambil minum. Bukan hukuman, itu memang porsimu minggu ini. Minggu depan kita lihat catatannya lagi."
     },
     {
      "who": "narasi",
      "text": "Dulu kalimat lihat dari pinggir akan terasa seperti diturunkan pangkat. Sekarang Mikayla mengangguk dan benar-benar mengerti: porsi itu tangga, dan anak tangga minggu ini memang segini tingginya."
     },
     {
      "who": "narasi",
      "text": "Kak Lia juga mengingatkan sinyal berhenti mereka: kalau ada yang tidak enak, angkat tangan, keluar formasi, duduk, cerita. Tidak ada yang akan marah, tidak ada nilai yang dikurangi, dan musik bisa jalan terus tanpa drama."
     },
     {
      "choice": {
       "prompt": "Sinyal berhenti sudah jelas. Mikayla bisa menerimanya sebagai alat, atau diam-diam berjanji tidak akan memakainya.",
       "options": [
        {
         "text": "Ulangi aturannya dengan kata-kata sendiri supaya nempel",
         "arah": "sehat",
         "effects": {
          "pelatih": 4,
          "mental": 3,
          "fisik": 2
         },
         "flag": "z11_sinyal_jelas",
         "response": [
          {
           "who": "Mikayla",
           "text": "Kalau nggak enak, angkat tangan, keluar, duduk, cerita. Nggak nunggu lagu selesai, nggak pura-pura kuat."
          },
          {
           "who": "Kak Lia",
           "text": "Persis. Dan Kakak tambahi: berhenti tepat waktu itu keterampilan penari, sama seperti hafalan. Kamu lagi melatih itu juga."
          }
         ]
        },
        {
         "text": "Mengangguk tapi dalam hati berjanji tidak akan berhenti",
         "arah": "paksa",
         "effects": {
          "mental": -2,
          "stres": 3,
          "fisik": -1
         },
         "flag": "z11_janji_nekat",
         "response": [
          {
           "who": "narasi",
           "text": "Janji diam-diam itu terasa gagah selama tiga detik, lalu terasa seperti beban. Mikayla tahu persis ke mana janji semacam itu pernah membawanya: ke kursi biru di teras, berminggu-minggu."
          },
          {
           "who": "narasi",
           "text": "Ia membatalkan janji itu dalam hati sebelum musik mulai. Membatalkan janji nekat ternyata juga butuh keberanian, dan ia punya cukup."
          }
         ]
        },
        {
         "text": "Bilang terserah Kak Lia saja, ia ikut",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "pelatih": -1
         },
         "response": [
          {
           "who": "Kak Lia",
           "text": "Tidak bisa terserah Kakak, Kayla. Badanmu yang memberi sinyal, kamu yang harus dengar. Kakak bantu, tapi telinganya tetap punyamu."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk lebih sungguh-sungguh kali ini. Dipercaya menjaga diri sendiri ternyata lebih berat dan lebih enak daripada dijaga terus."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Musik dimulai dan formasi terbentuk. Tempat Mikayla masih tempatnya, dan selendang di tangannya terasa lebih ringan dari yang ia ingat, atau mungkin tangannya yang sekarang lebih tahu cara memegangnya."
     },
     {
      "who": "narasi",
      "text": "Hitungan pertama datang. Ia masuk tepat waktu, tidak lebih cepat untuk membuktikan apa-apa, dan ruangan itu menerima kepulangannya dengan cara paling baik: dengan berjalan seperti biasa."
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
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
     },
     {
      "id": "pelatih",
      "pos": "kanan",
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Materi hari itu bukan gerakan baru yang menakutkan, melainkan rangkaian lama yang dirapikan. Kak Lia memecahnya jadi bagian-bagian kecil dan meminta anak-anak menyahut irama dengan tepuk tangan sebelum badan ikut bergerak."
     },
     {
      "who": "Kak Lia",
      "text": "Dengar dulu, sahut dulu, baru gerak. Penari yang telinganya jalan tidak perlu badannya kerja dua kali."
     },
     {
      "minigame": "sahut-irama",
      "title": "Sahut Irama Sebelum Bergerak",
      "difficulty": 2
     },
     {
      "who": "narasi",
      "text": "Tepuk tangan memenuhi ruangan, kadang kompak kadang berantakan seperti hujan di atap seng. Mikayla tertawa ketika Rani menyahut terlalu semangat dan kehilangan hitungan, lalu menemukan hitungannya lagi dengan wajah tidak berdosa."
     },
     {
      "who": "narasi",
      "text": "Ketika badan akhirnya ikut bergerak, rangkaiannya terasa lebih gampang karena telinganya sudah hafal jalannya. Mikayla menyadari selama ini ia sering memaksa badan menghafal sendirian, padahal telinga bisa membantu banyak."
     },
     {
      "who": "Salsa",
      "text": "Enak ya kalau dipecah gini. Dulu kita langsung full terus bingung di tengah."
     },
     {
      "who": "Mikayla",
      "text": "Kak Lia kayaknya juga belajar sesuatu selama aku cedera. Latihannya sekarang lebih... ada tangganya."
     },
     {
      "choice": {
       "prompt": "Rangkaian selesai satu putaran dengan baik. Musik berhenti dan semua orang menatap Kak Lia, menunggu putaran berikutnya.",
       "options": [
        {
         "text": "Minum dulu di jeda dan cek rasanya badan",
         "arah": "sehat",
         "effects": {
          "fisik": 3,
          "hidrasi": 3,
          "mental": 2
         },
         "flag": "z11_jeda_minum",
         "response": [
          {
           "who": "narasi",
           "text": "Air minumnya turun setengah botol. Badannya hangat dan capek yang wajar, tidak ada sinyal aneh. Mikayla mencatatnya dalam hati untuk buku catatannya nanti."
          },
          {
           "who": "Kak Lia",
           "text": "Lihat, jeda itu dipakai, bukan ditunggu sambil berdiri. Contoh yang bagus tidak harus diumumkan."
          }
         ]
        },
        {
         "text": "Minta putaran tambahan selagi masih semangat",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, sekali lagi dong. Tadi aku hampir sempurna, yang bagian putarnya doang yang kurang."
          },
          {
           "who": "Kak Lia",
           "text": "Hampir sempurna itu hasil hari ini yang bagus. Kita simpan yang sempurna untuk minggu-minggu depan, supaya ada yang ditunggu."
          }
         ]
        },
        {
         "text": "Duduk menyendiri dan tidak ikut ngobrol jeda",
         "arah": "abaikan",
         "effects": {
          "mood": -1,
          "kelompok": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Ia duduk di pojok dengan botol minum, mendengarkan teman-temannya tertawa dari jauh. Istirahat memang perlu, tetapi menyendiri karena takut merepotkan itu beda rasanya."
          },
          {
           "who": "narasi",
           "text": "Rani datang dan duduk di sebelahnya tanpa bertanya, membawa serta keributannya. Pojok itu jadi tidak sepi lagi."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Putaran kedua berjalan lebih rapi. Mikayla salah di satu perpindahan, menyadarinya, dan memperbaikinya di hitungan berikutnya tanpa berhenti dan tanpa mengomeli diri sendiri sepanjang lagu."
     },
     {
      "who": "Mikayla",
      "text": "Tadi aku salah tapi nggak panik. Dulu kalau salah, sisa lagunya aku habisin buat marah sama diri sendiri."
     },
     {
      "who": "Salsa",
      "text": "Kelihatan kok. Kamu sekarang salahnya sebentar doang. Itu kemajuan yang aneh tapi nyata."
     }
    ]
   },
   {
    "bg": "sanggar-sepi",
    "chars": [
     {
      "id": "mikayla-sd",
      "pos": "tengah",
      "expr": "lelah"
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
      "text": "Pengulangan terakhir dimulai dan Mikayla duduk di pinggir sesuai porsinya, botol minum di tangan, buku catatan di pangkuan. Dari pinggir, formasi itu kelihatan berbeda: ia bisa melihat pola besarnya, bukan cuma tempatnya sendiri."
     },
     {
      "who": "narasi",
      "text": "Ia melihat Rani selalu masuk sepersekian detik lebih cepat karena semangat, Salsa paling rapi di perpindahan, dan baris belakang sering ragu di hitungan yang sama. Hal-hal yang tidak pernah ia lihat saat sibuk menari di tengah."
     },
     {
      "who": "Kak Lia",
      "text": "Nah, itu gunanya pinggir. Penari yang pernah melihat formasinya dari luar akan menari lebih pintar di dalam. Tulis yang kamu lihat, nanti kita bahas."
     },
     {
      "who": "narasi",
      "text": "Mikayla menulis tiga pengamatan dengan cepat, takut lupa. Tulisannya jelek karena memangku buku, tetapi isinya membuat ia merasa seperti bagian dari tim pelatih selama lima menit yang menyenangkan."
     },
     {
      "who": "narasi",
      "text": "Ada rasa ingin ikut yang datang di bagian kesukaannya, datang seperti gelombang kecil lalu pergi lagi. Ia tidak melawannya dan tidak menurutinya. Ia cuma mengakuinya dalam hati: iya, aku kangen bagian itu, dan minggu depan mungkin giliranku."
     },
     {
      "choice": {
       "prompt": "Musik bagian kesukaannya sedang jalan dan tempatnya di formasi kosong. Buku catatan ada di pangkuannya.",
       "options": [
        {
         "text": "Tetap di pinggir dan selesaikan catatannya",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fokus": 3,
          "pelatih": 2
         },
         "flag": "z11_catatan_pinggir",
         "response": [
          {
           "who": "narasi",
           "text": "Catatannya selesai tepat saat musik berhenti. Mikayla menutup buku dengan perasaan menang yang tidak dilihat siapa pun, dan ternyata menang yang sunyi juga tetap menang."
          },
          {
           "who": "Kak Lia",
           "text": "Besok Kakak baca catatanmu. Kalau pengamatanmu benar, kita pakai buat latihan baris belakang."
          }
         ]
        },
        {
         "text": "Berdiri dan ikut gerakan kecil-kecil di pinggir",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Baru beberapa hitungan, Kak Lia sudah menatapnya dari seberang ruangan. Tatapan itu tidak marah, cuma mengingatkan, dan Mikayla duduk lagi sambil mengangkat dua tangan tanda menyerah."
          },
          {
           "who": "Mikayla",
           "text": "Iya, iya, duduk. Badanku yang gerak sendiri, Kak. Aku udah bilangin dia."
          }
         ]
        },
        {
         "text": "Main ponsel Ibu supaya tidak usah melihat",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Layar ponsel tidak semenarik formasi di depannya, dan Mikayla tahu itu sejak awal. Ia mematikannya lagi dan menonton dengan perasaan campur aduk yang ia biarkan saja."
          },
          {
           "who": "narasi",
           "text": "Melihat tanpa ikut memang ada sedihnya. Tetapi sedih sebentar di pinggir jauh lebih ringan daripada cedera lagi berminggu-minggu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Latihan ditutup dengan pendinginan yang sama seriusnya dengan pemanasan. Kak Lia tidak membiarkan siapa pun kabur ke tas sebelum napas mereka turun dan bahu mereka lemas kembali."
     },
     {
      "who": "Kak Lia",
      "text": "Pendinginan itu pamitan ke badan. Kalian sudah memakainya sore ini, sekarang bilang terima kasih dengan benar."
     }
    ]
   },
   {
    "bg": "jalan",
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
      "text": "Jalan pulang sore itu ramai oleh anak-anak sanggar yang lapar. Rani mengusulkan mampir jajan, Salsa mengingatkan besok ada tugas, dan Mikayla berjalan di tengah mereka dengan tas yang tidak terasa berat."
     },
     {
      "who": "Rani",
      "text": "Gimana rasanya balik porsi baru? Jujur. Kalau capek bilang capek, kami nggak akan lapor ke siapa-siapa kecuali ibumu, Kak Lia, dan Salsa."
     },
     {
      "who": "Mikayla",
      "text": "Capek enak. Kayak habis kerja beneran tapi nggak kelewatan. Besok pagi baru ketahuan benerannya, kata Kak Lia. Makanya aku harus catat."
     },
     {
      "who": "narasi",
      "text": "Mereka mampir membeli roti dan susu kotak, dimakan sambil jalan pelan. Tidak ada yang berlari. Rani yang biasanya jalan paling cepat menyesuaikan langkahnya tanpa diumumkan, dan Mikayla menyadarinya tanpa mengomentarinya."
     },
     {
      "who": "narasi",
      "text": "Di perempatan, Salsa bertanya soal minggu depan: porsinya naik lagi atau tetap. Mikayla menjawab bahwa itu tergantung catatan dan kontrol, bukan tergantung penginnya dia, dan jawaban itu keluar dengan tenang dari mulutnya sendiri."
     },
     {
      "choice": {
       "prompt": "Roti hampir habis dan rumah sudah dekat. Teman-temannya menunggu kabar apakah besok ia ikut kumpul belajar.",
       "options": [
        {
         "text": "Ikut belajar sebentar, pulang sebelum malam",
         "arah": "sehat",
         "effects": {
          "kelompok": 3,
          "fokus": 2,
          "tidur": 2
         },
         "flag": "z11_belajar_sebentar",
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku ikut, tapi sampai jam tujuh aja ya. Habis itu aku pulang, mandi, tidur. Bukan sok sibuk, memang jadwalku gitu."
          },
          {
           "who": "Salsa",
           "text": "Setuju. Belajar yang ada jam pulangnya itu belajar yang beneran. Rani, catat, kamu juga."
          }
         ]
        },
        {
         "text": "Ikut semua rencana sampai malam supaya tidak ketinggalan",
         "arah": "paksa",
         "effects": {
          "tidur": -3,
          "stamina": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Rani senang, Salsa menatap Mikayla lama. Tatapan Salsa itu seperti tatapan Kak Lia versi teman, dan Mikayla akhirnya mengoreksi rencananya sendiri sebelum sampai rumah."
          },
          {
           "who": "Mikayla",
           "text": "...Ya udah, sampai jam tujuh. Kalian ini galak semua sekarang. Aku dikelilingi pelatih."
          }
         ]
        },
        {
         "text": "Tolak semua, takut capek",
         "arah": "abaikan",
         "effects": {
          "kelompok": -1,
          "mood": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Penolakan itu aman tetapi sepi. Di rumah nanti ia akan bertanya-tanya apa yang mereka bahas, dan pertanyaan itu juga capek dengan caranya sendiri."
          },
          {
           "who": "Rani",
           "text": "Oke, tapi besok aku ceritain semua. Kamu nggak bakal ketinggalan kabar, aku korannya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di depan rumah, Mikayla melambai sampai teman-temannya belok di ujung gang. Terasnya menyambut dengan pot-pot yang diam dan lampu yang baru menyala."
     },
     {
      "who": "Mikayla",
      "text": "Bu, aku pulang. Latihannya beres, badanku enak, dan aku duduk di pinggir di pengulangan terakhir tanpa drama. Catat tanggalnya."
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
      "text": "Makan malam hari itu nasi, ayam, sayur, dan cerita yang tidak berhenti. Mikayla menceritakan pemanasan baru, sahut irama, catatannya dari pinggir, dan tatapan Kak Lia yang bisa menghentikan orang dari seberang ruangan."
     },
     {
      "who": "Chevyta",
      "text": "Ibu dengar ceritamu dan Ibu sadar satu hal: kamu tidak cerita soal gerakan paling susah. Kamu cerita soal caranya latihan. Itu beda dari dulu."
     },
     {
      "who": "Mikayla",
      "text": "Dulu aku cuma mikir hasil, Bu. Sekarang aku tahu hasil itu datangnya dari cara. Kayak kangkung. Semua-mua kayak kangkung sekarang, maaf ya."
     },
     {
      "who": "Chevyta",
      "text": "Tidak usah minta maaf. Guru yang baik memang kepakai di mana-mana, biarpun gurunya sayur."
     },
     {
      "who": "narasi",
      "text": "Sesudah makan, Mikayla membuka buku catatannya dan mengisi halaman latihan hari ini: porsi, rasanya badan, tidur semalam, dan satu kalimat soal pinggir formasi. Tulisannya rapi karena perutnya kenyang dan hatinya tenang."
     },
     {
      "who": "narasi",
      "text": "Chevyta membaca halaman itu atas izin Mikayla, lalu mengembalikannya tanpa coretan. Di rumah ini, catatan badan bukan laporan untuk dinilai, melainkan surat dari Mikayla untuk dirinya minggu depan."
     },
     {
      "choice": {
       "prompt": "Halaman catatan hampir selesai. Masih ada kolom kecil untuk rencana besok pagi.",
       "options": [
        {
         "text": "Tulis: cek badan pagi, sarapan, baru putuskan hari",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "fisik": 2,
          "fokus": 2
         },
         "flag": "z11_cek_pagi",
         "response": [
          {
           "who": "narasi",
           "text": "Rencana itu sederhana dan bisa dilakukan orang yang baru bangun tidur. Mikayla menutup buku dan merasa besok sudah setengah diurus."
          },
          {
           "who": "Chevyta",
           "text": "Ibu siapkan sarapannya, kamu yang cek badannya. Kerja kelompok kita jalan terus."
          }
         ]
        },
        {
         "text": "Tulis target besar untuk minggu depan sekalian",
         "arah": "paksa",
         "effects": {
          "stres": 2,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Target besar itu kelihatan gagah di kertas, tetapi Mikayla tahu porsi minggu depan bukan ia yang menentukan sendirian. Ia memberi tanda tanya besar di belakangnya."
          },
          {
           "who": "Mikayla",
           "text": "Itu target kalau badanku setuju, Bu. Tanda tanyanya penting."
          }
         ]
        },
        {
         "text": "Kosongkan kolomnya, besok ya besok",
         "arah": "abaikan",
         "effects": {
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kolom kosong itu menatapnya sebentar. Mikayla akhirnya menulis satu kata saja: sarapan. Kadang rencana memang cukup satu kata yang benar."
          },
          {
           "who": "narasi",
           "text": "Ibu membaca kata itu dan mengangguk seperti membaca rencana paling masuk akal minggu ini."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Malam itu ia mandi air hangat, menyiapkan seragam besok, dan tidur pada jam yang tertulis di jadwalnya sendiri. Tidak ada yang menyuruh dua kali."
     },
     {
      "who": "narasi",
      "text": "Di luar, gang sunyi. Di dalam, tubuh yang sore tadi bekerja sedang memperbaiki dirinya dalam tidur, pekerjaan sunyi yang dulu tidak pernah Mikayla hargai dan sekarang ia jaga seperti jadwal latihan."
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
      "text": "Pagi berikutnya adalah ujian sebenarnya, kata Kak Lia. Mikayla bangun dan sebelum melakukan apa-apa, ia duduk di tepi tempat tidur dan mendengarkan badannya seperti mendengarkan cuaca di luar jendela."
     },
     {
      "who": "narasi",
      "text": "Ada pegal wajar di tempat-tempat yang kemarin bekerja, tidak ada yang tajam, tidak ada yang aneh. Pegal itu bahkan terasa membanggakan, seperti tanda tangan latihan yang benar porsinya."
     },
     {
      "who": "Chevyta",
      "text": "Bagaimana laporan paginya, petani penari? Ibu sudah siapkan sarapan, tinggal dengar kabarnya."
     },
     {
      "who": "Mikayla",
      "text": "Pegal dikit, Bu, yang biasa. Nggak ada yang aneh. Aku catat dulu sebelum lupa. Kak Lia pasti nanya."
     },
     {
      "who": "narasi",
      "text": "Ia menulis laporan pagi itu dengan huruf yang masih mengantuk. Di bawahnya ia menambahkan: target kemarin tercapai, pulang masih bisa senyum. Kalimat itu ia garis bawahi dua kali."
     },
     {
      "who": "narasi",
      "text": "Sarapan berjalan santai. Hari ini tidak ada latihan, dan kotak kosong di jadwal tidak lagi terasa seperti lubang. Kotak itu berisi sekolah, PR secukupnya, dan sore yang bisa dipakai membaca di teras."
     },
     {
      "choice": {
       "prompt": "Hari tanpa latihan terbentang di depan. Mikayla bisa mengisinya dengan gelisah, atau memakainya sesuai namanya: pemulihan.",
       "options": [
        {
         "text": "Jalani hari kosongnya dengan sengaja dan senang",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "stamina": 3,
          "mood": 3
         },
         "flag": "z11_hari_kosong",
         "response": [
          {
           "who": "narasi",
           "text": "Sore itu ia membaca di teras sampai babnya selesai, menyiram pot yang memang perlu, dan tidak membuka video latihan sama sekali. Hari kosong ternyata bisa penuh tanpa jadi padat."
          },
          {
           "who": "Mikayla",
           "text": "Bu, ternyata aku bisa libur tanpa merasa bersalah. Baru tahu aku punya kemampuan itu."
          }
         ]
        },
        {
         "text": "Latihan sendiri diam-diam di kamar",
         "arah": "paksa",
         "effects": {
          "fisik": -3,
          "mental": -2,
          "stres": 3
         },
         "flag": "z11_latihan_diam",
         "response": [
          {
           "who": "narasi",
           "text": "Baru menggeser kursi, ia berhenti. Kamar yang sempit, badan yang baru bekerja kemarin, dan janji yang ia buat di depan Kak Lia, semuanya menatapnya bersamaan."
          },
          {
           "who": "Mikayla",
           "text": "Nggak. Nggak jadi. Aku nggak mau mulai lagi dari kursi biru gara-gara satu sore nekat."
          }
         ]
        },
        {
         "text": "Gelisah seharian menunggu latihan berikutnya",
         "arah": "abaikan",
         "effects": {
          "stres": 2,
          "mood": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Hari itu lewat dengan gelisah yang tidak menghasilkan apa-apa selain capek. Malamnya Mikayla menulis di catatan: hari kosong yang digelisahkan itu rugi dua kali."
          },
          {
           "who": "narasi",
           "text": "Pelajaran itu ia simpan untuk hari kosong berikutnya. Belajar istirahat ternyata sama seperti belajar gerakan: perlu pengulangan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Malamnya Kak Lia membalas foto catatan yang dikirim Ibu: bagus, porsi minggu depan kita bicarakan sesudah lihat catatan penuhnya. Tidak ada janji muluk, dan Mikayla justru tenang membacanya."
     },
     {
      "who": "Mikayla",
      "text": "Bu, dulu aku penginnya jawaban cepat. Sekarang jawaban yang pakai catatan itu rasanya lebih bisa dipegang."
     },
     {
      "who": "Chevyta",
      "text": "Karena catatannya punyamu sendiri, Kayla. Badanmu yang bicara, kita semua cuma mendengarkan dengan rapi."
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
      "text": "Latihan berikutnya di minggu yang sama, Kak Lia membuka dengan membaca pengamatan Mikayla dari pinggir. Baris belakang yang ragu di hitungan yang sama ternyata benar, dan hari itu mereka melatih hitungan itu khusus, pelan-pelan, tanpa menyalahkan siapa pun."
     },
     {
      "who": "Kak Lia",
      "text": "Ini hasil duduk di pinggir dengan mata terbuka. Kayla, terima kasih catatannya. Yang lain, belajar ya: istirahat yang benar itu tetap bagian dari tim."
     },
     {
      "who": "narasi",
      "text": "Mikayla merasa pipinya panas, tetapi kali ini panas yang enak. Rani menyikutnya pelan dan berbisik bahwa ia sekarang resmi jadi mata-mata formasi, jabatan yang menurut Rani lebih keren dari ketua."
     },
     {
      "who": "narasi",
      "text": "Pemanasan berjalan dengan urutan yang sama, dan tubuh Mikayla mengenal urutan itu seperti mengenal jalan pulang. Ada ketenangan dalam hal yang berulang dengan benar, ketenangan yang dulu ia kira membosankan."
     },
     {
      "who": "narasi",
      "text": "Porsinya hari itu sama seperti latihan sebelumnya, tidak naik, karena memang begitu tangganya. Mikayla menunggu rasa kecewa dan rasa itu tidak datang. Yang datang justru keinginan mengerjakan porsi yang sama dengan lebih rapi."
     },
     {
      "choice": {
       "prompt": "Porsi yang sama, hari yang baru. Mikayla bisa menganggapnya jalan di tempat, atau kesempatan memperdalam.",
       "options": [
        {
         "text": "Kerjakan porsi yang sama dengan perhatian penuh",
         "arah": "sehat",
         "effects": {
          "fisik": 3,
          "mental": 4,
          "motivasi": 3
         },
         "flag": "z11_porsi_sama",
         "response": [
          {
           "who": "narasi",
           "text": "Gerakan yang sama terasa berbeda ketika dikerjakan tanpa terburu-buru. Ia menemukan detail kecil di pergelangan tangan yang selama ini ia lewatkan karena sibuk mengejar yang besar."
          },
          {
           "who": "Kak Lia",
           "text": "Nah, itu. Penari besar itu bukan yang paling cepat naik porsi, tapi yang paling dalam di porsinya."
          }
         ]
        },
        {
         "text": "Minta porsinya dinaikkan hari ini juga",
         "arah": "konflik",
         "effects": {
          "stres": 2,
          "pelatih": -1,
          "mental": -1
         },
         "response": [
          {
           "who": "Kak Lia",
           "text": "Tidak hari ini. Catatanmu bagus, dan justru karena bagus kita tidak rusak dengan buru-buru. Minggu depan kita lihat lagi, sama-sama."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk, kecewa sebentar lalu lega. Ada orang dewasa yang menjaga tangganya, dan ia tidak harus jadi penjaga sekaligus pendakinya setiap saat."
          }
         ]
        },
        {
         "text": "Jalani seadanya karena merasa tidak maju",
         "arah": "abaikan",
         "effects": {
          "mental": -2,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Latihan yang seadanya terasa lebih lama dari latihan yang sungguh-sungguh. Di pendinginan, Mikayla menyesal dan menuliskannya jujur di catatan: hari ini aku setengah hati."
          },
          {
           "who": "narasi",
           "text": "Kak Lia membaca catatan itu nanti dan hanya membalas: terima kasih jujurnya, besok kita perbaiki. Jujur memang selalu jadi awal yang baik."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Pulang latihan, langit sore berwarna oranye yang berlebihan seperti lukisan anak kelas satu. Mikayla berjalan bersama teman-temannya, tas rapi, badan hangat, dan jadwal besok yang sudah ia kenal."
     },
     {
      "who": "Rani",
      "text": "Kamu beda sekarang, Kayla. Lebih... tenang. Aku agak takut, tapi bangga juga."
     },
     {
      "who": "Mikayla",
      "text": "Aku juga masih belajar, Rani. Bedanya sekarang aku tahu caranya belajar: pelan, dicatat, dan nggak sendirian."
     },
     {
      "who": "narasi",
      "text": "Catatan dari pinggir formasi itu masih ia simpan di halaman paling rapi bukunya. Setiap kali ia tergoda menganggap istirahat sebagai kekalahan, halaman itu mengingatkannya bahwa mata yang terbuka juga bekerja.",
      "jika": "z11_catatan_pinggir"
     },
     {
      "who": "narasi",
      "text": "Ia berjanji pada dirinya sendiri, lain kali porsinya menaruhnya di pinggir, ia akan membawa buku catatan dan benar-benar memakai matanya, bukan cuma menunggu giliran.",
      "tanpa": "z11_catatan_pinggir"
     },
     {
      "who": "narasi",
      "text": "Di rumah, pot kangkung menyambutnya di teras. Mikayla mengecek tanahnya, lalu masuk untuk makan malam. Dua hal yang tumbuh pelan-pelan di rumah itu sama-sama baik-baik saja sore ini."
     }
    ]
   }
  ]
 },
 {
  "id": "z12",
  "insertAfterKey": "y12",
  "fase": "Kelas 6 SD",
  "title": "Kancing Terakhir Sebelum Lampu",
  "subtitle": "Kelas 6 SD — kostum yang dirapikan, penjahit yang teliti, dan persiapan yang dikerjakan sebelum panggungnya dikenal",
  "scenes": [
   {
    "bg": "ruang-ganti",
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
      "expr": "senang"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Sore itu latihan dimulai bukan dengan musik, melainkan dengan gantungan kostum yang dikeluarkan dari lemari sanggar. Kak Lia berdiri di depannya dengan buku catatan dan wajah orang yang akan memeriksa satu per satu tanpa kecuali."
     },
     {
      "who": "Kak Lia",
      "text": "Standar panggung besar itu juga soal kostum. Gerakan rapi tapi kancing lepas di tengah lagu, yang diingat penonton kancingnya. Hari ini kita cek semua: jahitan, kancing, selendang, aksesoris."
     },
     {
      "who": "narasi",
      "text": "Mikayla mengambil kostumnya dan langsung melihat masalahnya. Lengan yang dulu pas sekarang terasa pendek karena ia bertumbuh, satu kancing goyang, dan ada jahitan di sisi yang mulai membuka seperti mulut kecil yang mengantuk."
     },
     {
      "who": "Rani",
      "text": "Kostumku juga. Kayla, kita ini tumbuh atau kostumnya yang menyusut karena kangen? Aku pilih kostumnya yang salah."
     },
     {
      "who": "Kak Lia",
      "text": "Kalian kelas enam, tentu bertumbuh. Itu kabar baik, bukan masalah. Masalah itu kalau kita pura-pura tidak lihat lalu kostumnya protes di panggung."
     },
     {
      "who": "narasi",
      "text": "Salsa sudah membuat daftar di bukunya: nama, kerusakan, tingkat urgensi. Ia menulis dengan kecepatan sekretaris dan tidak ada yang berani mengganggunya, termasuk Rani yang biasanya mengganggu semua orang."
     },
     {
      "choice": {
       "prompt": "Kostum Mikayla ada di tangannya, dengan kancing goyang dan jahitan yang mulai membuka.",
       "options": [
        {
         "text": "Laporkan semua kerusakannya, termasuk yang kecil",
         "arah": "sehat",
         "effects": {
          "pelatih": 3,
          "fokus": 3,
          "mental": 2
         },
         "flag": "z12_lapor_kostum",
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, lengannya pendek, kancing ini goyang, jahitannya kebuka dikit, terus selendangku ujungnya mulai serabut. Itu semua."
          },
          {
           "who": "Kak Lia",
           "text": "Lengkap. Begitu caranya. Kostum yang jujur dilaporkan itu kostum yang bisa diperbaiki tepat waktu."
          }
         ]
        },
        {
         "text": "Bilang masih bisa dipakai, tidak usah repot",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "stres": 2,
          "pelatih": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kak Lia mengambil kostum itu dan kancingnya lepas di tangannya, jatuh ke lantai dan menggelinding seperti ingin membuktikan sesuatu. Ruangan sunyi tiga detik."
          },
          {
           "who": "Kak Lia",
           "text": "Kancingnya baru saja memberi laporan yang lebih jujur dari kamu, Kayla. Kita perbaiki semua, ya."
          }
         ]
        },
        {
         "text": "Minta kostum baru yang paling bagus sekalian",
         "arah": "konflik",
         "effects": {
          "stres": 2,
          "kelompok": -1
         },
         "response": [
          {
           "who": "Kak Lia",
           "text": "Kostum sanggar itu seragam tim, bukan lomba siapa paling baru. Yang kita kejar rapi dan nyaman, dan itu bisa dari perbaikan yang benar."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk, agak malu. Di sebelahnya Rani membisikkan bahwa kostumnya juga veteran dan veteran itu keren."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Daftar perbaikan selesai sore itu: hampir semua kostum butuh sentuhan, beberapa butuh kain tambahan, dan selendang-selendang perlu dirapikan ujungnya. Kak Lia membagi tugas antara sanggar, orang tua, dan penjahit langganan di dekat pasar."
     },
     {
      "who": "Kak Lia",
      "text": "Kayla, kostummu termasuk yang ke penjahit karena lengannya perlu disambung. Ibumu sudah Kakak kabari. Kalian pergi minggu ini, jangan ditunda sampai musim tampil mengetuk pintu."
     },
     {
      "who": "narasi",
      "text": "Mikayla melipat kostumnya hati-hati. Aneh rasanya, kostum yang berminggu-minggu tergantung selama ia cedera sekarang ikut disiapkan lagi, seperti ikut kembali berlatih dengan caranya sendiri."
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
      "text": "Di rumah, Chevyta membentangkan kostum itu di meja makan dan memeriksanya dengan kacamata baca. Ia menemukan dua hal yang bahkan Mikayla lewatkan: label nama yang hampir lepas dan noda kecil di bagian dalam yang untungnya tidak kelihatan."
     },
     {
      "who": "Chevyta",
      "text": "Penjahitnya dekat pasar, Ibu kenal. Tapi kain sambungannya harus kita cari dulu yang warnanya dekat. Besok sepulang sekolah kita ke toko kain, bawa kostumnya buat dicocokkan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau warnanya nggak ada yang sama persis gimana? Nanti lenganku beda warna sendiri di formasi."
     },
     {
      "who": "Chevyta",
      "text": "Makanya kita bawa kostumnya dan lihat di cahaya yang benar. Toko kain itu punya banyak warna, Kayla. Yang sabar mencari biasanya ketemu."
     },
     {
      "who": "narasi",
      "text": "Mikayla memotret daftar perbaikan dari Salsa dan menempelkan catatan di tasnya. Ia belajar dari cedera bahwa hal yang ditulis tidak perlu diingat dengan cemas, dan pelajaran itu ternyata berlaku juga untuk kancing."
     },
     {
      "who": "narasi",
      "text": "Malam itu ia mencoba menjahit kancing cadangan ke kain perca, diajari Ibu. Jarumnya masuk miring, benangnya kusut sekali, dan kancing pertamanya terpasang dengan kemiringan yang penuh karakter."
     },
     {
      "choice": {
       "prompt": "Kancing latihan pertama miring dan benangnya sempat kusut. Ibu menatap hasil itu tanpa tertawa.",
       "options": [
        {
         "text": "Coba sekali lagi pelan-pelan sampai kancingnya lurus",
         "arah": "sehat",
         "effects": {
          "fokus": 4,
          "ibu": 2,
          "mental": 2
         },
         "flag": "z12_kancing_pertama",
         "response": [
          {
           "who": "narasi",
           "text": "Kancing kedua jauh lebih rapi. Mikayla menariknya pelan dan kancing itu bertahan. Kemenangan kecil di meja makan, tetapi tangannya mengingat caranya."
          },
          {
           "who": "Chevyta",
           "text": "Nah. Nanti kalau di belakang panggung ada kancing goyang, kamu tidak panik. Kamu tahu kancing itu benda yang bisa diajak kerja sama."
          }
         ]
        },
        {
         "text": "Minta Ibu saja yang menjahit semua",
         "arah": "abaikan",
         "effects": {
          "fokus": -1,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Chevyta menjahit dengan cepat dan rapi, dan Mikayla menonton sambil merasa ada keterampilan yang lewat begitu saja di depannya."
          },
          {
           "who": "Chevyta",
           "text": "Ibu bisa terus yang jahit, Kayla. Tapi Ibu tidak selalu ada di ruang ganti. Besok-besok kita coba lagi, ya."
          }
         ]
        },
        {
         "text": "Jahit cepat-cepat supaya terlihat bisa",
         "arah": "paksa",
         "effects": {
          "stres": 2,
          "fokus": -2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Jarumnya menusuk kain perca dan hampir menusuk yang lain. Ibu menghentikan lomba itu sebelum ada yang terluka dan mengembalikan jarumnya dengan aturan baru: pelan atau tidak sama sekali."
          },
          {
           "who": "Mikayla",
           "text": "Iya, iya. Jahit itu kayak pemanasan ya, Bu. Nggak bisa diskip, nggak bisa ngebut."
          }
         ]
        }
       ]
      }
     },
     {
      "minigame": "jahit",
      "title": "Kancing di Kain Perca",
      "difficulty": 1
     },
     {
      "who": "narasi",
      "text": "Kostum itu dilipat masuk tas kain, daftar perbaikannya di atasnya. Mikayla tidur dengan pikiran soal warna kain, dan untuk sekali ini pikiran sebelum tidur bukan soal ujian atau formasi, melainkan soal merah yang tepat."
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
      "text": "Toko kain itu sempit dan tinggi, gulungan warna bertumpuk sampai dekat langit-langit seperti perpustakaan untuk orang yang membaca warna. Bau kain baru dan kapur jahit menyambut mereka, dan kipas angin membuat ujung-ujung kain bergoyang pelan."
     },
     {
      "who": "Penjual Kain",
      "text": "Cari warna apa, Bu? Bawa contohnya? Nah, ini baru pembeli serius, bawa kostumnya langsung."
     },
     {
      "who": "Chevyta",
      "text": "Buat sambungan lengan anak saya, kostum tari. Warnanya harus dekat, bahannya jangan panas, dan jatuhnya mirip yang lama."
     },
     {
      "who": "narasi",
      "text": "Penjual itu mengeluarkan tiga gulungan yang menurut Mikayla semuanya merah yang sama, lalu membentangkannya di dekat pintu supaya kena cahaya luar. Di cahaya matahari, tiga merah itu mendadak jadi tiga orang yang berbeda."
     },
     {
      "who": "Mikayla",
      "text": "Bu, yang tengah itu lebih oranye. Yang kiri gelap banget. Yang kanan... yang kanan dekat sih, tapi kilapnya beda."
     },
     {
      "who": "Penjual Kain",
      "text": "Mata anak tari memang beda. Coba yang ini, baru datang minggu lalu. Saya simpan di belakang karena warnanya tanggung, mungkin memang nunggu kostum ini."
     },
     {
      "who": "narasi",
      "text": "Gulungan keempat dibentangkan di samping kostum. Warnanya tidak sama persis, tidak ada yang sama persis untuk kain yang sudah bertahun-tahun dicuci, tetapi dekat dengan cara yang jujur dan tidak akan berteriak dari panggung."
     },
     {
      "choice": {
       "prompt": "Empat kain merah terbentang di cahaya pintu. Keputusan warna ada di Mikayla dan Ibu.",
       "options": [
        {
         "text": "Pilih yang paling dekat di cahaya luar, bukan yang paling kilap",
         "arah": "sehat",
         "effects": {
          "fokus": 3,
          "ibu": 2,
          "mental": 2
         },
         "flag": "z12_kain_tepat",
         "response": [
          {
           "who": "narasi",
           "text": "Kain itu dipotong dengan gunting besar yang bunyinya memuaskan. Mikayla memegang potongannya dan merasa seperti baru memilih anggota baru untuk kostumnya."
          },
          {
           "who": "Penjual Kain",
           "text": "Pilihan bagus. Di panggung nanti dia nyatu. Yang penting penjahitnya nyambungnya rapi, bilang saja dari saya."
          }
         ]
        },
        {
         "text": "Pilih yang paling mengkilap supaya kelihatan baru",
         "arah": "paksa",
         "effects": {
          "stres": 1,
          "kelompok": -1
         },
         "response": [
          {
           "who": "Chevyta",
           "text": "Kilapnya akan beda sendiri kena lampu, Kayla. Kamu mau lengannya yang diingat orang atau tarinya?"
          },
          {
           "who": "narasi",
           "text": "Mikayla menatap kain kilap itu sekali lagi, lalu menggeleng dan menunjuk yang dekat warnanya. Mengalahkan kilap ternyata butuh tekad juga."
          }
         ]
        },
        {
         "text": "Serahkan semua keputusan ke Ibu",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "fokus": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Chevyta memilih dengan benar, seperti biasa, tetapi Mikayla merasa kostumnya jadi urusan orang dewasa lagi. Ia berjanji di penjahit nanti ia akan ikut bicara."
          },
          {
           "who": "narasi",
           "text": "Penjual itu menyelipkan sisa potongan kecil untuk latihan menjahit di rumah, tanpa diminta."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka juga membeli benang yang warnanya cocok, kancing cadangan, dan peniti yang bagus. Mikayla membawa kantong kecilnya sendiri seperti membawa perlengkapan penting, karena memang begitu adanya."
     },
     {
      "who": "Mikayla",
      "text": "Bu, ternyata nyiapin kostum itu banyak mikirnya ya. Dulu aku tinggal pakai."
     },
     {
      "who": "Chevyta",
      "text": "Dulu ada yang mikirkan untukmu. Sekarang kamu kelas enam, mikirnya mulai dibagi. Itu namanya naik tingkat yang sebenarnya."
     }
    ]
   },
   {
    "bg": "pasar",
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
      "id": "penjahit",
      "pos": "kanan",
      "expr": "netral"
     }
    ],
    "lines": [
     {
      "who": "narasi",
      "text": "Kios penjahit di pinggir pasar kecil dan rapi, mesin jahitnya menghadap jalan, dan di dinding tergantung meteran, gunting besar, serta contoh jahitan yang dibingkai seperti piagam. Penjahitnya perempuan paruh baya dengan kacamata di ujung hidung dan tangan yang tidak pernah diam."
     },
     {
      "who": "Penjahit",
      "text": "Kostum tari ya? Sini saya lihat. Oh, ini langganan sanggar. Anaknya tumbuh, kostumnya ketinggalan. Biasa itu, tiap tahun ada saja."
     },
     {
      "who": "narasi",
      "text": "Ia memeriksa kostum itu seperti dokter memeriksa pasien: lengan, jahitan sisi, kancing, label nama. Mikayla berdiri di samping Ibu dan menjawab pertanyaan soal gerakannya, bagian mana yang harus leluasa, bagian mana yang tidak boleh longgar."
     },
     {
      "who": "Mikayla",
      "text": "Lengannya harus bisa naik sampai sini, Bu. Terus bagian ini jangan ketat, soalnya buat muter. Selendangnya diikat di sini, jadi jahitannya harus kuat."
     },
     {
      "who": "Penjahit",
      "text": "Nah, ini anak yang tahu kostumnya. Kebanyakan cuma bilang yang bagus ya, Bu. Kamu jelasin gerakannya, saya yang mikir jahitannya."
     },
     {
      "who": "narasi",
      "text": "Pengukuran dilakukan cepat dan sopan di atas baju, dengan Ibu di samping dan meteran yang tidak berlama-lama. Angka-angkanya ditulis di buku besar yang halamannya penuh nama dan tanggal, seperti buku tamu orang-orang yang bertumbuh."
     },
     {
      "choice": {
       "prompt": "Penjahit bertanya mau selesai kapan. Musim tampil belum mengetuk, tapi Mikayla ingin semuanya siap.",
       "options": [
        {
         "text": "Minta jadwal yang wajar dan catat tanggal ambilnya",
         "arah": "sehat",
         "effects": {
          "fokus": 3,
          "mental": 3,
          "stres": -1
         },
         "flag": "z12_jadwal_jahit",
         "response": [
          {
           "who": "Mikayla",
           "text": "Yang wajar aja, Bu. Nggak buru-buru, yang penting rapi. Tanggal ambilnya saya catat biar nggak lupa."
          },
          {
           "who": "Penjahit",
           "text": "Pelanggan idaman. Yang buru-buru itu biasanya yang datangnya telat. Kamu datangnya awal, jadi kita semua tenang."
          }
         ]
        },
        {
         "text": "Minta selesai besok supaya hatinya tenang",
         "arah": "paksa",
         "effects": {
          "stres": 2,
          "mental": -1
         },
         "response": [
          {
           "who": "Penjahit",
           "text": "Besok bisa saja, tapi yang dikorbankan kerapihannya. Kostum panggung itu dilihat lampu, Dek. Kasih saya waktu yang benar, nanti hasilnya yang benar."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk, diingatkan lagi bahwa cepat dan benar jarang datang berbarengan kalau diminta mendadak."
          }
         ]
        },
        {
         "text": "Diam saja, biar Ibu yang mengatur",
         "arah": "abaikan",
         "effects": {
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Chevyta mengatur tanggalnya, dan Mikayla menatap mesin jahit yang diam. Ia menyesal tidak bicara, padahal tadi ia sudah berjanji pada dirinya sendiri di toko kain."
          },
          {
           "who": "narasi",
           "text": "Di jalan pulang ia mencatat tanggal ambil itu di bukunya sendiri juga. Mulai dari situ saja dulu."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Kostum itu tinggal di kios dengan label nama Mikayla dan tanggal. Meninggalkannya terasa aneh, seperti menitipkan sebagian dari dirinya yang penari, tetapi penjahit itu menggantungnya dengan hati-hati di barisan kostum lain."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kostumku nginep di pasar. Semoga dia nggak kangen lemari sanggar."
     },
     {
      "who": "Chevyta",
      "text": "Dia lagi dirawat, Kayla. Kamu kenal rasanya. Nanti pulang-pulang lebih siap dari sebelumnya."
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
      "id": "rani",
      "pos": "tengah",
      "expr": "senang"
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
      "text": "Latihan berikutnya, separuh anak berlatih tanpa kostum karena kostum mereka sedang di mana-mana: di penjahit, di rumah, di tangan ibu-ibu yang menjahit malam-malam. Sanggar terasa seperti bengkel yang menari."
     },
     {
      "who": "Rani",
      "text": "Kostumku dijahit ibuku. Dia bilang jahitannya sekarang lebih kuat dari jembatan. Aku percaya, ibuku kalau udah pegang jarum nggak bisa dilawan."
     },
     {
      "who": "Salsa",
      "text": "Daftar perbaikannya tinggal empat yang belum jelas. Kayla, punyamu tanggal ambilnya kapan? Aku catat biar daftarnya lengkap."
     },
     {
      "who": "narasi",
      "text": "Mikayla menyebutkan tanggalnya dan Salsa menulisnya dengan puas. Ada kepuasan aneh melihat namanya di daftar yang bergerak, bukan daftar yang menunggu tanpa kabar."
     },
     {
      "who": "narasi",
      "text": "Kak Lia melatih mereka dengan baju latihan hari itu dan mengingatkan bahwa kostum yang bagus tidak menolong gerakan yang setengah hati. Kostum itu pasangan, katanya, bukan pengganti."
     },
     {
      "who": "Kak Lia",
      "text": "Nanti kostum kalian kembali rapi. Tugas kalian memastikan yang di dalam kostum juga rapi: hafalan, napas, dan kepala yang tenang."
     },
     {
      "choice": {
       "prompt": "Latihan tanpa kostum terasa biasa saja. Mikayla bisa menganggapnya latihan kelas dua, atau latihan yang sebenarnya.",
       "options": [
        {
         "text": "Latihan penuh perhatian, kostum atau bukan",
         "arah": "sehat",
         "effects": {
          "fisik": 2,
          "mental": 3,
          "pelatih": 2
         },
         "flag": "z12_tanpa_kostum",
         "response": [
          {
           "who": "narasi",
           "text": "Tanpa selendang kostum, tangannya belajar lagi jalur gerakannya yang bersih. Ketika kostumnya kembali nanti, gerakan itu akan punya rumah yang sudah rapi."
          },
          {
           "who": "Kak Lia",
           "text": "Itu dia. Penari itu orangnya, bukan bajunya. Bajunya menyusul."
          }
         ]
        },
        {
         "text": "Setengah hati, menunggu kostum kembali",
         "arah": "abaikan",
         "effects": {
          "fokus": -2,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Latihan yang setengah hati terasa panjang. Di pendinginan Mikayla sadar kostumnya tidak akan mengembalikan sore yang ia sia-siakan ini."
          },
          {
           "who": "narasi",
           "text": "Ia menuliskannya di catatan dengan jujur. Catatan jujur memang tidak selalu enak dibaca, tetapi selalu berguna."
          }
         ]
        },
        {
         "text": "Pinjam kostum cadangan yang tidak pas",
         "arah": "paksa",
         "effects": {
          "fisik": -1,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kostum cadangan itu longgar di tempat yang salah dan sempit di tempat yang lain. Satu putaran saja Mikayla sudah menyerah dan kembali ke baju latihan."
          },
          {
           "who": "Rani",
           "text": "Kayla, kamu kayak pakai kostum orang lain yang lagi marah. Udah, baju latihan aja, kita semua juga."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Sore itu Kak Lia menunjukkan cara melipat selendang supaya ujungnya tidak serabut dan cara menyimpan aksesoris dalam kotak kecil berlabel. Hal-hal yang dulu dianggap Mikayla urusan ibu-ibu, sekarang ia catat seperti materi latihan."
     },
     {
      "who": "Mikayla",
      "text": "Kak, ternyata jadi penari itu separuhnya ngurus barang ya."
     },
     {
      "who": "Kak Lia",
      "text": "Separuhnya ngurus diri dan barangnya. Yang di panggung itu cuma bagian yang dilihat orang."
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
      "text": "Hari mengambil kostum, hujan kecil turun sejak pagi dan pasar becek di beberapa bagian. Chevyta membawa payung besar dan tas kain berlapis plastik, persiapan yang menurut Mikayla berlebihan sampai ia melihat genangan di depan kios."
     },
     {
      "who": "Penjahit",
      "text": "Nah, ini dia. Coba lihat dulu jahitannya sebelum pulang. Lengannya sudah disambung, sisi sudah dikuatkan, kancing semua diganti yang baru, label namanya saya jahit ulang."
     },
     {
      "who": "narasi",
      "text": "Kostum itu dibentangkan di meja kios. Sambungan lengannya rapi, warnanya menyatu dengan sopan, dan jahitan barunya kecil-kecil teratur seperti tulisan orang yang sabar. Mikayla mengusapnya pelan."
     },
     {
      "who": "Mikayla",
      "text": "Bu, ini rapi banget. Kayak kostumnya memang dari awal begini."
     },
     {
      "who": "Penjahit",
      "text": "Itu tujuan jahitan yang baik, Dek. Tidak pamer, cuma kerja. Nanti dicoba di rumah, kalau ada yang kurang enak, bawa lagi, jangan didiamkan sampai panggung."
     },
     {
      "who": "narasi",
      "text": "Chevyta membayar dan berterima kasih, dan penjahit itu menyelipkan kancing cadangan dua biji ke dalam tas. Katanya penari yang membawa kancing cadangan itu penari yang menghormati masa depan."
     },
     {
      "choice": {
       "prompt": "Kostum rapi ada di tas berlapis plastik. Hujan masih turun kecil di luar kios.",
       "options": [
        {
         "text": "Pulang hati-hati dan coba kostumnya di rumah",
         "arah": "sehat",
         "effects": {
          "mental": 3,
          "ibu": 2,
          "fokus": 2
         },
         "flag": "z12_kostum_pulang",
         "response": [
          {
           "who": "narasi",
           "text": "Mereka berjalan menghindari genangan seperti menghindari hitungan yang salah. Di rumah, kostum itu keluar dari tas dalam keadaan kering dan Mikayla merasa menang melawan cuaca."
          },
          {
           "who": "Chevyta",
           "text": "Lihat, persiapan berlebihan Ibu kepakai juga. Sekarang coba, Ibu lihat dari sini."
          }
         ]
        },
        {
         "text": "Langsung mampir jajan lama-lama di pasar",
         "arah": "abaikan",
         "effects": {
          "mood": 1,
          "stres": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Jajannya enak, tetapi tas kostum itu terus ia peluk seperti bayi. Setengah jam kemudian ia sendiri yang minta pulang, karena cemas ternyata mengalahkan camilan."
          },
          {
           "who": "Chevyta",
           "text": "Tuh kan. Kostum dulu, jajan bisa di dekat rumah. Ayo, sebelum hujannya besar."
          }
         ]
        },
        {
         "text": "Coba kostumnya di kios sekarang juga",
         "arah": "paksa",
         "effects": {
          "stres": 2
         },
         "response": [
          {
           "who": "Penjahit",
           "text": "Di sini sempit dan becek, Dek. Di rumah saja yang tenang, depan cermin. Kostum bagus itu dicobanya tidak buru-buru."
          },
          {
           "who": "narasi",
           "text": "Mikayla menahan penasarannya sampai rumah, dan penahanan itu membuat momen mencobanya nanti terasa lebih besar."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di rumah, kostum itu digantung dulu sebentar supaya lipatannya turun. Mikayla menatapnya dari pintu kamar seperti menatap teman lama yang baru pulang dari perawatan dan kelihatan lebih segar."
     },
     {
      "who": "narasi",
      "text": "Kancing cadangan dua biji itu masuk ke kotak aksesoris barunya, di sekat paling kecil. Masa depan, kata penjahit itu, dan Mikayla mulai mengerti maksudnya.",
      "jika": "z12_kostum_pulang"
     },
     {
      "who": "narasi",
      "text": "Ibu menggantung kostum itu jauh dari jendela yang lembap dan Mikayla mencatat di bukunya: kostum pulang, belum dicoba, besok pagi.",
      "tanpa": "z12_kostum_pulang"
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
      "text": "Mencoba kostum di depan cermin kamar ternyata lebih menegangkan dari yang Mikayla kira. Ia memakainya pelan-pelan, mengancingkan satu per satu, lalu mengikat selendangnya dengan cara yang sudah ribuan kali ia lakukan dan tetap saja terasa baru sore itu."
     },
     {
      "who": "narasi",
      "text": "Lengannya pas. Jahitan sisinya kuat. Ia mengangkat tangan sampai atas, berputar pelan di tempat yang sempit, dan kostum itu mengikuti tanpa protes, seperti pasangan menari yang sudah hafal tugasnya."
     },
     {
      "who": "Chevyta",
      "text": "Bagaimana? Ada yang menarik, ada yang longgar? Jawab jujur, ini bukan lomba menyenangkan penjahit."
     },
     {
      "who": "Mikayla",
      "text": "Enak, Bu. Beneran enak. Yang ini dikit kaku karena baru, tapi kata Ibu penjahit nanti lemas sendiri kalau dipakai latihan."
     },
     {
      "who": "narasi",
      "text": "Di cermin, Mikayla melihat anak kelas enam dengan kostum rapi dan rambut yang belum disanggul. Belum lengkap, tetapi bayangan lengkapnya sudah kelihatan, dan bayangan itu tidak menakutkan."
     },
     {
      "minigame": "kostum",
      "title": "Cek Kostum dari Kancing sampai Selendang",
      "difficulty": 2
     },
     {
      "choice": {
       "prompt": "Kostumnya pas dan cermin menatap balik. Mikayla bisa langsung melepasnya, atau tinggal sebentar dengan bayangannya.",
       "options": [
        {
         "text": "Latihan napas dan pose awal sebentar di depan cermin",
         "arah": "sehat",
         "effects": {
          "mental": 4,
          "fokus": 3,
          "motivasi": 2
         },
         "flag": "z12_cermin_tenang",
         "response": [
          {
           "who": "narasi",
           "text": "Ia mengambil pose awal, bernapas pelan, dan menahan senyum panggungnya tanpa memaksa. Kostum dan orangnya sepakat sore itu."
          },
          {
           "who": "Mikayla",
           "text": "Bu, aku kelihatan kayak penari beneran ya. Bukan anak yang lagi nunggu sembuh."
          },
          {
           "who": "Chevyta",
           "text": "Kamu memang penari beneran, Kayla. Kostumnya cuma mengingatkan."
          }
         ]
        },
        {
         "text": "Menari penuh di kamar yang sempit",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "stres": 2
         },
         "response": [
          {
           "who": "narasi",
           "text": "Putaran pertama hampir menyenggol meja dan Ibu menghentikan pertunjukan kamar itu dengan satu alis terangkat. Kostumnya selamat, mejanya selamat, harga diri Mikayla sedikit penyok."
          },
          {
           "who": "Chevyta",
           "text": "Kamar ini bukan sanggar. Simpan tenaganya buat lantai yang benar, ya."
          }
         ]
        },
        {
         "text": "Lepas cepat-cepat karena takut kotor",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "mood": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kostum itu kembali ke gantungan dalam tiga menit. Aman, tetapi Mikayla merasa belum sempat berkenalan lagi dengannya."
          },
          {
           "who": "narasi",
           "text": "Malamnya ia menatap gantungan itu sebelum tidur dan berjanji besok di sanggar mereka akan bekerja sama dengan benar."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Kostum itu digantung dengan pelindung kain, selendangnya dilipat cara baru, dan kotak aksesorisnya ditaruh di tas sanggar. Kamar Mikayla pelan-pelan berubah jadi ruang ganti yang tertib."
     },
     {
      "who": "Mikayla",
      "text": "Bu, besok Kak Lia mau lihat semua kostum yang udah beres. Aku pengin datang paling rapi."
     },
     {
      "who": "Chevyta",
      "text": "Datang rapi boleh, datang paling cemas jangan. Tidur yang benar malam ini, itu bagian dari rapi juga."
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
      "text": "Sore pemeriksaan kostum, sanggar penuh anak-anak yang berdiri berbaris dengan kostum lengkap dan wajah seperti mau difoto untuk rapor. Kak Lia berjalan pelan dari satu anak ke anak lain, mengecek kancing, ikatan, dan ujung selendang."
     },
     {
      "who": "Kak Lia",
      "text": "Rani, ikatanmu miring. Salsa, bagus. Kayla... lengan baru ya? Jahitannya rapi. Coba angkat tangan, putar pelan. Nah, itu baru kostum yang kerja sama."
     },
     {
      "who": "narasi",
      "text": "Mikayla menahan senyum besarnya jadi senyum yang sopan. Di sebelahnya Rani membetulkan ikatannya sambil mengomel pelan, dan Salsa mencentang daftarnya dengan kepuasan yang tidak disembunyikan."
     },
     {
      "who": "Salsa",
      "text": "Daftarnya tinggal satu. Satu kostum lagi yang penjahitnya minta tambahan dua hari. Sisanya beres semua."
     },
     {
      "who": "Kak Lia",
      "text": "Lihat kan, kalau dikerjakan awal, tambahan dua hari itu bukan bencana. Kalau kita mulai minggu depan, dua hari itu bisa jadi tangisan."
     },
     {
      "who": "narasi",
      "text": "Mereka latihan satu putaran penuh dengan kostum lengkap sore itu, bukan untuk pamer, melainkan untuk memastikan tidak ada yang menarik, lepas, atau mengganggu di tengah gerakan. Musik jalan dan kostum-kostum itu bekerja dalam diam."
     },
     {
      "choice": {
       "prompt": "Putaran berkostum selesai tanpa kancing lepas. Kak Lia menatap barisan anak-anaknya.",
       "options": [
        {
         "text": "Laporkan rasa kostumnya dengan jujur, termasuk yang kaku",
         "arah": "sehat",
         "effects": {
          "pelatih": 3,
          "mental": 2,
          "fokus": 2
         },
         "flag": "z12_lapor_rasa",
         "response": [
          {
           "who": "Mikayla",
           "text": "Kak, enak semua, cuma sambungan lengannya masih agak kaku. Nggak ganggu, cuma kerasa baru."
          },
          {
           "who": "Kak Lia",
           "text": "Itu wajar dan akan lemas. Terima kasih laporannya. Yang Kakak takutkan itu yang diam lalu bermasalah di panggung."
          }
         ]
        },
        {
         "text": "Bilang sempurna semua supaya cepat selesai",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "pelatih": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kak Lia menatapnya dua detik lebih lama dari biasanya, lalu lanjut ke anak berikutnya. Mikayla tahu tatapan itu dan menyesal tidak menjawab dengan benar."
          },
          {
           "who": "narasi",
           "text": "Sesudah latihan ia menyusul Kak Lia dan membetulkan laporannya. Lebih baik terlambat jujur daripada rapi tapi palsu."
          }
         ]
        },
        {
         "text": "Minta putaran berkostum lagi dan lagi",
         "arah": "paksa",
         "effects": {
          "fisik": -2,
          "stamina": -2
         },
         "response": [
          {
           "who": "Kak Lia",
           "text": "Kostumnya sudah terbukti, Kayla. Kita tidak menghabiskan kostum dan badan untuk membuktikan hal yang sama tiga kali."
          },
          {
           "who": "narasi",
           "text": "Mikayla mengangguk dan mulai melepas aksesorisnya dengan tertib. Menahan diri saat sedang senang ternyata juga latihan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Di ruang ganti, anak-anak melipat kostum mereka dengan cara baru yang diajarkan Kak Lia. Tidak ada lagi kostum yang dijejalkan ke tas seperti cucian. Barisan tas yang rapi itu kelihatan seperti tim yang mulai mengerti dirinya."
     },
     {
      "who": "Rani",
      "text": "Kita ini udah kayak rombongan beneran ya. Tinggal panggungnya aja yang belum ngundang."
     },
     {
      "who": "Mikayla",
      "text": "Biarin. Kalau undangannya datang, kancing kita udah siap duluan."
     }
    ]
   },
   {
    "bg": "ruang-keluarga",
    "chars": [
     {
      "id": "mikayla-sd",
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
      "text": "Di rumah, Mikayla menyusun tas tampilnya jauh-jauh hari, bukan karena ada tanggal tampil, melainkan karena Kak Lia bilang tas yang siap itu menenangkan kepala. Kostum, selendang, kotak aksesoris, kancing cadangan, peniti, dan daftar isi yang ia tulis sendiri."
     },
     {
      "who": "Chevyta",
      "text": "Daftar isinya kamu tempel di dalam tas? Pintar. Nanti kalau gugup, kamu tinggal baca, tidak usah mengingat dari kepala yang ramai."
     },
     {
      "who": "Mikayla",
      "text": "Aku belajar dari catatan badan, Bu. Yang ditulis itu nggak perlu dicemaskan terus. Tas ini juga gitu."
     },
     {
      "who": "narasi",
      "text": "Ia menambahkan botol minum kosong yang nanti diisi, camilan yang tidak mudah basi, dan tisu. Setiap barang punya alasan, dan tidak ada barang yang masuk karena panik. Tas itu tertutup dengan bunyi ritsleting yang mantap."
     },
     {
      "who": "narasi",
      "text": "Chevyta menatap tas yang berdiri di pojok ruang keluarga dan tidak mengatakan apa-apa sebentar. Mikayla tahu Ibu sedang mengingat tas yang sama dalam keadaan lain: tas yang berminggu-minggu tidak disentuh selama cedera."
     },
     {
      "choice": {
       "prompt": "Tas tampil siap jauh sebelum ada panggung. Ibu menatapnya, Mikayla menatap Ibu.",
       "options": [
        {
         "text": "Bilang tas ini bukti ia kembali dengan cara yang benar",
         "arah": "sehat",
         "effects": {
          "ibu": 4,
          "mental": 4,
          "motivasi": 2
         },
         "flag": "z12_tas_siap",
         "response": [
          {
           "who": "Mikayla",
           "text": "Bu, dulu tas ini aku isi buru-buru malam sebelum tampil. Sekarang dia siap duluan, kayak aku. Pelan-pelan tapi siap."
          },
          {
           "who": "Chevyta",
           "text": "Ibu bangga bukan karena tasnya, Kayla. Ibu bangga karena caramu sampai ke sini."
          }
         ]
        },
        {
         "text": "Bongkar lagi tasnya untuk memastikan tiga kali",
         "arah": "paksa",
         "effects": {
          "stres": 3,
          "mental": -1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Bongkaran kedua tidak menemukan masalah baru, hanya membuat lipatan kostumnya kurang rapi. Mikayla berhenti di bongkaran ketiga yang belum dimulai."
          },
          {
           "who": "Chevyta",
           "text": "Daftarnya sudah dicentang, Kayla. Percaya sama dirimu yang tadi. Dia juga teliti kok."
          }
         ]
        },
        {
         "text": "Sembunyikan tasnya supaya tidak kepikiran",
         "arah": "abaikan",
         "effects": {
          "mental": -1,
          "stres": 1
         },
         "response": [
          {
           "who": "narasi",
           "text": "Tas itu masuk lemari dan ruangan terasa lebih kosong. Mikayla tahu tas itu di sana, dan tahu itu cukup, walaupun sesekali ia ingin melihatnya."
          },
          {
           "who": "narasi",
           "text": "Besoknya tas itu kembali ke pojok. Siap itu tidak perlu disembunyikan."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Malam itu mereka minum teh dan membicarakan hal-hal yang bukan tari: ujian yang mendekat, kangkung yang harus dipanen lagi, dan kucing tetangga yang anaknya sudah besar. Hidup Mikayla punya banyak ruangan sekarang, dan tari adalah ruangan terbesar, bukan satu-satunya."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kalau nanti panggungnya beneran besar, aku gugup boleh ya? Asal tasnya siap dan badanku siap."
     },
     {
      "who": "Chevyta",
      "text": "Gugup itu tanda kamu peduli. Kita tidak mengusir gugup, kita kasih dia kursi di pojok supaya tidak pegang kemudi."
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
      "text": "Kostum terakhir yang ditunggu akhirnya kembali dari penjahit, dan daftar Salsa resmi penuh centang. Ia mengangkat bukunya seperti piala kecil dan anak-anak bertepuk tangan untuk daftar yang selesai, hal yang hanya terjadi di sanggar mereka."
     },
     {
      "who": "Kak Lia",
      "text": "Semua kostum beres, semua tas mulai rapi, latihan jalan dengan porsi yang benar. Kakak tidak akan menjanjikan panggung apa pun hari ini. Tapi Kakak bisa bilang: kalau kesempatan datang, kita tidak akan kaget."
     },
     {
      "who": "narasi",
      "text": "Mikayla berdiri di tempatnya dalam formasi, kostumnya rapi di tas, badannya hangat sesudah pemanasan yang tidak diskip. Ia memikirkan jalan panjang dari kursi biru di teras sampai sore ini, dan jalan itu tidak lagi terasa seperti sesuatu yang harus disembunyikan."
     },
     {
      "who": "Rani",
      "text": "Kayla, kamu senyum-senyum sendiri. Mikirin apa? Jangan bilang kangkung lagi."
     },
     {
      "who": "Mikayla",
      "text": "Bukan. Aku mikirin kancing. Kancingku semua baru dan aku bawa cadangan. Aku ini penari yang siap, Rani."
     },
     {
      "who": "narasi",
      "text": "Musik latihan dimulai dan ruangan bergerak bersama. Tidak ada lampu besar, tidak ada penonton, hanya lantai sanggar dan hitungan yang mereka kenal. Tetapi Mikayla menari sore itu seperti orang yang tahu persiapan adalah bagian dari pertunjukan."
     },
     {
      "choice": {
       "prompt": "Latihan selesai dan langit sore mulai oranye. Kak Lia bertanya apakah ada yang mau disampaikan sebelum pulang.",
       "options": [
        {
         "text": "Terima kasih ke tim yang menjaga tempatnya selama cedera",
         "arah": "sehat",
         "effects": {
          "kelompok": 4,
          "mental": 4,
          "pelatih": 2
         },
         "flag": "z12_terima_kasih",
         "response": [
          {
           "who": "Mikayla",
           "text": "Aku cuma mau bilang makasih. Tempatku dijaga, kostumku dibantuin, aku nggak ditinggal. Sekarang giliranku jaga kalian juga."
          },
          {
           "who": "narasi",
           "text": "Rani langsung pura-pura menangis dengan berlebihan, Salsa tersenyum ke bukunya, dan Kak Lia mengangguk sekali, anggukan yang di sanggar itu berarti banyak."
          }
         ]
        },
        {
         "text": "Diam saja, takut suasananya jadi haru",
         "arah": "abaikan",
         "effects": {
          "mental": 1,
          "kelompok": 0
         },
         "response": [
          {
           "who": "narasi",
           "text": "Kata-kata itu tinggal di dadanya, hangat dan belum terucap. Tidak apa-apa, pikir Mikayla, terima kasih juga bisa ditunjukkan dengan datang tepat waktu dan menjaga porsi."
          },
          {
           "who": "narasi",
           "text": "Di jalan pulang ia membelikan Rani dan Salsa es teh tanpa alasan. Mereka mengerti tanpa perlu dijelaskan."
          }
         ]
        },
        {
         "text": "Janji akan jadi yang paling bagus di panggung nanti",
         "arah": "konflik",
         "effects": {
          "stres": 2,
          "kelompok": -1
         },
         "response": [
          {
           "who": "Kak Lia",
           "text": "Janji yang benar itu bukan paling bagus, Kayla. Janji yang benar itu siap, sehat, dan bareng-bareng. Yang paling bagus itu urusan lampu."
          },
          {
           "who": "narasi",
           "text": "Mikayla tertawa dan mengoreksi janjinya di depan semua orang. Koreksi itu terasa lebih ringan daripada janji pertamanya."
          }
         ]
        }
       ]
      }
     },
     {
      "who": "narasi",
      "text": "Mereka pulang di bawah langit yang biasa saja, anak-anak kelas enam dengan tas rapi dan kancing yang kuat. Mikayla belum tahu panggung apa yang menunggu, dan ketidaktahuan itu sekarang ditemani tas yang siap."
     },
     {
      "who": "Mikayla",
      "text": "Bu, kostumku beres, tasku beres, badanku beres. Tinggal panggungnya yang belum tahu aku siap."
     },
     {
      "who": "Chevyta",
      "text": "Biar panggungnya yang menyusul, Kayla. Kita sudah mengerjakan bagian kita dengan benar."
     }
    ]
   }
  ]
 }
];
