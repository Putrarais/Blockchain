# Logika Smart Contract Lanjutan #
---
A. Tujuan Praktikum
1. Mahasiswa mampu memahami dan menerapkan Event pada Solidity untuk mencatat riwayat transaksi secara efisien.
2. Mahasiswa mampu menggunakan Require untuk membangun sistem kontrol akses (Access Control) yang aman.
3. Mahasiswa mampu mengimplementasikan logika pemindahan hak milik (Transfer Ownership) atas suatu aset digital.
4. Mahasiswa mulai merancang dan menulis kode Smart Contract (Versi 1) sesuai dengan studi kasus proyek kelompok masing-masing.
---
### tahapan pratikum ###
1. Buka kembali browser dan akses https://remix.ethereum.org/
2. Buka file SupplyChainKopi.sol yang telah dikerjakan pada minggu sebelumnya, atau buat file baru bernama SupplyChainLanjutan.sol.
3. membuat event kepemilikan
![alt text](image.png)
4. menbuat pemicu/emit untuk event event tersebut pada setiap perubahan status
![alt text](image-1.png)
5. membuat funcion updatestatus dan trasferkopi
![alt text](image-2.png)
6. uiji coba konsep
-daftar baru
![alt text](image-3.png)
-trasfer kopi akun 1 ke 2
![alt text](image-4.png)
-transfer kopi akun 1 ke 2 gagal
![alt text](image-5.png)
-transfer kopi akun 2 ke 1 
![alt text](image-6.png)