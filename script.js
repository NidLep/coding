// indikator bahwa script.js sudah siap digunakan
console.log("JavaScript Poliban Digicraft Studio Siap digunakan.");

// 1. fungsi konfirmasi pemesanan paket layanan
function pesanPaket(namaPaket, harga) {
    let konfirmasi = confirm(
        "Anda memilih paket: " + namaPaket + " (" + harga + ")\n" +
        "Apakah anda ingin melanjutkan ke halaman formulir kontak?"
    );
    if (konfirmasi) {
        // Redirect ke halaman kontak jika pengguna menyetujui
        window.location.href = "kontak.html"; 
    }
}
 
// 2. Fungsi simulasi hitung estimasi biaya
function hitungEstimasi () {
    let paketSelect = document.getElementById("pilihan-paket");
    let addonSelect = document.getElementById("layanan-tambahan");
    let hasilText = document.getElementById("hasil-estimasi");

    // validasi pemilihan paket dasar
    if (!paketSelect.value) {
        alert("Peringatan: Silakan pilih salah satu paket layanan terlebih dahulu!");
        return;
    }

    let hargaDasar = parseInt(paketSelect.value);
    let biayaTambahan = parseInt(addonSelect.value);
    let total = hargaDasar + biayaTambahan;

    // Tampilan hasil ke DOM dengan format rupiah
    hasilText.innerText = "Rp " + total.toLocaleString('id-ID');
    hasilText.style.color = "#0008080";
}

// Hitungan indeks untuk penomoran field dinamis
let jumlahLink = 1;

// Fungsi menaambah imputan link referensi baru
function tambahInputLink () {
    jumlahLink++;

    // 1. ambil elemen wadah penampung
    let container = document.getElementById("wadah-referensi");

    // 2. buat elemen baris wrapper baru (<div>)
    let divBaru = document.createElement("div");
    divBaru.className = "dynamic-input-row";
    divBaru.id = "referensi-row-" + jumlahLink;

    // 3. masukkan template HTML
    divBaru.innerHTML = `
        <input type="url" name="referensi_link[]" placeholder="https://contoh-website-acuan-${jumlahLink}.com" class="input-dynamic">
        <button type="button" class="btn-hapus" onclick="hapusInputLink('${divBaru.id}')">Hapus</button>
    `;

    // 4. sisipkan elemen baru ke dalam container DOM
    container.appendChild(divBaru);

    console.log("Input link referensi ke- " + jumlahLink + " berhasil ditambahkan.");
}

// Fungsi menghapus baris inputan tertentu
function hapusInputLink(rowId) {
    let barisTarget = document.getElementById(rowId);
    if (barisTarget) {
        barisTarget.remove();
        console.log("elemen " + rowId + " berhasil dihapus.");
    }
}