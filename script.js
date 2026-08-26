import {
  simpanKeStorage,
  muatDariStorage,
  simpanCatatanKeStorage,
  muatCatatanDariStorage
} from "./storage.js";
import {
  tambahTugas,
  hapusTugas,
  toggleSelesai,
  editTugas
} from "./tugas.js";
import {
  tambahCatatan,
  hapusCatatan
} from "./catatan.js";
import {
  ambilKutipan,
  ambilCuaca
} from "./api.js";

console.log("DailyBoard siap dijalankan!");

const app = document.getElementById("app");

const layout = document.createElement("div");
layout.id = "layout";

const judul = document.createElement("h2");
judul.textContent = "Selamat datang di Daily Board!";
judul.style.color = "#24407bff";

const toggleTema = document.createElement("button");
toggleTema.id = "toggle-tema";
toggleTema.textContent = "Dark Mode";

const tugas = document.createElement("section");
tugas.id = "tambah";

const inputCari = document.createElement("input");
inputCari.id = "cari-tugas";
inputCari.placeholder = "Cari tugas...";

const judulTugas = document.createElement("h3");
judulTugas.textContent = "Tambah Tugas";

const input = document.createElement("input");
input.placeholder = "Tambah tugas";

const tombol = document.createElement("button");
tombol.textContent = "Tambah";

const tombolSemua = document.createElement("button");
tombolSemua.textContent = "Semua";

const tombolSelesai = document.createElement("button");
tombolSelesai.textContent = "Selesai";

const tombolBelum = document.createElement("button");
tombolBelum.textContent = "Belum Selesai";

const daftarTugasElement = document.createElement("ul");
daftarTugasElement.id = "daftar-tugas";

tugas.appendChild(inputCari);
tugas.appendChild(judulTugas);
tugas.appendChild(input);
tugas.appendChild(tombol);
tugas.appendChild(tombolSemua);
tugas.appendChild(tombolSelesai);
tugas.appendChild(tombolBelum);
tugas.appendChild(daftarTugasElement);

const cuaca = document.createElement("section");

const judulCuaca = document.createElement("h3");
judulCuaca.textContent = "Cuaca Terkini";

const inputKota = document.createElement("input");
inputKota.placeholder = "Masukkan nama kota";

const tombolCuaca = document.createElement("button");
tombolCuaca.textContent = "Cek Cuaca";

const infoCuaca = document.createElement("div");
infoCuaca.id = "info-cuaca";
infoCuaca.textContent = "Masukkan nama kota untuk melihat cuaca.";

const status = document.createElement("p");
status.id = "status";
status.textContent = "Menunggu";

cuaca.appendChild(judulCuaca);
cuaca.appendChild(inputKota);
cuaca.appendChild(tombolCuaca);
cuaca.appendChild(infoCuaca);
cuaca.appendChild(status);

const catatan = document.createElement("section");

const inputCatatan = document.createElement("textarea");
inputCatatan.placeholder = "Tulis catatan";

const tombolCatatan = document.createElement("button");
tombolCatatan.textContent = "Tambah Catatan";

const daftarCatatanElement = document.createElement("div");
daftarCatatanElement.id = "daftar-catatan";

catatan.appendChild(inputCatatan);
catatan.appendChild(tombolCatatan);
catatan.appendChild(daftarCatatanElement);

const kutipan = document.createElement("section");
kutipan.id = "kutipan";

const judulKutipan = document.createElement("h3");
judulKutipan.textContent = "Kutipan Hari Ini";

const isiKutipan = document.createElement("p");
isiKutipan.id = "kutipan-harian";
isiKutipan.textContent = "Memuat kutipan...";

const tombolRefreshKutipan = document.createElement("button");
tombolRefreshKutipan.id = "refresh-kutipan";
tombolRefreshKutipan.textContent = "Refresh Kutipan";

kutipan.appendChild(judulKutipan);
kutipan.appendChild(isiKutipan);
kutipan.appendChild(tombolRefreshKutipan);

app.appendChild(toggleTema);
app.appendChild(judul);
app.appendChild(layout);

layout.appendChild(tugas);
layout.appendChild(cuaca);
layout.appendChild(catatan);
layout.appendChild(kutipan);

let daftarTugas = [
  { id: 1, nama: "Belajar JavaScript", selesai: false },
  { id: 2, nama: "Olahraga pagi", selesai: false }
];

let nextId = 3;
if (daftarTugas.length > 0) {
  nextId = Math.max(...daftarTugas.map((t) => t.id)) + 1;
}

let daftarCatatan = muatCatatanDariStorage() || [];

function validasiInput(nilai) {
  if (nilai.trim() === "") {
    alert("Input tidak boleh kosong!");
    return false;
  }
  if (nilai.length > 100) {
    alert("Input maksimal 100 karakter!");
    return false;
  }
  return true;
}

input.addEventListener("input", (e) => {
  console.log("Nilai input:", e.target.value);
});

tombol.addEventListener("click", () => {
  console.log("Nama Tugas", input.value);
  if (validasiInput(input.value)) {
    daftarTugas = tambahTugas(daftarTugas, input.value, nextId);
    nextId++;
    input.value = "";
    renderTugas();
  }
});

tombolSemua.addEventListener("click", () => renderTugas("semua"));
tombolSelesai.addEventListener("click", () => renderTugas("selesai"));
tombolBelum.addEventListener("click", () => renderTugas("belum"));

