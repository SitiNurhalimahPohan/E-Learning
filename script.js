const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');
const bgMusic = document.getElementById('bgMusic');
const modalUI = new bootstrap.Modal(document.getElementById('myModal'));

// Autofocus saat halaman dimuat
window.onload = function() {
    document.getElementById("userInput").focus();
};

// 1. Tombol Instruksi
function putarInstruksi() {
    document.getElementById('soundClick').play();
    document.getElementById('speechLogin').play(); 
    bgMusic.volume = 0.4;
    bgMusic.play();
}

// 2. Logika Login
function prosesLogin() {
    document.getElementById('soundClick').play(); 
    const user = document.getElementById('userInput').value;

    if(user.toLowerCase().trim() === "siti cantik") {
        document.getElementById('soundSuccess').play(); 
        document.getElementById('speechWelcome').play(); 
        
        setTimeout(() => {
            loginPage.classList.add('d-none');
            dashboardPage.classList.remove('d-none');
        }, 800);
    } else {
        document.getElementById('soundError').play(); 
        setTimeout(() => {
            document.getElementById('modalIcon').innerHTML = '<i class="bi bi-x-circle-fill text-danger display-1"></i>';
            document.getElementById('modalTitle').innerText = "Akses Ditolak";
            document.getElementById('modalBody').innerHTML = "Username tidak terdaftar!<br>Masukkan nama <b>siti cantik</b>.";
            modalUI.show();
        }, 500); 
    }
}

// Fitur Enter untuk Login
document.getElementById("userInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        prosesLogin();
    }
});

// 3. Notifikasi Tugas
function cekTugas(materi) {
    document.getElementById('soundNotify').play(); 
    let konten = "";
    
    if (materi === 'Matematika Diskrit') {
        konten = `
            <div class="text-start bg-light p-3 rounded-4">
                <p class="small fw-bold mb-2 text-primary text-center">Tugas Matematika Diskrit</p>
                <ul class="small list-unstyled mb-0">
                    <li class="mb-2"><i class="bi bi-check-circle-fill text-success"></i> 1. Himpunan & Logika</li>
                    <li class="mb-2"><i class="bi bi-check-circle-fill text-success"></i> 2. Relasi & Fungsi</li>
                    <li class="mb-2"><i class="bi bi-hourglass-split text-warning"></i> 3. Matriks (Proses pengerjaan)</li>
                    <li class="mb-2"><i class="bi bi-circle text-muted"></i> 4. Teori Graf & Pohon</li>
                    <li><i class="bi bi-circle text-muted"></i> 5. Kompleksitas Algoritma</li>
                </ul>
            </div>`;
    } else if (materi === 'IMK') {
        konten = `
            <div class="text-start bg-light p-3 rounded-4">
                <p class="small fw-bold mb-2 text-primary text-center">Tugas Interaksi Manusia & Komputer</p>
                <ul class="small list-unstyled mb-0">
                    <li class="mb-2"><i class="bi bi-check-circle-fill text-success"></i> 1. Analisis User Interface</li>
                    <li><i class="bi bi-check-circle-fill text-success"></i> 2. Desain High-Fidelity Prototype</li>
                </ul>
            </div>`;
    } else if (materi === 'Basis Data') {
        konten = `
            <div class="text-start bg-light p-3 rounded-4">
                <p class="small fw-bold mb-2 text-primary text-center">Tugas Basis Data</p>
                <ul class="small list-unstyled mb-0">
                    <li class="mb-2"><i class="bi bi-check-circle-fill text-success"></i> 1. Desain ER-Diagram (ERD)</li>
                    <li class="mb-2"><i class="bi bi-hourglass-split text-warning"></i> 2. Normalisasi Tabel (1NF-3NF)</li>
                    <li><i class="bi bi-circle text-muted"></i> 3. Implementasi Query SQL</li>
                </ul>
            </div>`;
    } else if (materi === 'Pemrograman Web') {
        konten = `
            <div class="text-start bg-light p-3 rounded-4">
                <p class="small fw-bold mb-2 text-primary text-center">Tugas Pemrograman Web</p>
                <ul class="small list-unstyled mb-0">
                    <li class="mb-2"><i class="bi bi-check-circle-fill text-success"></i> 1. Layouting dengan HTML5 & CSS3</li>
                    <li class="mb-2"><i class="bi bi-check-circle-fill text-success"></i> 2. Integrasi Framework Bootstrap</li>
                    <li class="mb-2"><i class="bi bi-hourglass-split text-warning"></i> 3. Manipulasi DOM Javascript</li>
                    <li><i class="bi bi-circle text-muted"></i> 4. Pembuatan Project Website Dinamis</li>
                </ul>
            </div>`;
    }

    setTimeout(() => {
        document.getElementById('modalIcon').innerHTML = '<i class="bi bi-journal-check text-primary display-1"></i>';
        document.getElementById('modalTitle').innerText = materi;
        document.getElementById('modalBody').innerHTML = konten;
        modalUI.show();
    }, 500);
}

function tutupModal() {
    document.getElementById('soundClick').play(); 
    modalUI.hide();
}

function toggleMusic() {
    const icon = document.getElementById('musicIcon');
    if (bgMusic.paused) {
        bgMusic.play();
        icon.className = "bi bi-music-note-beamed";
    } else {
        bgMusic.pause();
        icon.className = "bi bi-volume-mute";
    }
}