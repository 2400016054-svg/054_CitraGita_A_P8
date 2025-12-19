import { SekilasAcara } from "../data";

const Tentangpage = () => {
  return (
    <div className="tentang bg-stone-900 min-h-screen pt-32 pb-28">
      <div className="container mx-auto px-2">

        <h1 className="text-center text-white text-5xl/tight font-semibold mb-6">
          Sekilas Tentang Saya
        </h1>

        <p className="text-center text-white/75 md:text-base/loose text-sm/loose max-w-4xl mx-auto">
          Saya adalah mahasiswi Sistem Informasi yang memiliki ketertarikan pada
          pengembangan website dan teknologi digital. Selama perkuliahan, saya
          mempelajari bagaimana teknologi dapat digunakan untuk mendukung
          kebutuhan bisnis dan pengguna, mulai dari analisis sistem hingga
          pembuatan antarmuka web yang sederhana dan responsif.
        </p>

        <div className="mt-16 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
          {SekilasAcara.map((acara) => (
            <div
              key={acara.id}
              className="group text-center bg-white p-6 rounded-lg hover:bg-pink-600 transition"
            >
              <i
                className={`${acara.icon} group-hover:text-white ri-3x text-pink-600`}
              ></i>

              <h1 className="group-hover:text-white text-2xl font-semibold my-4">
                {acara.Judul}
              </h1>

              <p className="group-hover:text-white text-base/loose opacity-75">
                {acara.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Tentangpage;
