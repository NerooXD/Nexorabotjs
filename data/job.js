module.exports = {
    // Job Tukang Ayam (Butcher)
    butcher: {
        keywords: ['tukang ayam', 'butcher', 'ayam', 'potong ayam', 'daging ayam', 'peternakan ayam'],
        name: 'Tukang Ayam',
        type: 'Main Job',
        description: 'Mengambil, memotong, dan mengemas ayam menjadi produk siap jual',
        locations: {
            takeChicken: 'Area Ambil Ayam',
            cutChicken: 'Area Potong Ayam',
            packChicken: 'Area Kemas Ayam'
        },
        requirements: [
            'Job Tukang Ayam aktif',
            'Tidak dalam keadaan pingsan',
            'Inventory tidak penuh'
        ],
        process: [
            {
                step: 1,
                name: 'Ambil Ayam',
                action: 'Dekati area ambil ayam dan tekan Y',
                duration: 'Proses ambil ayam',
                requirement: 'Inventory tidak penuh',
                result: 'Mendapatkan 1x Ayam'
            },
            {
                step: 2,
                name: 'Potong Ayam',
                action: 'Dekati area potong ayam dan tekan Y',
                duration: 'Proses pemotongan',
                requirement: 'Minimal 5x Ayam',
                result: 'Mendapatkan 8x Ayam Potong (dari 5 Ayam)'
            },
            {
                step: 3,
                name: 'Kemas Ayam',
                action: 'Dekati area kemas ayam dan tekan Y',
                duration: 'Proses pengemasan',
                requirement: 'Minimal 8x Ayam Potong',
                result: 'Mendapatkan 8x Ayam Kemas (dari 8 Ayam Potong)'
            }
        ],
        items: {
            input: ['Ayam', 'Ayam Potong'],
            output: ['Ayam Potong', 'Ayam Kemas']
        },
        note: 'Inventory penuh tidak bisa bekerja! Pastikan ada slot kosong.',
        commands: ['/jualbarang - Untuk menjual hasil kemasan']
    },
    kargo: {
        keywords: ['supir kargo', 'kargo', 'cargo', 'truck kargo', 'barang', 'pertamina', 'pengiriman barang', 'antar barang', '/misikargo', 'truck', 'trailer'],
        name: 'Supir Kargo',
        type: 'Main Job',
        description: 'Mengirimkan barang dan bahan bakar ke berbagai lokasi di kota menggunakan truck dan trailer',
        howToStart: [
            'Buka menu job di Disnaker (Balai Kota)',
            'Pilih job "Supir Kargo"',
            'Pergi ke area start kargo (-1680.2018,26.4608,3.6853)'
        ],
        locations: {
            start: 'Area Mulai Kargo (-1680.2018,26.4608,3.6853)',
            dropoff: 'Berbagai titik pengiriman (random)',
            pertaminaDests: '8 titik SPBU di kota',
            barangDests: '23 titik pengiriman barang'
        },
        requirements: [
            'Job Supir Kargo aktif',
            'Tidak dalam keadaan pingsan',
            'Cooldown 15 detik antar misi'
        ],
        cargoTypes: [
            {
                name: 'Pertamina (Bahan Bakar)',
                price: 'Rp 1.500',
                trailer: 'Trailer 584',
                locations: '8 titik pengiriman'
            },
            {
                name: 'Barang',
                price: 'Rp 1.500',
                trailer: 'Random (435, 450, 591)',
                items: [
                    'Ayam Petelor', 'Alat Medis', 'Kertas', 'Televisi', 'Beer & Whiskey',
                    'Pakaian', 'Perlengkapan Pekerja', 'Alat Perkebunan', 'Buah Kelapa Sawit',
                    'Kayu Jati', 'Prabot Rumah Tangga', 'Batu Bara', 'Kardus', 'Sabun',
                    'Alat Memasak', 'Sparepart Kendaraan', 'Pasir', 'Alok', 'Puing Pesawat',
                    'Mesin Tembak Ikan', 'Kain Songket Deli', 'Kaos Jegez', 'Tembakau Deli'
                ],
                locations: '23 titik pengiriman'
            }
        ],
        process: [
            {
                step: 1,
                name: 'Mulai Misi',
                action: 'Dekati area start (-1680.2018,26.4608,3.6853) dan tekan Y',
                options: 'Pilih muatan: Pertamina atau Barang'
            },
            {
                step: 2,
                name: 'Ambil Muatan',
                action: 'Truck dan trailer akan spawn otomatis',
                note: 'Trailer sudah terpasang, langsung jalan'
            },
            {
                step: 3,
                name: 'Ikuti Checkpoint',
                action: 'Ikuti tanda race checkpoint ke tujuan',
                duration: 'Sampai di titik tujuan'
            },
            {
                step: 4,
                name: 'Loading Muatan',
                action: 'Sampai di tujuan, loading otomatis',
                duration: 'Progress bar loading'
            },
            {
                step: 5,
                name: 'Kembali ke Base',
                action: 'Ikuti checkpoint untuk kembali ke base'
            },
            {
                step: 6,
                name: 'Selesai',
                action: 'Dapatkan upah',
                salary: 'Rp 1.500'
            }
        ],
        vehicles: {
            pertamina: {
                truck: 'Truck 514',
                trailer: 'Trailer 584'
            },
            barang: {
                truck: 'Truck 403',
                trailer: 'Random (435, 450, 591)'
            }
        },
        penalties: [
            'Trailer terlepas: waktu 30 detik untuk menyambung kembali',
            'Gagal menyambung trailer: misi gagal',
            'Truck hilang: misi gagal'
        ],
        cooldown: '15 detik antar misi',
        note: 'Trailer WAJIB terpasang untuk loading muatan!',
        command: '/misikargo - Untuk memulai misi kargo'
    },
        // Job Petani (Farmer)
    farmer: {
        keywords: ['petani', 'farmer', 'tanam', 'padi', 'cabe', 'tebu', 'strawberry', 'jeruk', 'anggur', 'bercocok tanam', 'bibit', 'ladang', 'sawah'],
        name: 'Petani',
        type: 'Main Job',
        description: 'Menanam, merawat, dan memanen berbagai jenis tanaman mulai dari cabai, tebu, padi, strawberry, jeruk, hingga anggur',
        locations: {
            buySeeds1: 'Toko Bibit 1 (-381.9745,-1438.8531,25.7266) - Cabai, Tebu, Padi',
            buySeeds2: 'Toko Bibit 2 (-347.8932,-1046.3129,59.8125) - Strawberry, Jeruk, Anggur',
            wells: 'Sumur untuk mengisi ember (6 titik)'
        },
        requirements: [
            'Job Petani aktif',
            'Tidak dalam keadaan pingsan',
            'Inventory tidak penuh',
            'Memiliki Ember untuk menyiram'
        ],
        seeds: [
            { name: 'Bibit Cabai', price: '$40', location: 'Toko Bibit 1' },
            { name: 'Bibit Tebu', price: '$40', location: 'Toko Bibit 1' },
            { name: 'Bibit Padi', price: '$40', location: 'Toko Bibit 1' },
            { name: 'Bibit Strawberry', price: '$40', location: 'Toko Bibit 2' },
            { name: 'Bibit Jeruk', price: '$40', location: 'Toko Bibit 2' },
            { name: 'Bibit Anggur', price: '$40', location: 'Toko Bibit 2' }
        ],
        tools: {
            ember: 'Untuk mengambil air dari sumur',
            pisau: 'Untuk memanen tanaman (harus dipegang)'
        },
        process: [
            {
                step: 1,
                name: 'Beli Bibit',
                action: 'Pergi ke toko bibit dan beli bibit yang diinginkan',
                note: 'Harga semua bibit $40'
            },
            {
                step: 2,
                name: 'Tanam Bibit',
                action: 'Pergi ke ladang dan tanam bibit (tekan Y di area tanam)',
                note: 'Tanaman akan muncul di ladang'
            },
            {
                step: 3,
                name: 'Siram Tanaman',
                action: 'Ambil air dari sumur dengan ember, lalu siram tanaman (tekan Y)',
                note: 'Ember bisa diisi 25x pakai'
            },
            {
                step: 4,
                name: 'Tunggu Tumbuh',
                action: 'Tanaman akan tumbuh dalam beberapa waktu',
                duration: 'Waktu pertumbuhan tergantung jenis tanaman'
            },
            {
                step: 5,
                name: 'Panen',
                action: 'Pegang pisau, dekati tanaman yang siap panen, tekan Y',
                requirement: 'Harus memegang pisau',
                result: 'Mendapatkan hasil panen'
            }
        ],
        plants: [
            { name: 'Cabai', harvestResult: 'Cabai', canProcess: true, processResult: 'Sambal (4 Cabai + 1 Botol)' },
            { name: 'Tebu', harvestResult: 'Tebu', canProcess: true, processResult: 'Gula (4 Tebu + 1 Kain)' },
            { name: 'Padi', harvestResult: 'Padi', canProcess: true, processResult: 'Beras (4 Padi + 1 Kain)' },
            { name: 'Strawberry', harvestResult: 'Strawberry', canProcess: false },
            { name: 'Jeruk', harvestResult: 'Jeruk', canProcess: false },
            { name: 'Anggur', harvestResult: 'Anggur', canProcess: false }
        ],
        notes: [
            'Tanaman yang tidak disiram akan kering',
            'Tanaman yang sudah siap panen akan layu setelah 1 jam jika tidak dipanen',
            'Gunakan /farmtool untuk cek sisa air di ember',
            'Hasil panen bisa dijual langsung atau diolah jadi produk'
        ],
        command: '/farmtool - Cek isi ember'
    },
        // Job Nelayan (Fisherman)
    fisherman: {
        keywords: ['nelayan', 'fisherman', 'mancing', 'ikan', 'boat', 'kapal', 'jala', 'laut', 'memancing'],
        name: 'Nelayan',
        type: 'Main Job',
        description: 'Menangkap ikan di laut menggunakan perahu dan menjualnya ke TPI',
        locations: {
            boatCP: 'Dermaga Ambil Perahu (2929.9102,-2128.8325,-0.9523)',
            fishingArea: 'Area Penangkapan Ikan (area biru di laut)'
        },
        requirements: [
            'Job Nelayan aktif',
            'Tidak dalam keadaan pingsan',
            'Inventory tidak penuh'
        ],
        tools: {
            boat: 'Perahu kerja (model 453)'
        },
        process: [
            {
                step: 1,
                name: 'Ambil Perahu',
                action: 'Dekati checkpoint di dermaga dan tekan Y',
                result: 'Perahu kerja akan spawn'
            },
            {
                step: 2,
                name: 'Naik Perahu',
                action: 'Naik ke perahu dan jalan ke area penangkapan',
                note: 'Perahu harus dalam keadaan mesin menyala'
            },
            {
                step: 3,
                name: 'Tangkap Ikan',
                action: 'Sampai di area biru (Fisherman_TakeFish), tekan Y',
                duration: 'Proses menjala',
                result: 'Mendapatkan ikan'
            },
            {
                step: 4,
                name: 'Ulangi',
                action: 'Bisa terus menangkap ikan hingga inventory penuh',
                note: 'Maksimal 100 ikan di inventory'
            },
            {
                step: 5,
                name: 'Kembalikan Perahu',
                action: 'Kembali ke dermaga, tekan Y di checkpoint',
                result: 'Perahu akan hilang'
            }
        ],
        sellLocation: {
            name: 'TPI (Tempat Pelelangan Ikan)',
            price: 'Rp 10 per ikan',
            command: '/jualbarang'
        },
        notes: [
            'Wajib naik perahu (model 453) untuk menangkap ikan',
            'Perahu memiliki bahan bakar, isi jika habis',
            'Maksimal 100 ikan di inventory',
            'Ikan bisa dijual di TPI'
        ],
        command: '/jualbarang - Untuk menjual ikan'
    },
        // Job Tukang Kayu (Lumberjack)
    lumberjack: {
        keywords: ['tukang kayu', 'lumberjack', 'kayu', 'pohon', 'nebang', 'papan', 'gergaji', 'kayu potong', 'kayu kemas'],
        name: 'Tukang Kayu',
        type: 'Main Job',
        description: 'Menebang pohon, menggergaji kayu, dan membuat papan kayu siap jual',
        locations: {
            treeAreas: 'Area pohon (7 titik)',
            cutArea: 'Area pemotongan kayu',
            packArea: 'Area pembuatan papan'
        },
        requirements: [
            'Job Tukang Kayu aktif',
            'Tidak dalam keadaan pingsan',
            'Inventory tidak penuh'
        ],
        process: [
            {
                step: 1,
                name: 'Ambil Kayu',
                action: 'Dekati pohon (area hijau) dan tekan Y',
                duration: 'Proses menebang',
                requirement: 'Inventory tidak penuh',
                result: 'Mendapatkan 2x Kayu',
                note: 'Pohon akan cooldown setelah ditebang'
            },
            {
                step: 2,
                name: 'Potong Kayu',
                action: 'Dekati area pemotongan kayu dan tekan Y',
                requirement: 'Minimal 5x Kayu',
                result: 'Mendapatkan 5x Kayu Potong (dari 5 Kayu)'
            },
            {
                step: 3,
                name: 'Buat Papan',
                action: 'Dekati area pembuatan papan dan tekan Y',
                requirement: 'Minimal 5x Kayu Potong',
                result: 'Mendapatkan 5x Papan (dari 5 Kayu Potong)'
            }
        ],
        items: {
            input: ['Kayu', 'Kayu Potong'],
            output: ['Kayu Potong', 'Papan']
        },
        cooldown: {
            tree: '45 detik per pohon',
            note: 'Setiap pohon memiliki cooldown sendiri'
        },
        notes: [
            'Pohon memiliki 7 titik berbeda',
            'Setiap pohon punya cooldown 45 detik setelah ditebang',
            'Inventory penuh tidak bisa bekerja',
            'Hasil papan bisa dijual ke /jualbarang'
        ],
        command: '/jualbarang - Untuk menjual papan'
    },
        // Job Penambang (Miner)
    miner: {
        keywords: ['penambang', 'miner', 'tambang', 'batu', 'mineral', 'besi', 'tembaga', 'emas', 'berlian', 'batu cucian', 'melebur'],
        name: 'Penambang',
        type: 'Main Job',
        description: 'Menambang batu, mencuci, dan melebur menjadi mineral berharga seperti besi, tembaga, emas, dan berlian',
        locations: {
            takeStone: 'Area Penambangan Batu',
            washStone: 'Area Pencucian Batu',
            smeltStone: 'Area Peleburan Batu'
        },
        requirements: [
            'Job Penambang aktif',
            'Tidak dalam keadaan pingsan',
            'Inventory tidak penuh'
        ],
        process: [
            {
                step: 1,
                name: 'Ambil Batu',
                action: 'Dekati area tambang dan tekan Y',
                duration: 'Proses menambang',
                requirement: 'Inventory tidak penuh',
                result: 'Mendapatkan 2x Batu'
            },
            {
                step: 2,
                name: 'Cuci Batu',
                action: 'Dekati area pencucian dan tekan Y',
                requirement: 'Minimal 5x Batu',
                result: 'Mendapatkan 5x Batu Cucian (dari 5 Batu)'
            },
            {
                step: 3,
                name: 'Lebur Batu',
                action: 'Dekati area peleburan dan tekan Y',
                requirement: 'Minimal 2x Batu Cucian',
                result: 'Mendapatkan mineral random'
            }
        ],
        smeltResults: [
            { name: 'Besi', chance: '50%', amount: '2-3' },
            { name: 'Tembaga', chance: '20%', amount: '1-2' },
            { name: 'Emas', chance: '5%', amount: '1-2' },
            { name: 'Berlian', chance: '3%', amount: '1' }
        ],
        items: {
            input: ['Batu', 'Batu Cucian'],
            output: ['Batu Cucian', 'Besi, Tembaga, Emas, Berlian']
        },
        notes: [
            'Proses menambang mengurangi haus',
            'Inventory penuh tidak bisa bekerja',
            'Hasil tambang bisa dijual ke /jualbarang',
            'Mineral langka (Emas/Berlian) memiliki chance lebih kecil'
        ],
        command: '/jualbarang - Untuk menjual hasil tambang'
    },
        // Job Tukang Minyak (Oilman)
    oilman: {
        keywords: ['tukang minyak', 'oilman', 'minyak', 'petrol', 'gas', 'bensin', 'minyak bumi', 'minyak saringan', 'pengolahan minyak'],
        name: 'Tukang Minyak',
        type: 'Main Job',
        description: 'Mengambil minyak mentah dari sumur, menyaring, dan mengolahnya menjadi gas siap pakai',
        locations: {
            takeOil: 'Area Sumur Minyak (beberapa titik)',
            refineArea: 'Area Penyaringan Minyak',
            mixArea: 'Area Pengolahan Minyak'
        },
        requirements: [
            'Job Tukang Minyak aktif',
            'Tidak dalam keadaan pingsan',
            'Inventory tidak penuh'
        ],
        process: [
            {
                step: 1,
                name: 'Ambil Minyak Bumi',
                action: 'Dekati sumur minyak dan tekan Y',
                requirement: 'Inventory tidak penuh',
                result: 'Mendapatkan 2x Minyak Bumi'
            },
            {
                step: 2,
                name: 'Saring Minyak',
                action: 'Dekati area penyaringan dan tekan Y',
                requirement: 'Minimal 5x Minyak Bumi',
                result: 'Mendapatkan 5x Minyak Saringan (dari 5 Minyak Bumi)'
            },
            {
                step: 3,
                name: 'Olah Minyak',
                action: 'Dekati area pengolahan dan tekan Y',
                requirement: 'Minimal 5x Minyak Saringan',
                result: 'Mendapatkan hasil olahan'
            }
        ],
        items: {
            input: ['Minyak Bumi', 'Minyak Saringan'],
            output: ['Minyak Saringan', 'Gas / Bensin']
        },
        notes: [
            'Maksimal 100 item per jenis di inventory',
            'Inventory penuh tidak bisa bekerja',
            'Hasil olahan bisa dijual ke /jualbarang',
            'Proses membutuhkan waktu (progress bar)'
        ],
        command: '/jualbarang - Untuk menjual hasil olahan'
    },
        // Job Pelaut (Sailor) - Side Job
    pelaut: {
        keywords: ['pelaut', 'sailor', 'kapal', 'layar', 'boat', 'pelabuhan', 'rute laut', 'antar kapal'],
        name: 'Pelaut',
        type: 'Side Job',
        description: 'Mengantarkan kapal dari satu pelabuhan ke pelabuhan lain mengikuti rute yang telah ditentukan',
        locations: {
            startLV: 'Pelabuhan Las Venturas (LV)',
            startLS: 'Pelabuhan Los Santos (LS)'
        },
        requirements: [
            'Job Pelaut aktif',
            'Tidak dalam keadaan pingsan'
        ],
        routes: [
            {
                name: 'Rute Las Venturas (LV)',
                startPoint: 'PelautStartLV',
                totalStops: '14 titik (0-13)',
                dockPoints: '[3, 7, 9]',
                finishPoint: '13'
            },
            {
                name: 'Rute Los Santos (LS)',
                startPoint: 'PelautStartLS',
                totalStops: '14 titik (0-13)',
                dockPoints: '[4, 6, 10]',
                finishPoint: '13'
            }
        ],
        process: [
            {
                step: 1,
                name: 'Mulai Pekerjaan',
                action: 'Dekati checkpoint pelabuhan dan tekan Y',
                options: 'Pilih rute LV atau LS'
            },
            {
                step: 2,
                name: 'Ambil Kapal',
                action: 'Kapal akan spawn dan kamu langsung masuk',
                note: 'Kapal model 484 (Reefer)'
            },
            {
                step: 3,
                name: 'Ikuti Rute',
                action: 'Ikuti race checkpoint di laut',
                note: 'Checkpoint berbentuk race CP'
            },
            {
                step: 4,
                name: 'Bersandar di Dermaga',
                action: 'Sampai di titik dermaga, proses bersandar otomatis',
                duration: 'Progress bar bersandar'
            },
            {
                step: 5,
                name: 'Lanjutkan Perjalanan',
                action: 'Setelah bersandar, lanjut ke checkpoint berikutnya'
            },
            {
                step: 6,
                name: 'Selesai',
                action: 'Sampai di titik finish, pekerjaan selesai'
            }
        ],
        notes: [
            'Ada 2 rute berbeda: LV dan LS',
            'Perjalanan memiliki 14 titik checkpoint',
            'Di beberapa titik (dock) harus bersandar terlebih dahulu',
            'Kapal akan otomatis diberikan',
            'Bisa membatalkan pekerjaan dengan tekan Y di start point'
        ],
        salary: 'Bonus di akhir rute'
    },
        // Job Peternak (Milker)
    peternak: {
        keywords: ['peternak', 'milker', 'susu', 'sapi', 'perah susu', 'susu fermentasi', 'peternakan sapi'],
        name: 'Peternak',
        type: 'Main Job',
        description: 'Memerah susu sapi dan mengolahnya menjadi susu fermentasi',
        locations: {
            startArea: 'Peternakan (303.0617,1138.4205,8.5859)',
            processArea: 'Area Pengolahan Susu'
        },
        requirements: [
            'Job Peternak aktif',
            'Tidak dalam keadaan pingsan',
            'Inventory tidak penuh'
        ],
        tools: {
            uniform: 'Seragam peternak otomatis saat mulai kerja'
        },
        process: [
            {
                step: 1,
                name: 'Mulai Pekerjaan',
                action: 'Dekati area start peternakan dan tekan Y',
                options: 'Mulai perah susu / Selesaikan pekerjaan',
                note: 'Saat mulai, akan mendapat seragam peternak'
            },
            {
                step: 2,
                name: 'Cari Sapi',
                action: 'Sapi akan muncul di lokasi random',
                note: 'Posisi sapi random dari 8 titik'
            },
            {
                step: 3,
                name: 'Perah Sapi',
                action: 'Dekati sapi dan tekan Y',
                duration: 'Proses memerah',
                requirement: 'Inventory tidak penuh',
                result: 'Mendapatkan 5x Susu'
            },
            {
                step: 4,
                name: 'Ulangi Memerah',
                action: 'Sapi akan berpindah tempat setelah diperah',
                note: 'Terus mencari sapi hingga memiliki cukup susu'
            },
            {
                step: 5,
                name: 'Olah Susu',
                action: 'Dekati area pengolahan susu dan tekan Y',
                requirement: 'Minimal 5x Susu',
                result: 'Mendapatkan 10x Susu Fermentasi (dari 5 Susu)'
            },
            {
                step: 6,
                name: 'Selesaikan Pekerjaan',
                action: 'Kembali ke area start dan pilih "Selesaikan pekerjaan"',
                result: 'Seragam dilepas'
            }
        ],
        items: {
            input: ['Susu'],
            output: ['Susu Fermentasi']
        },
        notes: [
            'Sapi memiliki 8 titik spawn random',
            'Setelah diperah, sapi akan pindah ke titik lain',
            'Inventory penuh tidak bisa memerah',
            'Hasil olahan bisa dijual ke /jualbarang'
        ],
        command: '/jualbarang - Untuk menjual susu fermentasi'
    },
        // Job Penjahit (Tailor)
    tailor: {
        keywords: ['penjahit', 'tailor', 'jahit', 'kain', 'pakaian', 'wool', 'benang', 'pakaian jadi'],
        name: 'Penjahit',
        type: 'Main Job',
        description: 'Mengambil wool, membuat kain, dan menjahitnya menjadi pakaian jadi',
        locations: {
            takeWool: 'Area Ambil Wool',
            fabricArea: 'Area Pembuatan Kain',
            clothingArea: 'Area Penjahitan Pakaian'
        },
        requirements: [
            'Job Penjahit aktif',
            'Tidak dalam keadaan pingsan',
            'Inventory tidak penuh'
        ],
        process: [
            {
                step: 1,
                name: 'Ambil Wool',
                action: 'Dekati area ambil wool dan tekan Y',
                requirement: 'Inventory tidak penuh',
                result: 'Mendapatkan 1x Wool'
            },
            {
                step: 2,
                name: 'Buat Kain',
                action: 'Dekati area pembuatan kain dan tekan Y',
                requirement: 'Minimal 5x Wool',
                result: 'Mendapatkan 5x Kain (dari 5 Wool)'
            },
            {
                step: 3,
                name: 'Jahit Pakaian',
                action: 'Dekati area penjahitan dan tekan Y',
                requirement: 'Minimal 5x Kain',
                result: 'Mendapatkan 5x Pakaian (dari 5 Kain)'
            }
        ],
        items: {
            input: ['Wool', 'Kain'],
            output: ['Kain', 'Pakaian']
        },
        notes: [
            'Wool adalah bahan baku utama',
            'Inventory penuh tidak bisa bekerja',
            'Hasil pakaian bisa dijual ke /jualbarang',
            'Setiap proses memiliki durasi (progress bar)'
        ],
        command: '/jualbarang - Untuk menjual pakaian'
    }
};