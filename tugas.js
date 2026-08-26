import {
  simpanKeStorage
} from "./storage.js";
export function tambahTugas(daftarTugas, nama, idBaru) {
    daftarTugas.push({id: idBaru,nama: nama,selesai: false
  });
    simpanKeStorage(daftarTugas);
    return daftarTugas;
}

export function hapusTugas(daftarTugas, id) {
  daftarTugas = daftarTugas.filter((t) => t.id !== id);
  simpanKeStorage(daftarTugas);
  return daftarTugas;
}

export function toggleSelesai(daftarTugas, id) {
  daftarTugas = daftarTugas.map((t) => {
    if (t.id === id) {
      return {...t, selesai: !t.selesai
      };
    }return t;
});
simpanKeStorage(daftarTugas);
    return daftarTugas;
}

export function editTugas(daftarTugas, id, namaBaru) {
     daftarTugas = daftarTugas.map((t) => {
    if (t.id === id) {return {...t,nama: namaBaru
      };
    }
    return t;
  });

simpanKeStorage(daftarTugas);
  return daftarTugas;
}