// File: data/factions.js

module.exports = {
    // Faction Bennys Automotive (Bengkel)
    bennys: {
        keywords: ['bennys', 'bengkel', 'modifikasi', 'service kendaraan', 'bennys automotive', 'modif kendaraan', 'ganti warna', 'paintjob', 'upgrade kendaraan'],
        name: 'Bennys Automotive',
        type: 'Faction (Bengkel)',
        description: 'Faction bengkel yang menyediakan layanan modifikasi, perbaikan, dan perawatan kendaraan',
        ranks: [
            { level: 1, name: 'PKL' },
            { level: 2, name: 'Amatir' },
            { level: 3, name: 'Ahli' },
            { level: 4, name: 'Wakil Manager' },
            { level: 5, name: 'Manager' },
            { level: 6, name: 'Boss Bennys' }
        ],
        locations: {
            modifPoint: 'Bennys LV Area (Las Venturas)',
            componentDepot: 'Depot Komponen (-168.2616,1032.5665,19.7344)',
            garage: 'Garasi Faction Bennys'
        },
        requirements: [
            'Diundang oleh rank Wakil Manager ke atas',
            'Mematuhi aturan faction'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction',
            'Area modifikasi kendaraan',
            'Depot pembelian komponen'
        ],
        services: [
            {
                name: 'Perbaikan Mesin',
                cost: 'Komponen (dihitung otomatis)',
                description: 'Memperbaiki mesin kendaraan'
            },
            {
                name: 'Perbaikan Body',
                cost: 'Komponen (dihitung otomatis)',
                description: 'Memperbaiki body kendaraan'
            },
            {
                name: 'Perbaikan Ban',
                cost: 'Komponen (dihitung otomatis)',
                description: 'Memperbaiki ban kendaraan'
            },
            {
                name: 'Ganti Warna',
                cost: '75 Komponen',
                description: 'Mengganti warna kendaraan'
            },
            {
                name: 'Paintjob',
                cost: '100 Komponen',
                description: 'Memasang paintjob kendaraan'
            },
            {
                name: 'Upgrade Mesin',
                cost: 'Komponen (dihitung otomatis)',
                description: 'Meningkatkan performa mesin'
            },
            {
                name: 'Upgrade Body',
                cost: '250 Komponen',
                description: 'Meningkatkan ketahanan body'
            },
            {
                name: 'Modifikasi/Addons',
                cost: '50 Komponen',
                description: 'Memasang aksesoris kendaraan'
            }
        ],
        commands: [
            '/modif - Membuka menu modifikasi kendaraan',
            '/fmodif - Memperbaiki kendaraan faction',
            '/buycomponent - Membeli komponen di depot',
            '/tow - Menderek kendaraan (Tow Truck)',
            '/untow - Melepas derek kendaraan'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Bisa membeli komponen dengan harga murah',
            'Akses brankas faction'
        ],
        note: 'Minimal rank Wakil Manager untuk invite/mengatur anggota'
    },
        // Faction Bintang Kejora Cafe (Restoran/Cafe)
    bintangkejora: {
        keywords: ['bintang kejora', 'cafe', 'restoran', 'bintang kejora cafe', 'masak', 'cooking', 'koki', 'pelayan cafe'],
        name: 'Bintang Kejora Cafe',
        type: 'Faction (Cafe/Restaurant)',
        description: 'Faction yang bergerak di bidang kuliner dan perhotelan, menyediakan berbagai makanan dan minuman',
        ranks: [
            { level: 1, name: 'Magang' },
            { level: 2, name: 'Satpam' },
            { level: 3, name: 'Junior' },
            { level: 4, name: 'Senior' },
            { level: 5, name: 'Staff' },
            { level: 6, name: 'Marketing' },
            { level: 7, name: 'Supervisor' },
            { level: 8, name: 'Manager' },
            { level: 9, name: 'Chief Officer' },
            { level: 10, name: 'Chief Executive' }
        ],
        locations: {
            cafe: 'Bintang Kejora Cafe',
            kitchen: 'Dapur Bintang Kejora',
            garage: 'Garasi Faction Bintang Kejora'
        },
        requirements: [
            'Diundang oleh rank Supervisor ke atas',
            'Mematuhi aturan faction'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction',
            'Dapur untuk memasak',
            'Area duty'
        ],
        services: [
            {
                name: 'Memasak Buckshot Special',
                description: 'Minuman khas Bintang Kejora'
            },
            {
                name: 'Memasak Frenchy Velty',
                description: 'Makanan khas Bintang Kejora'
            }
        ],
        cookingItems: [
            { name: 'Buckshot Special', description: 'Minuman spesial' },
            { name: 'Frenchy Velty', description: 'Makanan spesial' }
        ],
        commands: [
            '/cook - Membuka menu memasak',
            '/invite - Mengundang anggota (minimal Supervisor)',
            '/setrank - Mengatur rank anggota',
            '/kick - Mengeluarkan anggota',
            '/drag - Menyeret/menggendong',
            '/cuff - Memborgol',
            '/uncuff - Membuka borgol'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction (PCJ-600, Premier, Pizzaboy, Hotdog)',
            'Bisa memasak item spesial faction',
            'Akses brankas faction'
        ],
        note: 'Minimal rank Supervisor untuk invite/mengatur anggota'
    },
        // Faction DriftKing Workshop (Bengkel Modifikasi)
    driftking: {
        keywords: ['driftking', 'drift king', 'driftking workshop', 'bengkel drift', 'modifikasi drift', 'racing workshop'],
        name: 'DriftKing Workshop',
        type: 'Faction (Workshop Modifikasi)',
        description: 'Faction bengkel spesialis modifikasi kendaraan drift dan performa tinggi',
        ranks: [
            { level: 1, name: 'PKL' },
            { level: 2, name: 'Amatir' },
            { level: 3, name: 'Ahli' },
            { level: 4, name: 'Wakil Manager' },
            { level: 5, name: 'Manager' },
            { level: 6, name: 'Boss DriftKing' }
        ],
        locations: {
            workshop: 'DriftKing Workshop Area',
            modifPoint: 'DriftKing Service Area',
            garage: 'Garasi Faction DriftKing',
            componentDepot: 'Depot Komponen'
        },
        requirements: [
            'Diundang oleh rank Wakil Manager ke atas',
            'Mematuhi aturan faction'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (Tow Truck & Yosemite)',
            'Area modifikasi kendaraan',
            'Depot pembelian komponen'
        ],
        services: [
            {
                name: 'Perbaikan Mesin',
                description: 'Memperbaiki mesin kendaraan dengan komponen'
            },
            {
                name: 'Perbaikan Body',
                description: 'Memperbaiki body kendaraan'
            },
            {
                name: 'Perbaikan Ban',
                description: 'Memperbaiki ban kendaraan'
            },
            {
                name: 'Ganti Warna',
                description: 'Mengganti warna kendaraan'
            },
            {
                name: 'Paintjob',
                description: 'Memasang paintjob kendaraan'
            },
            {
                name: 'Upgrade Mesin',
                description: 'Meningkatkan performa mesin'
            },
            {
                name: 'Upgrade Body',
                description: 'Meningkatkan ketahanan body'
            },
            {
                name: 'Modifikasi/Addons',
                description: 'Memasang aksesoris kendaraan'
            }
        ],
        commands: [
            '/modif - Membuka menu modifikasi kendaraan',
            '/fmodif - Memperbaiki kendaraan faction',
            '/buycomponent - Membeli komponen di depot',
            '/tow - Menderek kendaraan (Tow Truck)',
            '/untow - Melepas derek kendaraan'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction (Tow Truck & Yosemite)',
            'Bisa membeli komponen dengan harga murah',
            'Akses brankas faction'
        ],
        note: 'Minimal rank Wakil Manager untuk invite/mengatur anggota'
    },
        // Faction Paramedis (EMS/LSFD)
    paramedis: {
        keywords: ['paramedis', 'ems', 'lsfd', 'medis', 'dokter', 'rumah sakit', 'ambulance', 'rs', 'bpjs', 'sks', 'surat sehat'],
        name: 'Paramedis (EMS/LSFD)',
        type: 'Faction (Medical/EMS)',
        description: 'Faction medis yang bertugas memberikan pertolongan pertama, perawatan, dan layanan kesehatan masyarakat',
        ranks: [
            { level: 1, name: 'PKL' },
            { level: 2, name: 'Perawat' },
            { level: 3, name: 'Dokter' },
            { level: 4, name: 'Dokter Spesialis' },
            { level: 5, name: 'Profesor' },
            { level: 6, name: 'WAKADIR' },
            { level: 7, name: 'SEKBEN' },
            { level: 8, name: 'Direktur' }
        ],
        locations: {
            hospital: 'Rumah Sakit',
            heliPoint: 'EMS Spawn Heli Point (1780.3328,-1112.9495,38.1213)',
            documentOffice: 'Kantor Administrasi RS (1389.6158,-13.8017,1000.9217)'
        },
        requirements: [
            'Diundang oleh rank WAKADIR ke atas',
            'Mematuhi aturan faction dan kode etik medis'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (Ambulance, Premier, FBI Rancher, Utility Van, Sanchez)',
            'Helikopter Maverick',
            'Area duty dengan seragam medis',
            'Kantor pembuatan dokumen kesehatan'
        ],
        services: [
            { name: 'Revive', description: 'Menyadarkan player yang pingsan (butuh Medkit)' },
            { name: 'Treatment', description: 'Menyembuhkan player hingga 100% health' },
            { name: 'Periksa', description: 'Memeriksa kondisi kesehatan player' },
            { name: 'BPJS', description: 'Membuat BPJS kesehatan (Class 1-3)' },
            { name: 'SKS', description: 'Membuat Surat Keterangan Sehat' },
            { name: 'SP', description: 'Membuat Surat Psikologi' }
        ],
        vehicles: [
            { name: 'Ambulance', model: 416 },
            { name: 'Premier', model: 426 },
            { name: 'FBI Rancher', model: 490 },
            { name: 'Utility Van', model: 552 },
            { name: 'Sanchez', model: 468 },
            { name: 'Maverick Heli', model: 487 }
        ],
        commands: [
            '/emsheli - Mengambil/mengembalikan helikopter',
            '/makebpjs - Membuat BPJS player',
            '/makesks - Membuat Surat Keterangan Sehat',
            '/makesp - Membuat Surat Psikologi',
            '/slist - Melihat daftar sinyal pingsan',
            '/drag - Menyeret/menggendong player',
            '/cuff - Memborgol',
            '/uncuff - Membuka borgol'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Akses brankas faction (minimal rank Profesor)',
            'Bisa membuat dokumen kesehatan (BPJS, SKS, SP)'
        ],
        note: 'Minimal rank WAKADIR untuk invite/mengatur anggota'
    },
        // Faction Pewarta (FOX11 News)
    pewarta: {
        keywords: ['pewarta', 'fox11', 'wartawan', 'jurnalis', 'reporter', 'news', 'berita', 'broadcast', 'live', 'media'],
        name: 'Pewarta (FOX11 News)',
        type: 'Faction (Media/News)',
        description: 'Faction media yang bertugas menyampaikan berita dan informasi kepada masyarakat melalui live broadcast',
        ranks: [
            { level: 1, name: 'Jurnalis' },
            { level: 2, name: 'Reporter' },
            { level: 3, name: 'Editor' },
            { level: 4, name: 'Senior' },
            { level: 5, name: 'Chief Officer' },
            { level: 6, name: 'Chief Executive' }
        ],
        locations: {
            studio: 'FOX 11 LA Studio',
            helipad: 'FOX 11 LA Studio Helipad (734.7684,-1381.4521,25.6922)'
        },
        requirements: [
            'Diundang oleh rank Manager ke atas',
            'Mematuhi aturan faction dan kode etik jurnalistik'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (News Van, Premier, Moonbeam, Huntley, Washington)',
            'Helikopter News Maverick',
            'Area duty dengan seragam wartawan',
            'Sistem live broadcast'
        ],
        services: [
            { name: 'Live Broadcast', description: 'Melakukan siaran langsung berita ke seluruh server' },
            { name: 'Invite Broadcast', description: 'Mengundang pembicara ke live broadcast' }
        ],
        vehicles: [
            { name: 'News Van', model: 582 },
            { name: 'Premier', model: 426 },
            { name: 'Moonbeam', model: 418 },
            { name: 'Huntley', model: 579 },
            { name: 'Washington', model: 421 },
            { name: 'News Maverick Heli', model: 488 }
        ],
        commands: [
            '/broadcast - Membuka menu broadcast',
            '/invitebc - Mengundang player ke broadcast',
            '/kickbc - Mengeluarkan player dari broadcast',
            '/micbc - Toggle mic live broadcast',
            '/leavebc - Keluar dari broadcast',
            '/spawnsanewsheli - Mengambil/mengembalikan helikopter',
            '/drag - Menyeret/menggendong player'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Akses brankas faction (minimal rank Chief Officer)',
            'Bisa melakukan live broadcast ke seluruh server'
        ],
        note: 'Minimal rank Manager untuk invite/mengatur anggota'
    },
        // Faction Jaya Abadi (Bengkel/Workshop)
    jayaabadi: {
        keywords: ['jaya abadi', 'jayaabadi', 'bengkel jaya abadi', 'bengkel', 'service kendaraan', 'modifikasi', 'jaya abadi bengkel'],
        name: 'Jaya Abadi',
        type: 'Faction (Workshop/Bengkel)',
        description: 'Faction bengkel yang menyediakan layanan perbaikan, modifikasi, dan perawatan kendaraan',
        ranks: [
            { level: 1, name: 'PKL' },
            { level: 2, name: 'Amatir' },
            { level: 3, name: 'Ahli' },
            { level: 4, name: 'Wakil Manager' },
            { level: 5, name: 'Manager' },
            { level: 6, name: 'Boss Jaya Abadi' }
        ],
        locations: {
            workshop: 'Jaya Abadi Workshop Area',
            garage: 'Garasi Faction Jaya Abadi'
        },
        requirements: [
            'Diundang oleh rank Wakil Manager ke atas',
            'Mematuhi aturan faction'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (Tow Truck & Yosemite)',
            'Area modifikasi kendaraan'
        ],
        services: [
            {
                name: 'Perbaikan Mesin',
                description: 'Memperbaiki mesin kendaraan dengan komponen'
            },
            {
                name: 'Perbaikan Body',
                description: 'Memperbaiki body kendaraan'
            },
            {
                name: 'Perbaikan Ban',
                description: 'Memperbaiki ban kendaraan'
            },
            {
                name: 'Ganti Warna',
                description: 'Mengganti warna kendaraan'
            },
            {
                name: 'Paintjob',
                description: 'Memasang paintjob kendaraan'
            },
            {
                name: 'Upgrade Mesin',
                description: 'Meningkatkan performa mesin'
            },
            {
                name: 'Upgrade Body',
                description: 'Meningkatkan ketahanan body'
            }
        ],
        vehicles: [
            { name: 'Tow Truck', model: 525 },
            { name: 'Yosemite', model: 554 }
        ],
        commands: [
            '/modif - Membuka menu modifikasi kendaraan',
            '/fmodif - Memperbaiki kendaraan faction',
            '/buycomponent - Membeli komponen di depot',
            '/tow - Menderek kendaraan (Tow Truck)',
            '/untow - Melepas derek kendaraan',
            '/drag - Menyeret/menggendong player'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction (Tow Truck & Yosemite)',
            'Akses brankas faction',
            'Bisa membeli komponen dengan harga murah'
        ],
        note: 'Minimal rank Wakil Manager untuk invite/mengatur anggota'
    },
        // Faction Pemerintah (SAGOV)
    pemerintah: {
        keywords: ['pemerintah', 'gov', 'government', 'sagov', 'balai kota', 'disnaker', 'walikota', 'gubernur', 'ktp', 'lisensi', 'skwb'],
        name: 'Pemerintah (SAGOV)',
        type: 'Faction (Government)',
        description: 'Faction pemerintah yang bertugas mengelola administrasi kota, pelayanan publik, dan penerbitan dokumen resmi',
        ranks: [
            { level: 1, name: 'Honorer' },
            { level: 2, name: 'Staff Junior' },
            { level: 3, name: 'Staff Senior' },
            { level: 4, name: 'Kepala Dinas' },
            { level: 5, name: 'Sekretaris' },
            { level: 6, name: 'Wakil Gubernur' },
            { level: 7, name: 'Gubernur' }
        ],
        locations: {
            office: 'Kantor Pemerintah / Balai Kota (2485.9844,45.0931,1069.7136)',
            weddingPlace: 'Gedung Pernikahan (1575.2472,-1221.0585,280.0398)'
        },
        requirements: [
            'Diundang oleh rank Kepala Dinas ke atas',
            'Mematuhi aturan faction dan kode etik pemerintahan'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (Premier, Stafford, Stretch, FBI Rancher, Hermes)',
            'Area duty dengan seragam pemerintah',
            'Kantor penerbitan dokumen'
        ],
        services: [
            { name: 'Buat KTP', description: 'Membuat Kartu Tanda Penduduk (berlaku 7 hari)' },
            { name: 'Buat Lisensi', description: 'Menerbitkan SIM A, B, C, Izin Berburu, Izin Senjata' },
            { name: 'Buat SKWB', description: 'Surat Keterangan Warga Berhak' },
            { name: 'Pernikahan', description: 'Menyelenggarakan pernikahan resmi' },
            { name: 'Periksa Lisensi', description: 'Memeriksa lisensi pemain' },
            { name: 'Cek KTP', description: 'Memeriksa identitas pemain' }
        ],
        vehicles: [
            { name: 'Premier', model: 426 },
            { name: 'Stafford', model: 580 },
            { name: 'Stretch', model: 409 },
            { name: 'FBI Rancher', model: 490 },
            { name: 'Hermes', model: 474 }
        ],
        commands: [
            '/makektp - Membuat KTP untuk player',
            '/makewedding - Menikahkan dua player',
            '/givelic - Memberikan lisensi (SIM, Izin Berburu, Izin Senjata)',
            '/makeskwb - Membuat Surat Keterangan Warga Berhak',
            '/drag - Menyeret/menggendong player',
            '/cuff - Memborgol',
            '/uncuff - Membuka borgol'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Akses brankas faction (minimal rank Kepala Dinas)',
            'Bisa menerbitkan dokumen resmi (KTP, Lisensi, SKWB)',
            'Bisa menyelenggarakan pernikahan'
        ],
        note: 'Minimal rank Kepala Dinas untuk invite/mengatur anggota'
    },
        // Faction Pinky Tiger Club (Loving Donuts / Dinarbucks)
    pinkytiger: {
        keywords: ['pinky tiger', 'pinky tiger club', 'loving donuts', 'dinarbucks', 'donuts', 'kafe', 'cafe', 'resto', 'buckshot special', 'frenchy velty'],
        name: 'Pinky Tiger Club (Loving Donuts)',
        type: 'Faction (Cafe/Restaurant)',
        description: 'Faction kafe dan restoran yang menyediakan berbagai makanan dan minuman spesial',
        ranks: [
            { level: 1, name: 'Magang' },
            { level: 2, name: 'Junior' },
            { level: 3, name: 'Pelayan' },
            { level: 4, name: 'Barista' },
            { level: 5, name: 'Senior' },
            { level: 6, name: 'Marketing' },
            { level: 7, name: 'Supervisor' },
            { level: 8, name: 'Manager' },
            { level: 9, name: 'Chief Officer' },
            { level: 10, name: 'Chief Executive' }
        ],
        locations: {
            cafe: 'Loving Donuts / Pinky Tiger Club',
            kitchen: 'Dapur Loving Donuts'
        },
        requirements: [
            'Diundang oleh rank Marketing ke atas',
            'Mematuhi aturan faction'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (Hotdog, Pizzaboy)',
            'Dapur untuk memasak',
            'Area duty dengan seragam'
        ],
        services: [
            {
                name: 'Memasak Buckshot Special',
                description: 'Minuman khas Pinky Tiger Club'
            },
            {
                name: 'Memasak Frenchy Velty',
                description: 'Makanan khas Pinky Tiger Club'
            }
        ],
        cookingItems: [
            { name: 'Buckshot Special', description: 'Minuman spesial Pinky Tiger' },
            { name: 'Frenchy Velty', description: 'Makanan spesial Pinky Tiger' }
        ],
        vehicles: [
            { name: 'Hotdog', model: 588 },
            { name: 'Pizzaboy', model: 448 }
        ],
        commands: [
            '/cook - Membuka menu memasak',
            '/invite - Mengundang anggota (minimal Marketing)',
            '/setrank - Mengatur rank anggota',
            '/kick - Mengeluarkan anggota',
            '/drag - Menyeret/menggendong player'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Bisa memasak item spesial faction',
            'Akses brankas faction (minimal rank Marketing)'
        ],
        note: 'Minimal rank Marketing untuk invite/mengatur anggota'
    },
        // Faction Kepolisian (LSPD)
    polisi: {
        keywords: ['polisi', 'police', 'lspd', 'polda', 'kepolisian', 'satlantas', 'sabhara', 'brimob', 'polantas', 'mdt', 'callsign', 'skck'],
        name: 'Kepolisian (LSPD)',
        type: 'Faction (Law Enforcement)',
        description: 'Faction penegak hukum yang bertugas menjaga keamanan, ketertiban, dan menegakkan peraturan lalu lintas',
        ranks: [
            { level: 1, name: 'BHARADA' },
            { level: 2, name: 'BHARATU' },
            { level: 3, name: 'BHARAKA' },
            { level: 4, name: 'ABRIPDA' },
            { level: 5, name: 'ABRIPTU' },
            { level: 6, name: 'ABRIGPOL' },
            { level: 7, name: 'BRIPDA' },
            { level: 8, name: 'BRIPTU' },
            { level: 9, name: 'BRIGPOL' },
            { level: 10, name: 'BRIPKA' },
            { level: 11, name: 'AIPDA' },
            { level: 12, name: 'AIPTU' },
            { level: 13, name: 'IPDA' },
            { level: 14, name: 'IPTU' },
            { level: 15, name: 'AKP' },
            { level: 16, name: 'KOMPOL' },
            { level: 17, name: 'AKBP' },
            { level: 18, name: 'KOMBESPOL' },
            { level: 19, name: 'BRIGJEN' },
            { level: 20, name: 'IRJEN' },
            { level: 21, name: 'KOMJEN' },
            { level: 22, name: 'JENDERAL' }
        ],
        divisions: [
            { level: 1, name: 'SATLANTAS' },
            { level: 2, name: 'SABHARA' },
            { level: 3, name: 'BRIMOB' }
        ],
        locations: {
            polda: 'Markas Kepolisian',
            academy: 'Akademi Polisi',
            federal: 'Area Federal',
            mdc: 'Mobile Data Terminal'
        },
        requirements: [
            'Diundang oleh rank BRIGJEN ke atas',
            'Mematuhi aturan faction dan kode etik kepolisian'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction',
            'Area duty dengan seragam polisi',
            'Gudang senjata (armoury)',
            'Helipad helikopter',
            'Mobile Data Terminal (MDT)'
        ],
        services: [
            { name: 'Periksa Lisensi', description: 'Memeriksa lisensi kendaraan pemain' },
            { name: 'Geledah', description: 'Menggeledah inventory pemain' },
            { name: 'Tilang', description: 'Memberikan tilang kepada pelanggar' },
            { name: 'Impound', description: 'Menyita kendaraan ke Samsat/Asuransi' },
            { name: 'SKCK', description: 'Membuat Surat Keterangan Catatan Kepolisian' },
            { name: 'Tirelock', description: 'Mengunci ban kendaraan' }
        ],
        vehicles: [
            { name: 'Cruiser LSPD', model: 596, price: '$5,000' },
            { name: 'Cruiser SFPD', model: 597, price: '$5,000' },
            { name: 'HPV1000', model: 523, price: '$1,500' },
            { name: 'Premier', model: 426, price: '$5,000' },
            { name: 'Sanchez', model: 468, price: '$1,500' },
            { name: 'Sultan', model: 560, price: '$5,000' },
            { name: 'SWAT', model: 601, price: '$5,000' },
            { name: 'FBI Rancher', model: 490, price: '$5,000' },
            { name: 'NRG-500', model: 522, price: '$1,500' },
            { name: 'Police Maverick', model: 497 },
            { name: 'Police Boat', model: 430 }
        ],
        commands: [
            '/mdt - Mobile Data Terminal',
            '/callsign - Memasang callsign kendaraan',
            '/trace - Melacak nomor HP atau plat kendaraan',
            '/tirelock - Mengunci ban kendaraan',
            '/untirelock - Membuka kunci ban',
            '/pdm - Police Department Menu',
            '/pagate - Membuka gerbang akademi',
            '/spawnheli - Mengeluarkan helikopter',
            '/spawnboat - Mengeluarkan kapal',
            '/mpo - Megaphone',
            '/em - Emergency megaphone',
            '/makeskck - Membuat SKCK',
            '/makeplate - Membuat plat nomor',
            '/drag - Menyeret/menggendong',
            '/cuff - Memborgol',
            '/uncuff - Membuka borgol'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Akses brankas faction (minimal rank IPDA)',
            'Akses gudang senjata',
            'Bisa membuat SKCK dan plat nomor'
        ],
        note: 'Minimal rank BRIGJEN untuk invite/mengatur anggota'
    },
        // Faction Pring Sewu Beach Club
    pringsewu: {
        keywords: ['pring sewu', 'pringsewu', 'beach club', 'pantai', 'club malam', 'pring sewu beach club', 'psdj', 'dj'],
        name: 'Pring Sewu Beach Club',
        type: 'Faction (Entertainment/Club)',
        description: 'Faction hiburan malam yang menyediakan layanan club, musik DJ, dan berbagai minuman',
        ranks: [
            { level: 1, name: 'Magang' },
            { level: 2, name: 'Junior' },
            { level: 3, name: 'Pelayan' },
            { level: 4, name: 'Barista' },
            { level: 5, name: 'Senior' },
            { level: 6, name: 'Marketing' },
            { level: 7, name: 'Supervisor' },
            { level: 8, name: 'Manager' },
            { level: 9, name: 'Chief Officer' },
            { level: 10, name: 'Chief Executive' }
        ],
        locations: {
            club: 'Pring Sewu Beach Club',
            djBooth: 'Area DJ Pring Sewu (612.2645,-1873.5389,10.8429)'
        },
        requirements: [
            'Diundang oleh rank Manager ke atas',
            'Mematuhi aturan faction'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (Hotdog, Pizzaboy)',
            'Area DJ untuk memutar musik',
            'Area duty dengan seragam'
        ],
        services: [
            {
                name: 'Memasak Shot Deluxe',
                description: 'Minuman khas Pring Sewu'
            },
            {
                name: 'DJ Music',
                description: 'Memutar musik di area club'
            }
        ],
        cookingItems: [
            { name: 'Shot Deluxe', description: 'Minuman spesial Pring Sewu' }
        ],
        vehicles: [
            { name: 'Hotdog', model: 588 },
            { name: 'Pizzaboy', model: 448 }
        ],
        commands: [
            '/psdj - Memutar musik DJ (link mp3) atau "off" untuk matikan',
            '/cook - Membuka menu memasak',
            '/invite - Mengundang anggota (minimal Manager)',
            '/setrank - Mengatur rank anggota',
            '/kick - Mengeluarkan anggota',
            '/drag - Menyeret/menggendong player'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Bisa memasak item spesial faction',
            'Akses brankas faction (minimal rank Senior)',
            'Bisa menjadi DJ club'
        ],
        note: 'Minimal rank Manager untuk invite/mengatur anggota'
    },
        // Faction Sri Mersing Resto
    srimersing: {
        keywords: ['sri mersing', 'srimersing', 'resto', 'restoran', 'sri mersing resto', 'masak', 'cooking', 'makanan'],
        name: 'Sri Mersing Resto',
        type: 'Faction (Restaurant)',
        description: 'Faction restoran yang menyediakan berbagai makanan dan minuman spesial',
        ranks: [
            { level: 1, name: 'Magang' },
            { level: 2, name: 'Junior' },
            { level: 3, name: 'Pelayan' },
            { level: 4, name: 'Barista' },
            { level: 5, name: 'Senior' },
            { level: 6, name: 'Marketing' },
            { level: 7, name: 'Supervisor' },
            { level: 8, name: 'Manager' },
            { level: 9, name: 'Chief Officer' },
            { level: 10, name: 'Chief Executive' }
        ],
        locations: {
            resto: 'Sri Mersing Resto',
            kitchen: 'Dapur Sri Mersing'
        },
        requirements: [
            'Diundang oleh rank Supervisor ke atas',
            'Mematuhi aturan faction'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (Hotdog, Pizzaboy)',
            'Dapur untuk memasak',
            'Area duty dengan seragam'
        ],
        services: [
            {
                name: 'Memasak Buckshot Special',
                description: 'Minuman khas Sri Mersing'
            },
            {
                name: 'Memasak Frenchy Velty',
                description: 'Makanan khas Sri Mersing'
            }
        ],
        cookingItems: [
            { name: 'Buckshot Special', description: 'Minuman spesial Sri Mersing' },
            { name: 'Frenchy Velty', description: 'Makanan spesial Sri Mersing' }
        ],
        vehicles: [
            { name: 'Hotdog', model: 588 },
            { name: 'Pizzaboy', model: 448 }
        ],
        commands: [
            '/cook - Membuka menu memasak',
            '/invite - Mengundang anggota (minimal Supervisor)',
            '/setrank - Mengatur rank anggota',
            '/kick - Mengeluarkan anggota',
            '/drag - Menyeret/menggendong player'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Bisa memasak item spesial faction',
            'Akses brankas faction (minimal rank Marketing)'
        ],
        note: 'Minimal rank Supervisor untuk invite/mengatur anggota'
    },
        // Faction Uber (Transportasi/Online Taxi)
    uber: {
        keywords: ['uber', 'transportasi', 'online taxi', 'taxi online', 'gojek', 'antar jemput', 'uber eats', 'ag', 'cg', 'eg'],
        name: 'Uber',
        type: 'Faction (Transportation)',
        description: 'Faction transportasi online yang melayani antar jemput penumpang dan pesanan makanan (Uber Eats)',
        ranks: [
            { level: 1, name: 'Driver Baru' },
            { level: 2, name: 'Junior' },
            { level: 3, name: 'Senior' },
            { level: 4, name: 'Ast. Boss Uber' },
            { level: 5, name: 'Boss Uber' }
        ],
        locations: {
            garage: 'Garasi Uber',
            hq: 'Markas Uber'
        },
        requirements: [
            'Diundang oleh rank Manager ke atas',
            'Mematuhi aturan faction'
        ],
        facilities: [
            'Lemari penyimpanan faction (brankas)',
            'Garasi kendaraan faction (Manana, Solair, Merit, Taxi, Wayfarer, Cabbie)',
            'Area duty dengan seragam Uber'
        ],
        services: [
            {
                name: 'Uber Ride',
                description: 'Layanan antar jemput penumpang'
            },
            {
                name: 'Uber Eats',
                description: 'Layanan antar pesanan makanan dari Pring Sewu'
            }
        ],
        vehicles: [
            { name: 'Manana', model: 410 },
            { name: 'Solair', model: 458 },
            { name: 'Merit', model: 551 },
            { name: 'Taxi', model: 420 },
            { name: 'Wayfarer', model: 586 },
            { name: 'Cabbie', model: 438 }
        ],
        commands: [
            '/ag - Menerima orderan Uber (Accept Order)',
            '/cg - Cek detail orderan (Check Order)',
            '/eg - Menyelesaikan orderan (End Order)',
            '/invite - Mengundang anggota (minimal Ast. Boss Uber)',
            '/setrank - Mengatur rank anggota',
            '/kick - Mengeluarkan anggota',
            '/drag - Menyeret/menggendong player'
        ],
        benefits: [
            'Gaji faction mingguan',
            'Akses kendaraan faction',
            'Akses brankas faction (minimal rank Ast. Boss Uber)',
            'Mendapatkan orderan dari player',
            'Uang masuk ke vault faction'
        ],
        note: 'Minimal rank Ast. Boss Uber untuk invite/mengatur anggota'
    }
};