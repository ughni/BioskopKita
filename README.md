
# 🎬 Bioskop - Kita

![alt text](image-1.png)

Sebuah antarmuka web yang modern dan responsif untuk menjelajahi dan mencari informasi film, dibangun dengan vanilla JavaScript dan terhubung dengan OMDb API.

*(Ganti gambar di atas dengan screenshot atau GIF demo proyek Anda)*

## ✨ Tentang Proyek

**Bioskop** adalah sebuah proyek *front-end* yang dibuat untuk memberikan pengalaman layaknya situs bioskop modern. Pengguna dapat melihat film-film yang sedang populer, melakukan pencarian film secara *real-time*, dan melihat detail lengkap dari setiap film dalam sebuah *popup* (modal) yang interaktif. Proyek ini sepenuhnya dibangun dengan HTML, CSS, dan JavaScript murni (vanilla), tanpa menggunakan *framework* atau *library* eksternal.

Tujuan utama proyek ini adalah untuk mempraktikkan dan mendemonstrasikan kemampuan dalam:

  * Manipulasi DOM secara dinamis.
  * Bekerja dengan API eksternal menggunakan `fetch` dan `async/await`.
  * Menciptakan desain yang responsif (*mobile-first*).
  * Menerapkan pengalaman pengguna (UX) yang baik, seperti *loading states* dan notifikasi *error*.

-----

## 🚀 Fitur Utama

  * **Pencarian Film Dinamis**: Cari film apa pun dari database OMDb yang luas.
  * **Tampilan Awal**: Halaman utama langsung menampilkan daftar film populer saat pertama kali dibuka.
  * **Detail Film Interaktif**: Klik tombol "Details" untuk membuka modal yang menampilkan sinopsis, rating IMDb, aktor, sutradara, dan lainnya.
  * **Indikator Loading**: Animasi *loading spinner* memberikan umpan balik visual saat data sedang diambil dari server.
  * **Penanganan Error**: Pesan error yang informatif ditampilkan jika film tidak ditemukan atau terjadi masalah jaringan.
  * **Desain Responsif**: Tampilan yang optimal di berbagai perangkat, mulai dari desktop hingga ponsel.
  * **Navigasi Halus**: Efek *smooth scrolling* untuk navigasi antar-bagian halaman.

-----

## 🛠️ Dibangun Dengan

Teknologi dan *tools* yang digunakan dalam proyek ini:

  * **HTML5**: Untuk struktur konten yang semantik.
  * **CSS3**: Untuk *styling*, layout (Flexbox & Grid), animasi, dan desain responsif.
  * **JavaScript (ES6+)**: Untuk logika, interaktivitas, dan manipulasi DOM.
  * **OMDb API**: Sebagai sumber data informasi film.
  * **Google Fonts**: Untuk tipografi yang modern (`Viga` & `Roboto`).
  * **Netlify/Vercel**: (Opsional) Untuk *deployment* dan *hosting*.

-----

## ⚙️ Cara Menjalankan

Untuk menjalankan proyek ini di komputer lokal Anda, ikuti langkah-langkah berikut:

1.  **Clone Repositori**

    ```sh
    git clone https://github.com/NAMA_USER_ANDA/NAMA_REPO_ANDA.git
    ```

2.  **Dapatkan API Key**

      * Kunjungi [**OMDb API**](https://www.omdbapi.com/apikey.aspx).
      * Daftarkan diri Anda untuk mendapatkan API Key gratis.

3.  **Masukkan API Key Anda**

      * Buka file `assets/js/javascript.js`.
      * Cari baris yang berisi URL fetch API dan ganti  dengan API Key yang baru Anda dapatkan.

    <!-- end list -->

    ```javascript
    // Contoh di dalam file javascript.js
    const response = await fetch(`https://www.omdbapi.com/?apikey=MASUKKAN_API_KEY_ANDA&s=${searchTerm}`);
    ```

4.  **Buka di Browser**

      * Langsung buka file `index.html` di browser favorit Anda.
      * Atau gunakan *extension* seperti **Live Server** di VS Code untuk pengalaman pengembangan yang lebih baik.

-----

## 👤 Kontak

**[Mughni]**

  * GitHub: [@ughni](https://github.com/)
  * LinkedIn: [@M. Mughni](https://www.linkedin.com/in/m-mughni-69b15830b/)

Dibuat dengan ❤️ untuk portofolio dan pembelajaran. Jangan ragu untuk memberikan bintang jika Anda menyukai proyek ini\!