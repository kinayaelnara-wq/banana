
// Data Menu Lengkap Bu Nana
const makanan = [
    { nama: "Lotek", harga: 13000, icon: "🥗", gambar: "gambar/lotek.jpg" },
    { nama: "Kupat Tahu", harga: 13000, icon: "🍲", gambar: "gambar/kupat-tahu.jpg" },
    { nama: "Nasi Ayam Geprek", harga: 13000, icon: "🍗", gambar: "gambar/nasi-ayam-geprek.jpg" },
    { nama: "Nasi Goreng", harga: 13000, icon: "🍛", gambar: "gambar/nasi-goreng.jpg" },
    { nama: "Nasi Telor", harga: 13000, icon: "🍳", gambar: "gambar/nasi-telor.jpg" },
    { nama: "IndTel Goreng", harga: 13000, icon: "🍜", gambar: "gambar/indtel-goreng.jpg" },
    { nama: "IndTel Rebus", harga: 13000, icon: "🍜", gambar: "gambar/indtel-rebus.jpg" },
    { nama: "Soto", harga: 10000, icon: "🍲", gambar: "gambar/soto.jpg" }
];

const minuman = [
    { nama: "Es Teh", harga: 3000, icon: "🧋", gambar: "gambar/es-teh.jpg" },
    { nama: "LemonTea", harga: 4000, icon: "🍋", gambar: "gambar/lemontea.jpg" },
    { nama: "Es Jeruk", harga: 4000, icon: "🍊", gambar: "gambar/es-jeruk.jpg" },
    { nama: "Nutrisari", harga: 4000, icon: "🧃", gambar: "gambar/nutrisari.jpg" },
    { nama: "Kopi Hitam", harga: 5000, icon: "☕", gambar: "gambar/kopi-hitam.jpg" },
    { nama: "Gooday", harga: 5000, icon: "🥤", gambar: "gambar/gooday.jpg" },
    { nama: "Cocolatos", harga: 5000, icon: "🧋", gambar: "gambar/cocolatos.jpg" },
    { nama: "Milo", harga: 5000, icon: "🥛", gambar: "gambar/milo.jpg" },
    { nama: "Bengbeng", harga: 5000, icon: "🍫", gambar: "gambar/bengbeng.jpg" },
    { nama: "Teh Tarik", harga: 5000, icon: "🧋", gambar: "gambar/teh-tarik.jpg" },
    { nama: "JosSua", harga: 7000, icon: "⚡", gambar: "gambar/jossua.jpg" },
    { nama: "Dancow", harga: 7000, icon: "🍼", gambar: "gambar/dancow.jpg", isDancow: true }
];

// Nomor meja
const urlParams = new URLSearchParams(window.location.search);
const nomorMeja = urlParams.get('meja') || 'Tanpa Meja';

// Data penjualan
function getSalesData() {
    const saved = localStorage.getItem('salesBuNana');
    let data = saved ? JSON.parse(saved) : {};

    [...makanan, ...minuman].forEach(item => {
        if (data[item.nama] === undefined) data[item.nama] = 0;
    });

    return data;
}

let salesData = getSalesData();

// Keranjang
let keranjang = JSON.parse(localStorage.getItem('keranjangBuNana')) || [];

function simpanKeranjang() {
    localStorage.setItem('keranjangBuNana', JSON.stringify(keranjang));
}

// Data pesanan yang sedang diproses
let pesananAktif = null;

// Inisialisasi halaman
document.addEventListener("DOMContentLoaded", function() {
    const elMeja = document.getElementById("infoMeja");

    if (elMeja) {
        elMeja.innerText = "Nomor Meja: " + nomorMeja;
    }

    tampilkanMenu(makanan, "menuMakanan");
    tampilkanMenu(minuman, "menuMinuman");
    perbaruiKeranjang();
});

