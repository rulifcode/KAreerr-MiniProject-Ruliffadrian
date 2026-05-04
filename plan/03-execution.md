# 03 - Execution

## Langkah Eksekusi

1. Membaca instruksi tugas dan menentukan struktur repository.
2. Membuat folder `plan` dan `assets`.
3. Menulis `README.md` sebagai overview project.
4. Menentukan konsep visual baru berdasarkan referensi gambar: editorial, monochrome, typography besar, dan portrait dominan.
5. Menulis `index.html` dengan struktur semantik:
   - `header` untuk navigasi.
   - `main` untuk konten utama.
   - beberapa `section` untuk hero, about, projects, process, dan contact.
   - `footer` untuk informasi penutup.
6. Menulis `style.css` dengan pendekatan mobile-first.
7. Menambahkan media query untuk layout tablet dan desktop.
8. Menyiapkan gambar di folder `assets` agar mudah diganti.
9. Menyiapkan dokumentasi proses:
   - `01-brainstorm.md`
   - `02-details.md`
   - `03-execution.md`
   - `04-results.md`
8. Menyimpan screenshot tampilan desktop dan mobile di folder `assets`.

## Penjelasan Kode

### HTML

HTML memakai tag semantik supaya struktur halaman jelas. Contohnya:

- `nav` untuk navigasi.
- `section` untuk membagi konten berdasarkan topik.
- `article` untuk kartu project.
- `ol` untuk timeline proses yang berurutan.

### CSS

CSS dibuat mobile-first. Style dasar berlaku untuk layar kecil, lalu media query `min-width: 720px` digunakan untuk layout yang lebih lebar.

Beberapa teknik CSS yang dipakai:

- CSS variables untuk warna monochrome.
- Flexbox untuk navigasi dan tombol.
- CSS Grid untuk hero, featured project, about, dan process.
- `clamp()` untuk ukuran heading yang responsive.

## Kendala

Konten personal masih bisa disesuaikan lagi seperti email, link sosial, dan gambar. Setelah project selesai, bagian ini perlu diganti dengan data pribadi dan aset visual final.

## Cara Push ke GitHub

```bash
git add .
git commit -m "Initial portfolio website"
git push origin main
```

Setelah itu aktifkan GitHub Pages dari Settings -> Pages -> Source: main / root.
