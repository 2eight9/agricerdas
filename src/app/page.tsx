import DetectorJagung from "./components/DetectorJagung";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-10 px-4">
      {/* Bagian Judul Aplikasi */}
      <div className="text-center max-w-md w-full mb-6">
        <h1 className="text-4xl font-black text-emerald-900 tracking-tight">
          Agri Cerdas
        </h1>
        <p className="text-gray-500 font-medium mt-2">
          Deteksi Penyakit Daun Jagung dengan AI. Luring, Cepat, dan Akurat.
        </p>
      </div>

      {/* Memanggil Komponen Mesin AI  */}
      <DetectorJagung />

      {/* Bagian Footer */}
      <footer className="mt-12 text-center text-sm text-gray-400 font-medium w-full max-w-md">
        © 2026 Agri Cerdas - Sistem Pakar Pertanian
      </footer>
    </main>
  );
}
