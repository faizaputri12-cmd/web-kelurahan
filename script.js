// Keterangan: Fungsi cerdas pengatur sistem buka-tutup (Accordion) menu website
function toggleInfo(id) {
    // 1. Dapatkan kotak konten berdasarkan target ID yang diklik
    const konten = document.getElementById(id);
    
    // 2. Cek apakah menu tersebut saat ini sudah terbuka atau belum
    const apakahTerbuka = konten.classList.contains('show');

    // 3. TUTUP SEMUA KOTAK SEBELUMNYA (Menjamin semua menu tertutup murni di awal)
    document.querySelectorAll('.content-hide').forEach(el => {
        el.classList.remove('show');
    });

    // 4. JIKA SEBELUMNYA TERTUTUP, MAKA SEKARANG BUKA KOTAK TERSEBUT
    if (!apakahTerbuka) {
        konten.classList.add('show');
    }
}