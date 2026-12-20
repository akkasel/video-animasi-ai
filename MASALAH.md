# Kalau ada masalah

Cara paling gampang: salin pesan error-nya ke Claude dan tulis "tolong perbaiki". Daftar di bawah untuk masalah yang sering muncul.

| Masalah | Penyebab | Solusi |
|---|---|---|
| `node` atau `npm` tidak dikenal | Node.js belum terpasang, atau laptop belum direstart | Pasang Node.js LTS dari nodejs.org, lalu restart laptop |
| `npm install` gagal atau lama sekali | Internet putus atau diblokir jaringan kantor | Coba jaringan lain, lalu ulangi "Siapkan proyek ini" |
| Render sangat lama, laptop panas | Laptop tanpa kartu grafis | Pakai draf dulu. Tutup aplikasi lain. Render final saat laptop tidak dipakai |
| Layar hitam atau error WebGL saat render | Pengaturan grafis browser render | Minta Claude render ulang dengan `PERANG_GL=angle`, atau `PERANG_GL=swangle` kalau masih gagal (lebih lambat). Di chat biasa, `swangle` sudah dipakai otomatis |
| Render berhenti di tengah jalan | Chat terputus, kuota habis, atau laptop tidur | Tulis `lanjutkan render`. Potongan yang sudah jadi dilewati, hanya sisanya yang dikerjakan |
| Claude bilang tidak bisa membuka GitHub | Jaringan chat tidak menjangkau GitHub | Klik Code, Download ZIP di halaman GitHub, lampirkan ZIP ke chat |
| Kuota akun gratis habis sebelum video jadi | Satu video butuh banyak langkah | Lanjutkan di sesi berikutnya di chat yang sama, atau pakai akun berbayar |
| "Gambar layar 0.jpg tidak ada" | Gambar monitor penutup belum dibuat | Minta Claude menjalankan `npm run layar` untuk cerita itu |
| Narasi lebih dari 30 detik | Naskah terlalu panjang | Pangkas naskah ke sekitar 70 kata, buat narasi ulang |
| Potongan adegan tidak pas dengan suara | Jeda antarkalimat di narasi kurang jelas | Buat narasi ulang dengan jeda sebentar di setiap titik, lalu ukur ulang waktunya |
| Kuota Claude habis di tengah jalan | Batas pemakaian langganan | Tunggu kuota terisi lagi, lalu lanjut di chat yang sama |
| Folder di OneDrive atau iCloud jadi lambat | Sinkronisasi ribuan file kecil | Pindahkan folder proyek ke luar folder sinkron |