function renderTugas(filter = "semua", dataTugas = daftarTugas) {
  const list = document.getElementById("daftar-tugas");
  if (!list) return;
  list.innerHTML = "";

  const tugasTersaring = dataTugas.filter((t) => {
    if (filter === "selesai") return t.selesai;
    if (filter === "belum") return !t.selesai;
    return true;
  });

  tugasTersaring.forEach((tugas) => {
    const li = document.createElement("li");
    li.className = "tugas-item";
    li.dataset.id = tugas.id;
    li.textContent = tugas.nama;
    li.draggable = true;

    li.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", tugas.id);
    });

    li.style.textDecoration = tugas.selesai ? "line-through" : "none";

    li.addEventListener("click", () => {
      daftarTugas = toggleSelesai(daftarTugas, tugas.id);
      renderTugas();
    });

    li.addEventListener("dblclick", () => {
      const namaBaru = prompt("Ubah nama tugas:", tugas.nama);
      if (validasiInput(namaBaru)) {
        daftarTugas = editTugas(daftarTugas, tugas.id, namaBaru);
        renderTugas();
      }
    });

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";

    tombolHapus.addEventListener("click", () => {
      daftarTugas = hapusTugas(daftarTugas, tugas.id);
      renderTugas();
    });

    li.appendChild(tombolHapus);
    list.appendChild(li);
  });
}

function renderCatatan() {
  const container = document.getElementById("daftar-catatan");
  container.innerHTML = "";

  daftarCatatan.forEach((catatan) => {
    const div = document.createElement("div");
    div.className = "catatan-item";

    const isi = document.createElement("p");
    isi.textContent = catatan.isi;
    isi.style.margin = "0 0 8px 0";

    const tanggal = document.createElement("small");
    tanggal.textContent = catatan.tanggal;
    tanggal.style.color = "#666";

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";

    tombolHapus.addEventListener("click", (e) => {
      e.stopPropagation();
      daftarCatatan = hapusCatatan(daftarCatatan, catatan.id);
      renderCatatan();
    });

    div.appendChild(isi);
    div.appendChild(tanggal);
    div.appendChild(tombolHapus);

    div.addEventListener("dblclick", () => {
      const isiBaru = prompt("Ubah catatan:", catatan.isi);
      if (validasiInput(isiBaru)) {
        catatan.isi = isiBaru;
        simpanCatatanKeStorage(daftarCatatan);
        renderCatatan();
      }
    });

    container.appendChild(div);
  });
}

tombolCatatan.addEventListener("click", () => {
  if (validasiInput(inputCatatan.value)) {
    daftarCatatan = tambahCatatan(daftarCatatan, inputCatatan.value);
    inputCatatan.value = "";
    renderCatatan();
  }
});

tombolCuaca.addEventListener("click", async () => {
  if (validasiInput(inputKota.value)) {
    const data = await ambilCuaca(inputKota.value);
    if (data) {
      infoCuaca.innerHTML = `<p><strong>${data.name}</strong></p><p>Suhu: ${data.main.temp}°C</p>`;
    } else {
      infoCuaca.textContent = "Gagal memuat cuaca.";
    }
  }
});

async function muatSemuaWidget() {
  status.textContent = "Memuat data dahulu";
  const kutipanData = await ambilKutipan();
  const cuacaData = await ambilCuaca("Jakarta");
  console.log(kutipanData);
  console.log(cuacaData);
  status.textContent = "Data berhasil dimuat!";
}

tombolRefreshKutipan.addEventListener("click", async () => {
  isiKutipan.textContent = "Memuat kutipan...";
  const data = await ambilKutipan();
  if (data) {
    isiKutipan.textContent = `"${data.quote}" — ${data.author}`;
  } else {
    isiKutipan.textContent = "Gagal memuat kutipan.";
  }
});

function aktifkanDragDrop() {
  const list = document.getElementById("daftar-tugas");
  if (!list) return;

  list.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  list.addEventListener("drop", (e) => {
    e.preventDefault();
    const id = Number(e.dataTransfer.getData("text/plain"));
    const itemTujuan = e.target.closest(".tugas-item");
    if (!itemTujuan) return;

    const idTujuan = Number(itemTujuan.dataset.id);
    if (id === idTujuan) return;

    const indexAwal = daftarTugas.findIndex((t) => t.id === id);
    const indexTujuan = daftarTugas.findIndex((t) => t.id === idTujuan);
    if (indexAwal === -1 || indexTujuan === -1) return;

    const [tugasDipindahkan] = daftarTugas.splice(indexAwal, 1);
    let posisiTujuan = daftarTugas.findIndex((t) => t.id === idTujuan);

    if (indexAwal < indexTujuan) {
      posisiTujuan++;
    }

    daftarTugas.splice(posisiTujuan, 0, tugasDipindahkan);
    simpanKeStorage(daftarTugas);
    renderTugas();
  });
}

toggleTema.addEventListener("click", () => {
  const modeGelap = document.body.style.backgroundColor !== "rgb(34, 34, 34)";
  if (modeGelap) {
    document.body.style.backgroundColor = "#222";
    document.body.style.color = "black";
    toggleTema.textContent = "Light Mode";
    localStorage.setItem("tema", "gelap");
  } else {
    document.body.style.backgroundColor = "#f5f0e6";
    document.body.style.color = "black";
    toggleTema.textContent = "Dark Mode";
    localStorage.setItem("tema", "terang");
  }
});

function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const jalankanPencarian = debounce((kataKunci) => {
  const hasil = daftarTugas.filter((t) =>
    t.nama.toLowerCase().includes(kataKunci)
  );
  renderTugas("semua", hasil);
}, 300);

inputCari.addEventListener("input", (e) => {
  jalankanPencarian(e.target.value.toLowerCase());
});

window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("tema") === "gelap") {
    document.body.style.backgroundColor = "#222";
    document.body.style.color = "white";
    toggleTema.textContent = "Light Mode";
  }
  muatSemuaWidget();
  renderCatatan();
  aktifkanDragDrop();
});