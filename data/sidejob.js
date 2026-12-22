// File: data/sidejobs.js

module.exports = {
    // Side Job Porter (Kuli Angkut)
    porter: {
        keywords: ['porter', 'kuli angkut', 'angkut barang', 'pindah barang', 'kuli'],
        name: 'Porter (Kuli Angkut)',
        type: 'Side Job',
        description: 'Mengangkut barang dari gudang ke tempat tujuan yang ditentukan',
        locations: {
            startArea: 'Area Start Porter (Porter_StartArea)',
            dropPoints: '7 titik drop-off random (B3A1C2, B2A3C1, B1A2C3, A2B1C3, A1B3C2, C1A3B2, C2A1B1)'
        },
        requirements: [
            'Job Porter aktif',
            'Tidak dalam keadaan pingsan',
            'Tidak sedang mengangkut barang'
        ],
        process: [
            {
                step: 1,
                name: 'Ambil Barang',
                action: 'Dekati area start porter dan tekan Y',
                result: 'Mendapatkan barang yang diangkut',
                note: 'Karakter akan berganti animasi menggendong'
            },
            {
                step: 2,
                name: 'Lihat Tujuan',
                action: 'Perhatikan footer text yang muncul',
                example: 'Letakkan barang ke ~r~B3A1C2',
                note: 'Tujuan akan random dari 7 kemungkinan'
            },
            {
                step: 3,
                name: 'Cari Tempat Tujuan',
                action: 'Cari titik drop-off yang sesuai dengan kode yang diberikan',
                note: 'Setiap kode memiliki lokasi berbeda'
            },
            {
                step: 4,
                name: 'Letakkan Barang',
                action: 'Dekati titik drop-off yang benar dan tekan Y',
                requirement: 'Tempat harus sesuai dengan kode tujuan'
            },
            {
                step: 5,
                name: 'Dapatkan Upah',
                action: 'Setelah meletakkan barang, dapatkan upah',
                salary: 'Rp 22 per kg (berat random 1-20 kg)',
                result: 'Upah maksimal Rp 440'
            }
        ],
        dropLocations: [
            { code: 'B3A1C2', description: 'Titik drop 1' },
            { code: 'B2A3C1', description: 'Titik drop 2' },
            { code: 'B1A2C3', description: 'Titik drop 3' },
            { code: 'A2B1C3', description: 'Titik drop 4' },
            { code: 'A1B3C2', description: 'Titik drop 5' },
            { code: 'C1A3B2', description: 'Titik drop 6' },
            { code: 'C2A1B1', description: 'Titik drop 7' }
        ],
        notes: [
            'Tujuan drop-off random setiap kali ambil barang',
            'Barang harus diletakkan di tempat yang sesuai',
            'Jika salah tempat, barang tidak bisa diletakkan',
            'Upah tergantung berat barang (random 1-20 kg)',
            'Karakter akan menggendong barang selama mengangkut'
        ]
    },
        // Side Job Supir Angkot (Angkot Driver)
    angkot: {
        keywords: ['supir angkot', 'angkot', 'angkutan kota', 'driver angkot', 'public transport', 'mikrolet'],
        name: 'Supir Angkot',
        type: 'Side Job',
        description: 'Mengantar penumpang keliling kota dengan rute tetap menggunakan angkot',
        locations: {
            startPoint: 'Pool Angkot (1691.8894,-1458.7782,13.5469)',
            routes: '2 rute berbeda (Rute 25 dan Rute 36)'
        },
        requirements: [
            'Job Supir Angkot aktif',
            'Tidak dalam keadaan pingsan'
        ],
        routes: [
            {
                name: 'Rute 25',
                vehicle: 'Kendaraan model 440',
                totalStops: '23 titik',
                finishBonus: '$50'
            },
            {
                name: 'Rute 36',
                vehicle: 'Kendaraan model 482',
                totalStops: '23 titik',
                finishBonus: '$50'
            }
        ],
        process: [
            {
                step: 1,
                name: 'Mulai Pekerjaan',
                action: 'Dekati pool angkot dan tekan Y',
                options: 'Rute akan dipilih random'
            },
            {
                step: 2,
                name: 'Ambil Angkot',
                action: 'Angkot akan spawn dan kamu langsung masuk',
                note: 'Mesin sudah menyala'
            },
            {
                step: 3,
                name: 'Jemput Penumpang',
                action: 'Ikuti race checkpoint ke titik penjemputan',
                note: 'Penumpang (actor) akan muncul di beberapa titik'
            },
            {
                step: 4,
                name: 'Tunggu Penumpang Naik',
                action: 'Sampai di titik penjemputan, tunggu penumpang naik',
                duration: 'Progress bar penumpang naik'
            },
            {
                step: 5,
                name: 'Lanjutkan Perjalanan',
                action: 'Setelah penumpang naik, lanjut ke checkpoint berikutnya'
            },
            {
                step: 6,
                name: 'Selesai',
                action: 'Sampai di titik akhir (rute 23), pekerjaan selesai',
                result: 'Mendapatkan bonus $50'
            }
        ],
        features: [
            'Penumpang (actor) muncul random di beberapa titik',
            'Ada 2 rute berbeda dengan kendaraan berbeda',
            'Bisa membatalkan pekerjaan dengan tekan Y di pool'
        ],
        notes: [
            'Rute dipilih secara random saat mulai',
            'Rute 25 menggunakan kendaraan model 440',
            'Rute 36 menggunakan kendaraan model 482',
            'Penumpang hanya muncul di titik-titik tertentu',
            'Setiap selesai rute mendapat bonus $50'
        ]
    },
        // Side Job Supir Mixer (Mixer Driver)
    mixer: {
        keywords: ['supir mixer', 'mixer', 'beton', 'driver mixer', 'batching plant', 'truk mixer', 'semen', 'pasir', 'krikil'],
        name: 'Supir Mixer',
        type: 'Side Job',
        description: 'Mengatur takaran beton (semen, pasir, krikil, air) dan mengantar ke lokasi proyek',
        locations: {
            startPoint: 'Batching Plant (640.5365,1237.4777,11.6895)',
            batchingArea: 'Area pengisian beton (589.4763,1245.1146,12.6529)'
        },
        requirements: [
            'Job Supir Mixer aktif',
            'Tidak dalam keadaan pingsan'
        ],
        process: [
            {
                step: 1,
                name: 'Mulai Pekerjaan',
                action: 'Dekati Batching Plant dan tekan Y',
                result: 'Truk mixer akan spawn'
            },
            {
                step: 2,
                name: 'Naik Truk',
                action: 'Naik ke truk mixer',
                note: 'Mesin sudah menyala'
            },
            {
                step: 3,
                name: 'Buka Menu Takaran',
                action: 'Dekati area batching (crouch/KETIK)',
                result: 'Menu pengaturan takaran muncul'
            },
            {
                step: 4,
                name: 'Atur Takaran',
                action: 'Klik pada bahan yang ingin diatur',
                materials: ['Semen', 'Pasir', 'Krikil 1-2', 'Krikil 2-3', 'Air'],
                range: '1 - 1200',
                note: 'Ikuti angka yang ditampilkan di alat'
            },
            {
                step: 5,
                name: 'Konfirmasi',
                action: 'Setelah semua takaran sesuai, konfirmasi',
                result: 'Proses pencampuran beton dimulai'
            },
            {
                step: 6,
                name: 'Ikuti Checkpoint',
                action: 'Ikuti race checkpoint ke lokasi proyek'
            },
            {
                step: 7,
                name: 'Tuang Beton',
                action: 'Sampai di lokasi proyek, proses penuangan otomatis',
                duration: 'Progress bar menuangkan'
            },
            {
                step: 8,
                name: 'Selesai',
                action: 'Pekerjaan selesai',
                salary: 'Bonus $150'
            }
        ],
        features: [
            'Menu interaktif untuk mengatur takaran',
            'Angka takaran random setiap kali (200-1100)',
            'Harus mengikuti angka yang ditampilkan',
            'Truk mixer model 524'
        ],
        notes: [
            'Tekan CROUCH (CTRL) di area batching untuk membuka menu',
            'Takaran harus sesuai dengan yang ditampilkan',
            'Jika takaran salah, beton tidak bisa dicampur',
            'Setiap selesai mendapat bonus $150'
        ],
        command: 'Tekan CROUCH di area batching untuk mengatur takaran'
    }
};