// Menampilkan menu
function tampilkanMenu(daftar, idElemen) {
    const kontainer = document.getElementById(idElemen);
    if (!kontainer) return;

    kontainer.innerHTML = "";

    daftar.forEach(function(item) {
        const card = document.createElement("div");
        card.className = "menu-card";

        let extraHTML = "";

        if (item.isDancow) {
            extraHTML = `
                <select id="select-dancow"
                    style="margin:5px 0;padding:3px;font-size:12px;width:100%;">
                    <option value="Putih">Dancow Putih</option>
                    <option value="Coklat">Dancow Coklat</option>
                </select>`;
        }

        const terjual = salesData[item.nama] || 0;
        const badgeTerjual = `<div class="terjual-badge">🔥 Terjual: ${terjual}</div>`;

        let visual;

        if (item.gambar) {
            visual = '<img src="' + item.gambar +
                '" alt="' + item.nama +
                '" loading="lazy" onerror="this.outerHTML=\'<span class=&quot;emoji&quot;>' +
                item.icon + '</span>\'">';
        } else {
            visual = '<span class="emoji">' + item.icon + '</span>';
        }

        card.innerHTML =
            '<div class="card-img-box">' + visual + '</div>' +
            '<h4>' + item.nama + '</h4>' +
            '<p>Rp' + item.harga.toLocaleString('id-ID') + '</p>' +
            badgeTerjual + extraHTML +
            '<button onclick="tambahItem(\'' + item.nama + '\', ' +
            item.harga + ', ' + (item.isDancow ? 'true' : 'false') +
            ')">+ Tambah</button>';

        kontainer.appendChild(card);
    });
}

// Menambahkan item
function tambahItem(namaDasar, harga, isDancow) {
    let namaFinal = namaDasar;

    if (isDancow) {
        const selectRasa = document.getElementById("select-dancow");
        const rasa = selectRasa ? selectRasa.value : "Putih";
        namaFinal = "Dancow (" + rasa + ")";
    }

    let existing = keranjang.find(i => i.nama === namaFinal);

    if (existing) {
        existing.jumlah += 1;
    } else {
        keranjang.push({
            nama: namaFinal,
            harga: harga,
            jumlah: 1
        });
    }

    simpanKeranjang();
    perbaruiKeranjang();
}

// Mengubah jumlah
function ubahJumlah(index, delta) {
    keranjang[index].jumlah += delta;

    if (keranjang[index].jumlah <= 0) {
        keranjang.splice(index, 1);
    }

    simpanKeranjang();
    perbaruiKeranjang();
}

// Menghapus item
function hapusItem(index) {
    const namaItem = keranjang[index].nama;

    if (confirm(`Hapus "${namaItem}" dari pesanan?`)) {
        keranjang.splice(index, 1);
        simpanKeranjang();
        perbaruiKeranjang();
    }
}

// Memperbarui keranjang
function perbaruiKeranjang() {
    const daftarPesanan = document.getElementById("daftarPesanan");
    const totalEl = document.getElementById("total");
    const infoEdit = document.getElementById("infoEditPesanan");

    if (!daftarPesanan || !totalEl) return;

    if (keranjang.length === 0) {
        daftarPesanan.innerHTML = "Belum ada pesanan.";
        totalEl.innerText = "Rp0";

        if (infoEdit) infoEdit.style.display = "none";
        return;
    }

    if (infoEdit) infoEdit.style.display = "block";

    daftarPesanan.innerHTML = "";
    let total = 0;

    keranjang.forEach(function(item, index) {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        const div = document.createElement("div");
        div.className = "item-keranjang";

        div.innerHTML =
            '<div style="flex:1;padding-right:10px;">' +
            '<div style="font-weight:600;font-size:14px;">' +
            item.nama + ' <span style="color:#2e7d32;">(x' +
            item.jumlah + ')</span></div>' +
            '<small style="color:#607d8b;">Rp' +
            subtotal.toLocaleString('id-ID') + '</small>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:6px;">' +
            '<button onclick="ubahJumlah(' + index + ',-1)" class="btn-qty">-</button>' +
            '<button onclick="ubahJumlah(' + index + ',1)" class="btn-qty">+</button>' +
            '<button onclick="hapusItem(' + index + ')" class="btn-hapus">🗑️</button>' +
            '</div>';

        daftarPesanan.appendChild(div);
    });

    totalEl.innerText = 'Rp' + total.toLocaleString('id-ID');
}

