# Personal Digital CV — Dina Amelia Maajid

Website **Personal Digital CV** modern, responsif, dan interaktif yang dibangun menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript (ES6+)** tanpa dependensi *framework* berat, *backend*, maupun API berbayar. Proyek ini dikembangkan menggunakan bantuan AI Coding Agent **Google Antigravity** untuk memenuhi tugas mata kuliah **Manajemen Jaringan Telekomunikasi**, sekaligus berfungsi sebagai portofolio digital profesional.

---

## Live Demo & Repository

- **Live Website (Vercel):** [https://personal-digital-cv-dinamelia.vercel.app/](https://personal-digital-cv-dinamelia.vercel.app/)
- **Source Code (GitHub):** [https://github.com/dinameliaa/personal-digital-cv](https://github.com/dinameliaa/personal-digital-cv)

---

## Fitur Utama Website

1. **8 Bagian Informasi Terstruktur**
   - **Profile (Hero Section):** Perkenalan singkat dengan bingkai foto bergaya *Polaroid* interaktif dan tautan kontak cepat.
   - **About Me:** Ringkasan latar belakang akademik, minat karier, serta biodata singkat.
   - **Education:** Riwayat pendidikan formal beserta fokus keilmuan.
   - **Skills:** Pemetaan kompetensi yang terbagi menjadi *Hard Skills* dan *Soft Skills*.
   - **Experience:** Pengalaman magang industri, organisasi kampus, dan kepanitiaan.
   - **Projects:** 8 proyek yang dilengkapi **tab filter kategori** dan **modal detail proyek**.
   - **Certificates:** Daftar sertifikasi resmi (*Cisco Networking Academy*) dengan fitur **pratinjau gambar sertifikat** dalam jendela modal.
   - **Contact:** Kartu informasi kontak serta formulir pesan langsung berbasis `mailto:`.

2. **Antarmuka & Pengalaman Pengguna (UI/UX)**
   - **Tema Editorial Modern & Tech-Creative:** Mengombinasikan palet warna *Flamingo Pink*, *Plum Pink*, dan *Electric Blue*.
   - **Navigasi Interaktif:** *Sticky glassmorphism navbar* dengan indikator *Scroll Spy* otomatis dan menu responsif untuk perangkat mobile.
   - **Animasi & Aksesibilitas:** Efek *Scroll Reveal* yang halus, dukungan navigasi keyboard (`skip-link`), serta pengaturan `@media print` untuk kebutuhan cetak CV.

3. **Optimasi Performa & SEO**
   - Dilengkapi metadata **Open Graph**, **Twitter Card**, *canonical URL*, `robots.txt`, `sitemap.xml`, serta *Structured Data (JSON-LD)* agar terindeks dengan baik oleh mesin pencari.

---

## Teknologi yang Digunakan

- **Struktur & Markup:** HTML5 Semantik
- **Styling & Layout:** CSS3 (Custom Properties, Flexbox, CSS Grid, Glassmorphism, Media Queries)
- **Interaktivitas:** Vanilla JavaScript (ES6+)
- **Tipografi:** Google Fonts (*Montserrat*, *Inter*, *Courier Prime*)
- **AI Coding Assistant:** Google Antigravity
- **Version Control & Hosting:** GitHub & Vercel

---

## Struktur Folder

```text
personal-digital-cv/
├── index.html                   # Halaman utama CV (8 bagian + modal proyek & sertifikat)
├── assets/
│   ├── css/
│   │   └── styles.css           # Stylesheet utama, variabel tema, animasi Polaroid, & aturan cetak
│   ├── js/
│   │   └── main.js              # Logika navigasi mobile, Scroll Spy, filter proyek, modal, & copy email
│   └── images/                  # Favicon, foto profil, dokumentasi 8 proyek, dan 3 sertifikat
├── vercel.json                  # Konfigurasi routing, header keamanan, dan caching di Vercel
├── robots.txt                   # Pengaturan perayapan mesin pencari (SEO)
├── sitemap.xml                  # Peta situs XML untuk indeksasi mesin pencari
└── .gitignore                   # Daftar pengecualian file untuk repository Git
```

---

## Author

**Dina Amelia Maajid**  
Mahasiswa D4 Teknik Telekomunikasi — Politeknik Negeri Semarang  
- **Email:** dinaameliamaajid@gmail.com  
- **LinkedIn:** [linkedin.com/in/dina-a-maajid](https://www.linkedin.com/in/dina-a-maajid/)
