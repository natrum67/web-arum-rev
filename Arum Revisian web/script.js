/* ==========================================================================
   FILE JAVASCRIPT (script.js) - KODINGAN UTAMA DARI AWAL
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    
    // ----------------------------------------------------------------------
    // 1. EFEK MENU AKTIF OTOMATIS (HIGHLIGHT NAVBAR)
    // ----------------------------------------------------------------------
    // Fungsi: Otomatis mendeteksi halaman yang sedang dibuka dan menyalakan menu di atas.
    const currentUrl = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        const linkAttribute = link.getAttribute("href");
        
        // Jika nama file HTML cocok dengan link di navbar
        if (currentUrl === linkAttribute) {
            navLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");
        }
    });


    // ----------------------------------------------------------------------
    // 2. POP-UP INTERAKTIF UNTUK HALAMAN UNDUHAN
    // ----------------------------------------------------------------------
    // Fungsi: Memberikan konfirmasi saat warga menekan tombol merah unduh surat.
    const downloadButton = document.querySelector(".btn-download");
    
    if (downloadButton) {
        downloadButton.addEventListener("click", function (event) {
            // Memunculkan kotak konfirmasi pop-up di browser
            const yakin = confirm("Apakah Anda yakin ingin mengunduh Surat Kelurahan ini?");
            
            // Jika warga menekan tombol 'Cancel' atau 'Batal'
            if (!yakin) {
                event.preventDefault(); // Membalkan proses download berkas
            } else {
                alert("Surat berhasil diunduh! Silakan periksa folder Download pada perangkat Anda.");
            }
        });
    }


    // ----------------------------------------------------------------------
    // 3. SALAM OTOMATIS MENGIKUTI JAM (UNTUK BERANDA)
    // ----------------------------------------------------------------------
    // Fungsi: Mengubah teks judul di Beranda menjadi Selamat Pagi/Siang/Sore/Malam otomatis.
    const welcomeHeader = document.querySelector(".welcome-section h1");
    
    if (welcomeHeader) {
        const jam = new Date().getHours();
        let salam = "Selamat Datang";

        if (jam >= 4 && jam < 11) {
            salam = "Selamat Pagi";
        } else if (jam >= 11 && jam < 15) {
            salam = "Selamat Siang";
        } else if (jam >= 15 && jam < 18) {
            salam = "Selamat Sore";
        } else {
            salam = "Selamat Malam";
        }

        // Mengganti teks di elemen HTML Beranda kamu
        welcomeHeader.innerText = `${salam} di Kampung Sidorejo`;
    }

})