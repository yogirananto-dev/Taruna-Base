# Security Specification — Buku Induk SMK Maritim Nusantara Kupang

## 1. Data Invariants
1. **Default-Deny Catch-All**: Semua jalur dokumen yang tidak didefinisikan secara eksplisit ditolak (`allow read, write: if false`).
2. **Verified Editor Gate**: Hanya akun terautentikasi dengan `email_verified == true` yang merupakan administrator terverifikasi (`yogirananto@gmail.com` atau terdaftar di `/admins/{uid}`) atau editor aktif di `/editors/{editorKey}` yang diizinkan membaca PII (`/taruna/{tarunaId}`) maupun membuat, mengubah, atau menghapus data.
3. **Self-Role Escalation Prevention**: Pengguna biasa maupun editor non-admin dilarang menulis ke `/admins/{uid}` atau `/editors/{editorKey}`. Hanya admin terverifikasi yang dapat mengelola daftar editor.
4. **PII Isolation**: Data sensitif (NIK, No KK, akta lahir, nomor HP, email, alamat jalan) tersimpan hanya di `/taruna/{tarunaId}` dan tidak pernah diekspos ke `/taruna_public/{tarunaId}`.
5. **Strict Keys & Boundary Limits**: Setiap dokumen wajib lolos validasi `keys().hasAll(...)`, `keys().hasOnly(...)`, tipe data, panjang string maksimal, serta `isValidId()` (`^[a-zA-Z0-9_\-]+$`).
6. **Temporal Integrity & Immutability**: `createdAt` harus bernilai `request.time` saat pembuatan dan tidak dapat diubah saat pembaruan; `updatedAt` harus bernilai `request.time`.

## 2. "Dirty Dozen" Payloads (Adversarial Test Vectors)
1. **Unauthenticated Write to Taruna**: `{ "id": "t1", ... }` tanpa `request.auth` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoof (`email_verified: false`)**: `auth.token.email = "yogirananto@gmail.com"`, `email_verified = false` -> `PERMISSION_DENIED`.
3. **Non-Editor Authenticated Write**: User login dengan email tidak terdaftar di `/editors` mencoba `create` di `/taruna/t1` -> `PERMISSION_DENIED`.
4. **Deactivated Editor Write**: Editor dengan `/editors/{key}.active == false` mencoba `update` di `/taruna/t1` -> `PERMISSION_DENIED`.
5. **Privilege Escalation to `/admins`**: Editor non-admin mencoba menulis `/admins/{uid}` -> `PERMISSION_DENIED`.
6. **Self-Invite to `/editors`**: User biasa mencoba membuat dokumen `/editors/{ownKey}` dengan `active: true` -> `PERMISSION_DENIED`.
7. **PII Read Attempt by Public/Non-Editor**: User non-editor mencoba `get` atau `list` pada `/taruna` -> `PERMISSION_DENIED`.
8. **Shadow/Ghost Field Injection**: Editor mencoba menyisipkan field liar `isSuperAdmin: true` pada `/taruna/t1` -> `PERMISSION_DENIED` (`hasOnly` menolak).
9. **ID Poisoning Attack**: Mencoba membuat dokumen `/taruna/../../../evil` atau string > 128 karakter -> `PERMISSION_DENIED` (`isValidId` menolak).
10. **Client Timestamp Tampering**: Mengirim `createdAt` mundur/maju bukan `request.time` -> `PERMISSION_DENIED`.
11. **Immutable Field Mutation**: Mengubah `createdAt` atau `id` saat `update` -> `PERMISSION_DENIED`.
12. **Resource Exhaustion / Oversized Payload**: Mengirim `namaLengkap` sepanjang 5.000 karakter -> `PERMISSION_DENIED` (batas `size() <= 150` menolak).
