import { Image, SekilasAcara } from "../data";

import { Link } from "react-router-dom";

const Homepage = () => {
  return (
    <div className="homepage pt-16">
        <div className="container mx-auto px-2">
            {/* Citra */}
            <div className="Citra grid md:grid-cols-2 items-center grid-cols-1 lg:pt-0 pt-16">
                <div className="text-center md:text-left lg:pb-0 pb-16">
                    <div className="bg-pink-600 w-fit p-2 rounded flex items-center gap-2 mx-auto
                    md:mx-0 mb-4">
                        <img src={Image.CitraImage} alt="Citra Image" className="lg:w-10 w-7" />
                        <q className="text-white lg:text-base text-xs">Mahasiswi Sistem Informasi</q>
                    </div>
                    <h1 className="xl:text-8xl/tight font-semibold mb-2 lg:text-7xl/tight text-6xl/tight">
                        Hai semua, aku Citra!
                    </h1>
                    <p className="xl:text-base/loose opacity-75 text-xs/loose">
                    Mengubah ide menjadi website yang modern, interaktif,
                    dan responsif dengan fokus pada kenyamanan pengguna serta tampilan 
                    yang bersih dan fungsional.</p>
                    <div className="mt-6">
                    </div>
                </div>
                <img src={Image.CitraImage} alt="Citra" className="w-full md:block hidden
                lg:mb-0 -mb-14"/>
            </div>
            {/* Citra */}
        </div>
        {/* Tentang */}
        <div className="tentang bg-stone-900 py-28">
            <div className="container mx-auto px-2">
                <h1 className="text-center text-white text-5xl/tight text-4xl/tight mb-6
                font-semibold">Sekilas Tentang Saya</h1>
                <p className="text-center text-white/75 md:text-base/loose text-sm/loose">
                    Saya adalah mahasiswi Sistem Informasi yang memiliki ketertarikan pada pengembangan website dan teknologi digital.
                    Selama perkuliahan, saya mempelajari bagaimana teknologi dapat digunakan untuk mendukung kebutuhan bisnis
                    dan pengguna, mulai dari analisis sistem hingga pembuatan antarmuka web yang sederhana dan responsif.
                </p>

                <div className="mt-16 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                    {SekilasAcara.map(acara => (
                    <div key={acara.id} className="group text-center bg bg-white p-4 rounded-lg hover:bg-pink-600">
                        <i className={`${acara.icon} group-hover:text-white ri-3x text-pink-600`}></i>
                        <h1 className="group-hover:text-white text-3xl font-semibold my-4">{acara.Judul}</h1>
                        <p className="group-hover:text-white text-base/loose opacity-75">{acara.text}</p>
                    </div>
                    ))}
                </div>
                
                    <div className="text-center mt-16">
                        <Link to="/tentang-portofolio" className="bg bg-pink-600 w-fit text-white p-3 rounded
                        text-lg hover: bg-pink-300">Lihat Selengkapnya</Link>
                    </div>

            </div>
        </div>
        {/* Tentang */}

    </div>
  )
}

export default Homepage