import {
  simpanCatatanKeStorage
} from "./storage.js";
export function tambahCatatan(daftarCatatan, isi) {
    daftarCatatan.push({
    id: Date.now(),isi: isi,tanggal: new Date().toLocaleDateString("id-ID")
  });

simpanCatatanKeStorage(daftarCatatan);
return daftarCatatan;
}

export function hapusCatatan(daftarCatatan, id) {
    daftarCatatan = daftarCatatan.filter(
    (catatan) => catatan.id !== id);
    simpanCatatanKeStorage(daftarCatatan);
    return daftarCatatan;
}