// Mengosongkan keranjang
function kosongkanKeranjang() {
    if (keranjang.length === 0) return;

    if (confirm("Yakin ingin mengosongkan semua pesanan?")) {
        keranjang = [];
        localStorage.removeItem('keranjangBuNana');
        perbaruiKeranjang();
    }
}

// Menghitung total pesanan
function hitungTotal(items) {
    return items.reduce((total, item) => {
        return total + item.harga * item.jumlah;
    }, 0);
}

// Memproses pesanan
function prosesPesanan() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong! Silakan pilih menu terlebih dahulu.");
        return;
    }

    const pilihan = document.querySelector(
        'input[name="metodePembayaran"]:checked'
    );

    const metode = pilihan ? pilihan.value : "QRIS";
    const catatan = document.getElementById("catatanPesanan")?.value || "";

    pesananAktif = {
        items: keranjang.map(item => ({ ...item })),
        metode: metode,
        catatan: catatan,
        total: hitungTotal(keranjang),
        status: metode === "QRIS" ? "Menunggu Konfirmasi" : "Bayar di Kasir"
    };

    if (metode === "QRIS") {
        tampilkanKonfirmasiQRIS();
    } else {
        catatPenjualan();

        generateNota(
            "Tunai",
            catatan,
            "Bayar di Kasir",
            pesananAktif.items,
            pesananAktif.total
        );

        document.getElementById("modalNota").style.display = "flex";
    }
}

// Menampilkan rincian pembayaran QRIS
function tampilkanKonfirmasiQRIS() {
    const rincian = document.getElementById("rincianPembayaran");
    const halamanPembayaran = document.getElementById("halamanPembayaran");
    const halamanBerhasil = document.getElementById("halamanBerhasil");

    if (!rincian || !halamanPembayaran || !halamanBerhasil) {
        alert("Elemen pembayaran QRIS tidak ditemukan.");
        return;
    }

    let daftar = "";

    pesananAktif.items.forEach(item => {
        const subtotal = item.harga * item.jumlah;

        daftar += `
            <div class="baris-pembayaran">
                <span>${item.nama} x${item.jumlah}</span>
                <strong>Rp${subtotal.toLocaleString("id-ID")}</strong>
            </div>
        `;
    });

    rincian.innerHTML = `
        <h3>Rincian Pesanan</h3>
        ${daftar}
        <hr>
        <div class="total-pembayaran">
            <span>Total Pembayaran</span>
            <strong>Rp${pesananAktif.total.toLocaleString("id-ID")}</strong>
        </div>
    `;

    halamanPembayaran.style.display = "block";
    halamanBerhasil.style.display = "none";

    document.getElementById("modalPembayaran").style.display = "flex";
}

// Menutup modal pembayaran
function tutupPembayaran() {
    document.getElementById("modalPembayaran").style.display = "none";
}

// Konfirmasi pembayaran QRIS simulasi
function konfirmasiPembayaran() {
    if (!pesananAktif || pesananAktif.status === "Berhasil") {
        return;
    }

    pesananAktif.status = "Berhasil";
    pesananAktif.waktuPembayaran = new Date().toLocaleString("id-ID");

    catatPenjualan();

    document.getElementById("halamanPembayaran").style.display = "none";
    document.getElementById("halamanBerhasil").style.display = "block";

    document.getElementById("pesanPembayaran").innerText =
        "Pembayaran sebesar Rp" +
        pesananAktif.total.toLocaleString("id-ID") +
        " berhasil dikonfirmasi.";
}

