export async function ambilKutipan() {
  try {
    const res = await fetch("https://dummyjson.com/quotes/random");
if (!res.ok) {throw new Error("Gagal mengambil kutipan");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("Gagal ambil kutipan:",error);
    return null;
  }
}

export async function ambilCuaca(kota) {
    const apiKey ="c8f836a02e519bfb3d9f8fb62fdd7fc2";
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(kota)}&appid=${apiKey}&units=metric&lang=id`;
try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Kota tidak ditemukan.");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log("Gagal mengambil cuaca:",error);
    return null;
  }
}