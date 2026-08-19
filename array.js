const produk = [
  { nama: "Buku Tulis", harga: 10000, stok: 10 },
  { nama: "Pensil Warna", harga: 2000, stok: 20 },
  { nama: "Penggaris", harga: 3000, stok: 30 },
  { nama: "Kotak Pensil", harga: 5000, stok: 40 },
  { nama: "Binder", harga: 6000, stok: 50 },
];

for (let i = 0; i < produk.length; i++) {
  console.log(
    `${i + 1}. ${produk[i].nama} - Rp${produk[i].harga} - (stok: ${produk[i].stok})`,
  );
}

function cariProduk(namaProduk) {
  const hasil = produk.findIndex((item) => item.nama === namaProduk);

  if (hasil !== -1) {
    return produk[hasil];
  }
  return null;
}
console.log(cariProduk("Binder"));
console.log(cariProduk("gunting"));

const keranjang = [];

function tambahKeranjang(namaProduk, jumlah) {
  const nyariProduk = cariProduk(namaProduk);

  if (!nyariProduk) {
    console.log("Produk tidak di temukan");
    return;
  }

  if (jumlah > nyariProduk.stok) {
    console.log("Stok tidak cukup");
    return;
  }

  keranjang.push({
    nama: nyariProduk.nama,
    harga: nyariProduk.harga,
    jumlah: jumlah,
  });
}
tambahKeranjang("solasi", 1);
tambahKeranjang("Kotak Pensil", 5);
tambahKeranjang("Binder", 2);
tambahKeranjang("Pensil Warna", 3);
tambahKeranjang("Binder", 100);

console.log(keranjang);

// =========================================================
// BAGIAN AWAL: Demo batalkanItem
// =========================================================
let keranjangDemo = [
  { nama: "Buku Tulis", harga: 10000 },
  { nama: "Pensil Warna", harga: 2000 },
  { nama: "Penggaris", harga: 3000 },
];

function batalkanItem(namaProduk) {
  const index = keranjangDemo.findIndex((item) => item.nama === namaProduk);

  if (index !== -1) {
    keranjangDemo.splice(index, 1);
    console.log(namaProduk + " berhasil dihapus dari keranjang.");
  } else {
    console.log(namaProduk + " tidak ditemukan di keranjang.");
  }

  return keranjangDemo;
}

batalkanItem("Penggaris");
console.log(keranjangDemo);

function validasiKeranjang(keranjang) {
  if (keranjang.length === 0) {
    console.log("Validasi gagal: Keranjang kosong!");
    return false;
  }

  for (let i = 0; i < keranjang.length; i++) {
    const item = keranjang[i];
    const itemValid = item.nama && item.qty > 0 && item.harga > 0;
    if (!itemValid) {
      console.log("Validasi gagal: Item tidak valid -> " + item.nama);
      return false;
    }
  }

  return true;
}

const hitungSubtotal = (keranjang) => {
  let subtotal = 0;
  for (let i = 0; i < keranjang.length; i++) {
    subtotal += keranjang[i].qty * keranjang[i].harga;
  }
  return subtotal;
};

const hitungDiskon = (subtotal, isMember) => {
  if (!isMember) return 0;
  return subtotal >= 50000
    ? Math.round(subtotal * 0.1)
    : Math.round(subtotal * 0.05);
};

const hitungOngkosTitip = (keranjang) => {
  let totalQty = 0;
  for (let i = 0; i < keranjang.length; i++) {
    totalQty += keranjang[i].qty;
  }
  return totalQty > 5 ? 1000 : 0;
};

function cekMetodePembayaran(metodePembayaran) {
  switch (metodePembayaran) {
    case "Tunai":
      return true;
    case "Debit":
      return true;
    case "QRIS":
      return true;
    default:
      console.log(
        'Metode pembayaran "' + metodePembayaran + '" tidak dikenali!',
      );
      return false;
  }
}

function cetakStruk(
  keranjang,
  subtotal,
  diskon,
  ongkosTitip,
  totalBayar,
  metodePembayaran,
) {
  console.log("================================");
  console.log("        STRUK WARUNG PONDOK IT");
  console.log("================================");

  for (let i = 0; i < keranjang.length; i++) {
    const item = keranjang[i];
    const nomor = i + 1 + ". ";
    const baris =
      nomor + item.nama + "   x" + item.qty + "   Rp " + item.qty * item.harga;
    console.log(baris);
  }

  console.log("--------------------------------");
  console.log("Subtotal        : Rp " + subtotal);
  console.log("Diskon          : Rp " + diskon);
  console.log("Ongkos Titip    : Rp " + ongkosTitip);
  console.log("--------------------------------");
  console.log("TOTAL BAYAR     : Rp " + totalBayar);
  console.log("Metode Bayar    : " + metodePembayaran);
  console.log("================================\n");
}

function checkout(keranjang, isMember, metodePembayaran) {
  if (!validasiKeranjang(keranjang)) {
    console.log("Checkout dibatalkan.\n");
    return;
  }

  const subtotal = hitungSubtotal(keranjang);
  const diskon = hitungDiskon(subtotal, isMember);
  const ongkosTitip = hitungOngkosTitip(keranjang);

  if (!cekMetodePembayaran(metodePembayaran)) {
    console.log("Checkout dibatalkan.\n");
    return;
  }

  const totalBayar = subtotal - diskon + ongkosTitip;
  cetakStruk(
    keranjang,
    subtotal,
    diskon,
    ongkosTitip,
    totalBayar,
    metodePembayaran,
  );
}

console.log(">> SKENARIO 1: Member dengan belanja besar\n");
const keranjang1 = [
  { nama: "Buku Tulis", qty: 3, harga: 3000 },
  { nama: "Pulpen", qty: 2, harga: 2000 },
  { nama: "Penggaris", qty: 2, harga: 5000 },
  { nama: "Kotak Pensil", qty: 1, harga: 8000 },
];
checkout(keranjang1, true, "QRIS");

console.log(">> SKENARIO 2: Non-member dengan keranjang kosong\n");
const keranjang2 = [];
checkout(keranjang2, false, "Tunai");