// Mencatat penjualan satu kali
function catatPenjualan() {
    if (!pesananAktif || pesananAktif.sudahDicatat) return;

    pesananAktif.items.forEach(item => {
        const namaDasar = item.nama.startsWith("Dancow (")
            ? "Dancow"
            : item.nama;

        if (!salesData[namaDasar]) {
            salesData[namaDasar] = 0;
        }

        salesData[namaDasar] += item.jumlah;
    });

    localStorage.setItem("salesBuNana", JSON.stringify(salesData));
    pesananAktif.sudahDicatat = true;

    tampilkanMenu(makanan, "menuMakanan");
    tampilkanMenu(minuman, "menuMinuman");
}

// Membuat nota setelah pembayaran berhasil
function buatNotaSetelahBayar() {
    if (!pesananAktif || pesananAktif.status !== "Berhasil") return;

    tutupPembayaran();

    generateNota(
        "QRIS",
        pesananAktif.catatan,
        "Pembayaran Berhasil",
        pesananAktif.items,
        pesananAktif.total
    );

    document.getElementById("modalNota").style.display = "flex";
}

// Membuat nota digital
function generateNota(metode, catatan, status, items = null, totalPesanan = null) {
    const daftarItem = items || keranjang;
    const total = totalPesanan !== null
        ? totalPesanan
        : hitungTotal(daftarItem);

    const now = new Date();
    const tanggal = now.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const waktu = now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit'
    });

    const noNota = "NOTA-" + now.getTime().toString().slice(-6);

    let itemRows = "";

    daftarItem.forEach((item, i) => {
        const subtotal = item.harga * item.jumlah;

        itemRows += `
            <tr>
                <td style="padding:4px 0;">
                    ${i + 1}. ${item.nama}<br>
                    <small style="color:#666;">
                        x${item.jumlah} @ Rp${item.harga.toLocaleString('id-ID')}
                    </small>
                </td>
                <td style="text-align:right;padding:4px 0;">
                    Rp${subtotal.toLocaleString('id-ID')}
                </td>
            </tr>
        `;
    });

    const notaHTML = `
        <div class="nota-header">
            <h3 style="margin:0;">Lotek & Kupat Tahu Bu Nana</h3>
            <p style="margin:5px 0;font-size:12px;">
                Jl. Contoh Alamat No. 123<br>
                Telp: 0812-3013-9560
            </p>
            <hr>
            <p style="text-align:left;font-size:13px;margin:5px 0;">
                No: <b>${noNota}</b><br>
                Tanggal: ${tanggal} ${waktu}<br>
                Meja: ${nomorMeja}
            </p>
            <hr>
        </div>

        <table style="width:100%;font-size:13px;border-collapse:collapse;">
            ${itemRows}
        </table>

        <hr>

        <div style="display:flex;justify-content:space-between;font-weight:bold;font-size:16px;margin-top:5px;">
            <span>TOTAL</span>
            <span>Rp${total.toLocaleString('id-ID')}</span>
        </div>

        <div class="konfirmasi-nota">
            <p>Metode Pembayaran: <strong>${metode}</strong></p>
            <p>Status Pembayaran: <strong>${status}</strong></p>
        </div>

        ${catatan ? `<p style="font-size:13px;margin-top:10px;">Catatan: ${catatan}</p>` : ''}

        <div class="nota-footer">
            <p>Terima kasih atas kunjungan Anda!</p>
            <p style="font-size:11px;">Barang yang sudah dibeli tidak dapat ditukar/dikembalikan.</p>
        </div>
    `;

    document.getElementById("notaDigital").innerHTML = notaHTML;

    window.currentNotaData = {
        total,
        metode,
        status,
        catatan,
        noNota,
        tanggal,
        waktu,
        items: daftarItem.map(item => ({ ...item }))
    };
}

// Menutup modal nota
function tutupModal() {
    document.getElementById("modalNota").style.display = "none";
}

