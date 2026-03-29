/**
 * Javascriupt Template untuk Web Undangan Digital Khitanan
 * Disesuaikan untuk interaksi penyalinan nomor rekening
 */

document.addEventListener('DOMContentLoaded', () => {
  // Fungsi Salin (Copy) Teks ke Clipboard
  const copyButtons = document.querySelectorAll('.btn-copy');
  
  copyButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Mengambil target data yang ingin disalin dari atribut 'data-copy'
      const textToCopy = button.getAttribute('data-copy');
      
      if (textToCopy) {
        // Menggunakan navigator clipboard API yang modern
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast('Nomor Rekening Berhasil Disalin!');
        }).catch(err => {
          console.error('Gagal menyalin teksi: ', err);
          showToast('Gagal menyalin, coba lakukan manual.');
        });
      }
    });
  });

  // Fungsi Notifikasi / Toast
  function showToast(message) {
    // Buat elemen div jika belum ada
    let toast = document.getElementById('toast-notification');
    
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-notification';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    
    // Tampilkan
    setTimeout(() => {
      toast.classList.add('show');
    }, 100);
    
    // Hilangkan setelah 3 detik
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Animasi Inisialisasi: memunculkan elemen satu demi satu
  const cards = document.querySelectorAll('.glass-card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${(index * 0.2) + 0.1}s`;
  });
});
