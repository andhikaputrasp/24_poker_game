const fs = require('fs');
const path = require('path');

const replacements = {
    // ActionModal
    "'Batal'": "'Cancel'",

    // ChatMenu
    '"lama"': '"too slow"',
    '"bot"': '"bot"',
    '"seru ya bego begoin orang"': '"ez game"',
    '"akarin dulu baru bagiin"': '"think harder"',
    '"pemikiran lu kejauhan"': '"you are overthinking it"',
    '"gampang itu"': '"that is easy"',
    '"belajar lagi sana"': '"go study some more"',
    '"gak ada lawan sepadan"': '"no worthy opponents"',
    "Quick Chat": "Quick Chat",

    // GuideModal
    "Cara Bermain": "How to Play",
    "1. Tujuan Permainan": "1. Objective",
    "Gunakan operasi matematika (Tambah, Kurang, Kali, Bagi) pada 4 kartu yang diberikan untuk menghasilkan nilai persis 24.": "Use mathematical operations (Add, Subtract, Multiply, Divide) on the 4 given cards to make exactly 24.",
    "2. Nilai Kartu": "2. Card Values",
    "As (A):": "Ace (A):",
    "Sesuai angkanya": "Face value",
    "3. Waktu & Poin": "3. Time & Points",
    "Terdapat batas waktu pada setiap rondenya. Semakin cepat kamu menemukan jawaban yang benar, semakin besar poin yang kamu dapatkan!": "There is a time limit for each round. The faster you find the correct answer, the more points you get!",
    "4. Pemenang": "4. Winner",
    "Pemain dengan poin tertinggi pada akhir semua ronde dinyatakan sebagai pemenang.": "The player with the highest points at the end of all rounds is declared the winner.",
    "Mengerti": "Understood",

    // Home
    "'Perhatian', 'Silakan masukkan nama Anda!'": "'Attention', 'Please enter your name!'",
    "'Gagal'": "'Failed'",
    "'Perhatian', 'Silakan masukkan nama dan ID Room!'": "'Attention', 'Please enter your name and Room ID!'",
    "Mainkan kartu remi, bentuk angka 24!": "Play cards, make 24!",
    "Buat Room Baru": "Create New Room",
    "Gabung Room": "Join Room",
    ">Buat Room<": ">Create Room<",
    "Nama Pemain": "Player Name",
    "Masukkan namamu": "Enter your name",
    "Maks Pemain": "Max Players",
    "4 Pemain": "4 Players",
    "8 Pemain": "8 Players",
    "12 Pemain": "12 Players",
    "Waktu (detik)": "Time (seconds)",
    "60 detik": "60 seconds",
    "90 detik": "90 seconds",
    "120 detik": "120 seconds",
    "Jumlah Round / Kartu": "Number of Rounds / Cards",
    "10 Round (40 Kartu)": "10 Rounds (40 Cards)",
    "20 Round (80 Kartu)": "20 Rounds (80 Cards)",
    "Misal: ABCD": "E.g.: ABCD",
    "Masuk Room": "Enter Room",
    "Kembali Menu Utama": "Back to Main Menu",

    // Lobby
    "'Dikeluarkan', 'Anda telah dikeluarkan dari room oleh Host.'": "'Kicked', 'You have been kicked from the room by the Host.'",
    "'Kick Player', 'Keluarkan pemain ini dari room?'": "'Kick Player', 'Kick this player from the room?'",
    "'Keluar Room', 'Apakah Anda yakin ingin keluar dari room ini?'": "'Leave Room', 'Are you sure you want to leave this room?'",
    "Menunggu pemain lain bergabung...": "Waiting for other players to join...",
    "Salin ID Room": "Copy Room ID",
    "Keluar Lobby": "Leave Lobby",
    ">Keluar<": ">Leave<",
    "Pengaturan Room": "Room Settings",
    "Klik untuk ganti warna": "Click to change color",
    ">Kosong<": ">Empty<",
    "MULAI PERMAINAN": "START GAME",
    "Menunggu host (": "Waiting for host (",
    ") untuk memulai permainan...": ") to start the game...",
    ">Selesai<": ">Done<",
    "Jumlah Mode & Kartu": "Number of Rounds & Cards",
    "Disconnected": "Disconnected",

    // Game
    "'Keluar Pertandingan', 'Apakah Anda yakin ingin menyerah dan keluar dari room ini?'": "'Leave Match', 'Are you sure you want to surrender and leave this room?'",
    "Sisa Waktu:": "Time Left:",
    "Temukan 24": "Find 24",
    "Geser kartu untuk menukar posisi. Klik tombol bulat untuk ganti operator.": "Drag cards to swap positions. Click the round button to change operator.",
    "Pilihan Pola Kurung": "Parentheses Pattern Selection",
    "Klik untuk Mengubah Pola": "Click to Change Pattern",
    "Kirim Jawaban": "Submit Answer",
    "Sisa Coba:": "Tries Left:",
    "✓ Menjawab": "✓ Answered",
    "Jawab (24)": "Answer (24)",
    "Terkunci": "Locked",
    "Menunggu Vote Shuffle": "Waiting for Vote Shuffle",
    "Papan Peringkat Akhir (Round": "Final Leaderboard (Round",
    "Papan Peringkat Ronde": "Round Leaderboard",
    "✨ Pemenang": "✨ Winner",
    ">Kalah<": ">Lost<",
    "Waktu Mengerjakan:": "Time Taken:",
    "Tidak Menjawab / Gagal": "No Answer / Failed",
    "Memulai round berikutnya dalam beberapa detik...": "Starting the next round in a few seconds...",
    "Kembali ke Lobby": "Back to Lobby",
    "✅ Selesai": "✅ Done",
    "🔒 Gagal": "🔒 Failed",
    "🤔 Berpikir": "🤔 Thinking",
    ">Penonton<": ">Spectator<",
    "'🔌 Offline'": "'🔌 Offline'",

    // GameState.ts
    "'Pemain dengan nama tersebut sudah ada di room ini.'": "'A player with that name is already in this room.'",
    "'Benar!'": "'Correct!'",
    "'Salah! Sisa percobaan: '": "'Wrong! Tries left: '",
    "'Tunggu 1 detik sebelum percakapan lain...'": "'Wait 1 second before sending another message...'",
    "'Tunggu 5 detik untuk mengirim chat lagi.'": "'Wait 5 seconds before sending another message.'"
};

const walkSync = (dir, filelist = []) => {
    fs.readdirSync(dir).forEach(file => {
        const dirFile = path.join(dir, file);
        try {
            filelist = walkSync(dirFile, filelist);
        } catch (err) {
            if (err.code === 'ENOTDIR' || err.code === 'EBADF') {
                if (file.endsWith('.tsx') || file.endsWith('.ts')) {
                    filelist.push(dirFile);
                }
            }
        }
    });
    return filelist;
};

let files = [];
try { files = files.concat(walkSync('c:\\\\Users\\\\andhi\\\\Proyek-Tailwind\\\\client\\\\src')); } catch (e) { }
try { files = files.concat(walkSync('c:\\\\Users\\\\andhi\\\\Proyek-Tailwind\\\\server\\\\src')); } catch (e) { }

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let newContent = content;
    for (const [key, value] of Object.entries(replacements)) {
        newContent = newContent.split(key).join(value);
    }
    if (content !== newContent) {
        fs.writeFileSync(file, newContent, 'utf8');
        console.log('Updated ' + file);
    }
});
