// File: data/commands.js

module.exports = {
    general: {
        keywords: ['command', 'cmd', 'perintah', 'commands list', 'daftar command', '/help'],
        name: 'General Commands',
        description: 'Perintah dasar yang sering digunakan',
        commands: [
            { cmd: '/cc atau /clearchat', desc: 'Membersihkan chat' },
            { cmd: '/sm', desc: 'Cek status mendung untuk kegiatan roleplay' },
            { cmd: '/cl', desc: 'Kalkulator sederhana (contoh: /cl 25 * 3)' },
            { cmd: '/delay atau /delays', desc: 'Cek waktu cooldown sidejob' },
            { cmd: '/sv', desc: 'Mengatur jarak voice chat (Teriak/Normal/Bisik)' },
            { cmd: '/svkey', desc: 'Mengatur keybind untuk voice chat' },
            { cmd: '/fixme', desc: 'Melaporkan bug atau karakter stuck ke admin' },
            { cmd: '/id', desc: 'Mencari player berdasarkan nama' },
            { cmd: '/netstats', desc: 'Cek ping, packet loss, dan playtime' },
            { cmd: '/admins', desc: 'Melihat daftar admin online' },
            { cmd: '/stats', desc: 'Melihat statistik karakter sendiri' },
            { cmd: '/stopsong', desc: 'Mematikan musik yang sedang diputar' },
            { cmd: '/qa', desc: 'Menjawab quiz dari admin' },
            { cmd: '/cursor', desc: 'Mengaktifkan cursor mode' },
            { cmd: '/help', desc: 'Menu bantuan utama' },
            { cmd: '/setrender', desc: 'Mengatur jarak render object' },
            { cmd: '/takebx', desc: 'Mengambil boombox yang diletakkan' },
            { cmd: '/flist', desc: 'Melihat daftar faction yang sedang on duty' },
            { cmd: '/famon', desc: 'Melihat anggota family/badside' },
            { cmd: '/fon', desc: 'Melihat anggota faction' },
            { cmd: '/hidektd', desc: 'Menyembunyikan semua textdraw informasi' },
            { cmd: '/pay', desc: 'Memberikan uang ke player lain (max $5.000)' },
            { cmd: '/gdm', desc: 'Memberikan dirty money ke player lain' },
            { cmd: '/myv', desc: 'Melihat daftar kendaraan milik sendiri' },
            { cmd: '/fhelp', desc: 'Bantuan command faction' },
            { cmd: '/fa', desc: 'Announcement faction ke seluruh server' },
            { cmd: '/ro', desc: 'Radio chat internal faction' },
            { cmd: '/rdo', desc: 'Radio chat antar faction pemerintah' },
            { cmd: '/carry', desc: 'Menggendong/menyeret player' },
            { cmd: '/sellveh', desc: 'Menjual kendaraan ke player lain' },
            { cmd: '/accept', desc: 'Menerima tawaran (buyveh, carry, eshared)' },
            { cmd: '/dokterlokal', desc: 'Memanggil dokter lokal jika tidak ada EMS' },
            { cmd: '/stopsmoke', desc: 'Berhenti merokok' },
            { cmd: '/stopeating', desc: 'Berhenti makan' },
            { cmd: '/stopdrinking', desc: 'Berhenti minum' },
            { cmd: '/toggle', desc: 'Mengatur toggle notifikasi' },
            { cmd: '/skydive', desc: 'Sky diving di area tertentu ($650)' },
            { cmd: '/fams', desc: 'Melihat daftar family/badside' },
            { cmd: '/mywarns', desc: 'Melihat riwayat peringatan' },
            { cmd: '/eject', desc: 'Menendang penumpang dari kendaraan sendiri' },
            { cmd: '/afk', desc: 'Mode AFK' },
            { cmd: '/mylevel', desc: 'Cek level dan playtime karakter' },
            { cmd: '/pawn', desc: 'Menjual barang ke pawn shop' },
            { cmd: '/handbrake', desc: 'Mengaktifkan handbrake kendaraan' },
            { cmd: '/cook', desc: 'Memasak (faction restoran)' },
            { cmd: '/slice', desc: 'Memotong bahan masakan' },
            { cmd: '/flare', desc: 'Meletakkan flare (Polisi/EMS)' },
            { cmd: '/unflare', desc: 'Menghapus flare' },
            { cmd: '/setbadge', desc: 'Mengatur nomor lencana (Polisi/EMS)' },
            { cmd: '/livestream', desc: 'Membagikan status livestream' },
            { cmd: '/unbfold', desc: 'Membuka blindfold player' },
            { cmd: '/saveme', desc: 'Menyimpan data karakter' },
            { cmd: '/out', desc: 'Keluar dari persembunyian (tong sampah/trunk)' },
            { cmd: '/time', desc: 'Melihat waktu server' },
            { cmd: '/sb', desc: 'Mengaktifkan/mematikan seatbelt' },
            { cmd: '/addlabel', desc: 'Membuat label 3D untuk faction' },
            { cmd: '/vcolorlist', desc: 'Melihat daftar warna kendaraan' },
            { cmd: '/fs', desc: 'Mengubah fighting style di Cobra GYM' },
            { cmd: '/mprice', desc: 'Melihat harga jual barang' },
            { cmd: '/gps', desc: 'Membuka menu GPS lokasi' },
            { cmd: '/i', desc: 'Membuka inventory' },
            { cmd: '/looting', desc: 'Mengambil senjata dari player pingsan (family)' }
        ]
    },
    
    vehicle: {
        keywords: ['command kendaraan', 'vehicle command', 'mobil command', '/myv', '/sellveh', '/eject', '/sb', '/handbrake'],
        name: 'Vehicle Commands',
        description: 'Perintah seputar kendaraan',
        commands: [
            { cmd: '/myv', desc: 'Melihat daftar kendaraan milik sendiri' },
            { cmd: '/sellveh', desc: 'Menjual kendaraan ke player lain' },
            { cmd: '/eject', desc: 'Menendang penumpang dari kendaraan sendiri' },
            { cmd: '/sb', desc: 'Mengaktifkan/mematikan seatbelt' },
            { cmd: '/handbrake', desc: 'Mengaktifkan handbrake kendaraan' },
            { cmd: '/vcolorlist', desc: 'Melihat daftar warna kendaraan' }
        ]
    },
    
    roleplay: {
        keywords: ['command roleplay', 'rp command', '/me', '/do', '/ado', '/carry', '/accept'],
        name: 'Roleplay Commands',
        description: 'Perintah untuk roleplay',
        commands: [
            { cmd: '/carry', desc: 'Menggendong/menyeret player' },
            { cmd: '/accept carry', desc: 'Menerima gendongan' },
            { cmd: '/accept eshared', desc: 'Menerima animasi interaksi (cipok, salam, dll)' },
            { cmd: '/stopsmoke', desc: 'Berhenti merokok' },
            { cmd: '/stopeating', desc: 'Berhenti makan' },
            { cmd: '/stopdrinking', desc: 'Berhenti minum' },
            { cmd: '/flare', desc: 'Meletakkan flare (Polisi/EMS)' },
            { cmd: '/livestream', desc: 'Membagikan status livestream' },
            { cmd: '/out', desc: 'Keluar dari persembunyian' }
        ]
    },
    
    inventory: {
        keywords: ['inventory', 'item', 'barang', '/i', '/pawn', '/looting'],
        name: 'Inventory Commands',
        description: 'Perintah untuk mengelola inventory',
        commands: [
            { cmd: '/i', desc: 'Membuka inventory' },
            { cmd: '/pawn', desc: 'Menjual barang ke pawn shop' },
            { cmd: '/looting', desc: 'Mengambil senjata dari player pingsan (family)' }
        ]
    },
    
    faction: {
        keywords: ['faction command', 'command faction', '/fa', '/ro', '/rdo', '/fon', '/flist', '/addlabel'],
        name: 'Faction Commands',
        description: 'Perintah khusus faction',
        commands: [
            { cmd: '/fa', desc: 'Announcement faction ke seluruh server' },
            { cmd: '/ro', desc: 'Radio chat internal faction' },
            { cmd: '/rdo', desc: 'Radio chat antar faction pemerintah' },
            { cmd: '/fon', desc: 'Melihat anggota faction' },
            { cmd: '/flist', desc: 'Melihat daftar faction yang sedang on duty' },
            { cmd: '/addlabel', desc: 'Membuat label 3D untuk faction' },
            { cmd: '/fhelp', desc: 'Bantuan command faction spesifik' }
        ]
    },
    
    gps: {
        keywords: ['gps', 'lokasi', 'location', '/gps'],
        name: 'GPS Commands',
        description: 'Perintah untuk navigasi',
        commands: [
            { cmd: '/gps', desc: 'Membuka menu GPS lokasi (Umum, Kerja, Hobi, Bisnis, ATM, SPBU, Garasi, House)' }
        ]
    },
    
    economy: {
        keywords: ['uang', 'money', 'pay', 'gdm', 'mprice', '/pay', '/gdm', '/mprice'],
        name: 'Economy Commands',
        description: 'Perintah terkait ekonomi',
        commands: [
            { cmd: '/pay', desc: 'Memberikan uang ke player lain (max $5.000)' },
            { cmd: '/gdm', desc: 'Memberikan dirty money ke player lain' },
            { cmd: '/mprice', desc: 'Melihat harga jual barang' }
        ]
    },
    
    job: {
        keywords: ['job command', 'kerja command', '/cook', '/slice', '/delay'],
        name: 'Job Commands',
        description: 'Perintah untuk pekerjaan',
        commands: [
            { cmd: '/cook', desc: 'Memasak (faction restoran: Pring Sewu, Pinky Tiger, Sri Mersing, Bintang Kejora)' },
            { cmd: '/slice', desc: 'Memotong bahan masakan (kentang, kubis, bawang, tomat)' },
            { cmd: '/delay', desc: 'Cek waktu cooldown sidejob' }
        ]
    },
    
    admin: {
        keywords: ['admin command', '/admins', '/fixme', '/qa'],
        name: 'Admin Related Commands',
        description: 'Perintah terkait admin',
        commands: [
            { cmd: '/admins', desc: 'Melihat daftar admin online' },
            { cmd: '/fixme', desc: 'Melaporkan bug atau karakter stuck ke admin' },
            { cmd: '/qa', desc: 'Menjawab quiz dari admin' }
        ]
    },
    
    utility: {
        keywords: ['utility', 'cek', 'info', '/id', '/netstats', '/stats', '/time', '/mylevel', '/mywarns'],
        name: 'Utility Commands',
        description: 'Perintah untuk cek informasi',
        commands: [
            { cmd: '/id', desc: 'Mencari player berdasarkan nama' },
            { cmd: '/netstats', desc: 'Cek ping, packet loss, dan playtime' },
            { cmd: '/stats', desc: 'Melihat statistik karakter sendiri' },
            { cmd: '/time', desc: 'Melihat waktu server' },
            { cmd: '/mylevel', desc: 'Cek level dan playtime karakter' },
            { cmd: '/mywarns', desc: 'Melihat riwayat peringatan' },
            { cmd: '/sm', desc: 'Cek status mendung untuk kegiatan roleplay' }
        ]
    }
};