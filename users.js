const daftar = document.querySelector("#daftar");

// Fungsi pembantu membuat inisial untuk avatar (contoh: "Leanne Graham" -> "LG")
function buatInisial(nama) {
    const kata = nama.trim().split(" ");
    if (kata.length >= 2) {
        return (kata[0][0] + kata[1][0]).toUpperCase();
    }
    return nama.substring(0, 2).toUpperCase();
}

async function muatUser() {
    try {
        // 1. Fetch API publik
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // 2. Periksa status respons dengan response.ok
        if (!response.ok) {
            throw new Error("Status HTTP: " + response.status);
        }

        // 3. Ubah respons menjadi data JavaScript (JSON)
        const data = await response.json();

        // Bersihkan kontainer
        daftar.innerHTML = "";

        // 4. Tampilkan minimal 6 data dalam bentuk kartu secara dinamis
        data.slice(0, 6).forEach((user) => {
            const kartu = document.createElement("div");
            kartu.className = "api-card";

            // Buat Avatar Inisial
            const avatar = document.createElement("div");
            avatar.className = "api-avatar";
            avatar.textContent = buatInisial(user.name);

            // Nama User
            const namaEl = document.createElement("h3");
            namaEl.className = "api-name";
            namaEl.textContent = user.name;

            // Label & Informasi Email
            const labelEmail = document.createElement("span");
            labelEmail.className = "api-label";
            labelEmail.textContent = "EMAIL";

            const emailEl = document.createElement("p");
            emailEl.className = "api-value";
            emailEl.textContent = user.email;

            // Label & Informasi Perusahaan
            const labelPerusahaan = document.createElement("span");
            labelPerusahaan.className = "api-label";
            labelPerusahaan.textContent = "PERUSAHAAN";

            const perusahaanEl = document.createElement("p");
            perusahaanEl.className = "api-value";
            perusahaanEl.textContent = user.company.name;

            // Susun elemen ke dalam kartu menggunakan appendChild
            kartu.appendChild(avatar);
            kartu.appendChild(namaEl);
            kartu.appendChild(labelEmail);
            kartu.appendChild(emailEl);
            kartu.appendChild(labelPerusahaan);
            kartu.appendChild(perusahaanEl);

            daftar.appendChild(kartu);
        });

    } catch (error) {
        // 5. Error Handling: Tampilkan pesan khusus pada halaman (bukan alert)
        console.error("Gagal mengambil data:", error);
        daftar.innerHTML = "";

        const pesanGagal = document.createElement("div");
        pesanGagal.className = "api-error";
        pesanGagal.textContent = "Maaf, data gagal dimuat";
        daftar.appendChild(pesanGagal);
    }
}

// Jalankan fungsi saat halaman dimuat
muatUser();