// Cetak nota
function cetakNota() {
    const printContent = document.getElementById("notaDigital").innerHTML;
    const printWindow = window.open('', '', 'height=600,width=400');

    if (!printWindow) {
        alert("Izinkan pop-up browser untuk mencetak nota.");
        return;
    }

    printWindow.document.write('<html><head><title>Nota Digital</title>');
    printWindow.document.write(`
        <style>
            body {
                font-family: monospace;
                padding: 15px;
                max-width: 300px;
                margin: 0 auto;
                color: #000;
            }
            hr { border: 1px dashed #000; margin: 8px 0; }
            table { border-collapse: collapse; }
            .nota-header { text-align: center; }
            .nota-footer {
                text-align: center;
                margin-top: 15px;
                font-size: 11px;
            }
        </style>
    `);

    printWindow.document.write('</head><body>');
    printWindow.document.write(printContent);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 500);
}

// Kirim nota melalui WhatsApp
function kirimWANota() {
    if (!window.currentNotaData) {
        alert("Nota belum tersedia.");
        return;
    }

    const data = window.currentNotaData;

    let pesan = `*🧾 NOTA PESANAN - ${data.noNota}*\n`;
    pesan += `*Lotek & Kupat Tahu Bu Nana*\n`;
    pesan += `Nomor Meja: ${nomorMeja}\n\n`;

    data.items.forEach((item, i) => {
        pesan += `${i + 1}. ${item.nama} x${item.jumlah} = Rp${(item.harga * item.jumlah).toLocaleString('id-ID')}\n`;
    });

    pesan += `\n*💰 TOTAL: Rp${data.total.toLocaleString('id-ID')}*`;
    pesan += `\nMetode Pembayaran: ${data.metode}`;
    pesan += `\nStatus Pembayaran: ${data.status}`;

    if (data.catatan) {
        pesan += `\nCatatan: ${data.catatan}`;
    }

    pesan += `\n\nTerima kasih telah memesan di Bu Nana!`;

    const nomorAdmin = "6281230139560";
    const urlWA = "https://api.whatsapp.com/send?phone=" +
        nomorAdmin + "&text=" + encodeURIComponent(pesan);

    window.open(urlWA, '_blank');

    tutupModal();

    alert("Nota siap dikirim melalui WhatsApp. Tekan tombol Kirim di WhatsApp untuk menyelesaikan pengiriman.");
}
// ===== FITUR PENCARIAN MENU =====
document.addEventListener("DOMContentLoaded", function () {
    const kolomCari = document.getElementById("cariMenu");
    const daftarMenu = document.getElementById("menuMakanan");

    if (!kolomCari || !daftarMenu) return;

    kolomCari.addEventListener("input", function () {
        const kataKunci = kolomCari.value.toLowerCase();
        const semuaMenu = daftarMenu.children;

        Array.from(semuaMenu).forEach(function (menu) {
            const namaMenu = menu.innerText.toLowerCase();

            menu.style.display = namaMenu.includes(kataKunci)
                ? ""
                : "none";
        });
    });
});
// ===== FITUR PENCARIAN MENU MINUMAN =====
document.addEventListener("DOMContentLoaded", function () {
    const kolomCari = document.getElementById("cariMinuman");
    const daftarMenu = document.getElementById("menuMinuman");

    if (!kolomCari || !daftarMenu) return;

    kolomCari.addEventListener("input", function () {
        const kataKunci = kolomCari.value.toLowerCase();
        const semuaMenu = daftarMenu.children;

        Array.from(semuaMenu).forEach(function (menu) {
            const namaMenu = menu.innerText.toLowerCase();

            menu.style.display = namaMenu.includes(kataKunci)
                ? ""
                : "none";
        });
    });
});
// ===== SLIDE OTOMATIS BANNER BU NANA =====
document.addEventListener("DOMContentLoaded", function () {
    const semuaSlide = document.querySelectorAll(".banner-slide");

    if (semuaSlide.length === 0) return;

    let slideAktif = 0;

    setInterval(function () {
        semuaSlide[slideAktif].classList.remove("active");

        slideAktif = (slideAktif + 1) % semuaSlide.length;

        semuaSlide[slideAktif].classList.add("active");
    }, 4000);
});
