"use client";

import React, { useState, useEffect, useRef } from "react";
import * as tf from "@tensorflow/tfjs";

// Kamus AI
const KATEGORI_PENYAKIT = [
  "Bercak Daun",
  "Daun Sehat",
  "Hawar Daun",
  "Karat Daun",
];

// Database Saran Penanganan (Fitur UX Tambahan)
const SARAN_PENANGANAN: Record<string, string> = {
  "Bercak Daun":
    "Gunakan fungisida berbahan aktif mankozeb. Pastikan jarak tanam tidak terlalu rapat agar sirkulasi udara lancar.",
  "Daun Sehat":
    "Kondisi tanaman sangat prima! Lanjutkan perawatan rutin, pemupukan berimbang, dan penyiraman air yang cukup.",
  "Hawar Daun":
    "Segera potong dan musnahkan daun yang terinfeksi. Aplikasikan fungisida sistemik dan kurangi kelembapan lahan.",
  "Karat Daun":
    "Gunakan fungisida berbahan aktif tebukonazol. Bersihkan gulma di sekitar tanaman untuk mencegah penyebaran spora.",
};

type SkorAI = { kategori: string; skor: number };

export default function DetectorJagung() {
  const [model, setModel] = useState<any>(null);
  const [loadingModel, setLoadingModel] = useState<boolean>(true);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [hasilPrediksi, setHasilPrediksi] = useState<SkorAI[] | null>(null);
  const [isMemproses, setIsMemproses] = useState<boolean>(false);

  const imageRef = useRef<HTMLImageElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    async function loadAiModel() {
      try {
        setLoadingModel(true);
        // Pastikan ini menggunakan loadGraphModel sesuai kesepakatan terakhir kita
        const loadedModel = await tf.loadGraphModel("/model/model.json");
        setModel(loadedModel);
        console.log("Mesin AI v2.0 Siap Tempur!");
      } catch (error) {
        console.error("Gagal muat AI:", error);
      } finally {
        setLoadingModel(false);
      }
    }
    loadAiModel();
  }, []);

  const handlePilihGambar = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPreviewUrl(URL.createObjectURL(e.target.files[0]));
      setHasilPrediksi(null); // Reset hasil jika ganti gambar
    }
  };

  const handleReset = () => {
    setPreviewUrl(null);
    setHasilPrediksi(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const analisisGambar = async () => {
    if (!model || !imageRef.current) return;

    try {
      setIsMemproses(true);

      const tensorMentah = tf.browser.fromPixels(imageRef.current);
      const tensorResize = tf.image
        .resizeBilinear(tensorMentah, [224, 224])
        .toFloat();
      const tensorInput = tensorResize.div(255.0).expandDims(0);

      const output = model.predict(tensorInput) as tf.Tensor;
      const skorData = Array.from(await output.data());

      const semuaHasil = KATEGORI_PENYAKIT.map((kategori, index) => ({
        kategori: kategori,
        skor: skorData[index] * 100,
      })).sort((a, b) => b.skor - a.skor);

      setHasilPrediksi(semuaHasil);

      tf.dispose([tensorMentah, tensorResize, tensorInput, output]);
    } catch (error) {
      console.error("Gagal menganalisis gambar:", error);
    } finally {
      setIsMemproses(false);
    }
  };

  // UX: Tampilan saat AI pertama kali dimuat di browser
  if (loadingModel) {
    return (
      <div className="flex flex-col justify-center items-center h-64 mt-10 space-y-4">
        <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <div className="text-lg font-bold text-emerald-700 animate-pulse">
          Menghidupkan Mesin AI...
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-6 sm:p-8 bg-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] mt-10 border border-gray-100">
      {/* HEADER */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 mb-4 shadow-inner">
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
            ></path>
          </svg>
        </div>
        <h2 className="text-3xl font-black text-gray-800 tracking-tight">
          Diagnosis Daun
        </h2>
        <p className="text-gray-500 text-sm mt-2 font-medium">
          Unggah foto daun jagung, biarkan AI bekerja.
        </p>
      </div>

      <input
        type="file"
        ref={inputRef}
        accept="image/*"
        onChange={handlePilihGambar}
        className="hidden"
      />

      {/* AREA UPLOAD ATAU PREVIEW */}
      {!previewUrl ? (
        <button
          onClick={() => inputRef.current?.click()}
          className="w-full flex flex-col items-center justify-center p-10 border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 hover:bg-emerald-50 hover:border-emerald-300 transition-all group"
        >
          <svg
            className="w-12 h-12 text-gray-400 group-hover:text-emerald-500 mb-3 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            ></path>
          </svg>
          <span className="font-bold text-gray-600 group-hover:text-emerald-600">
            Ketuk untuk Pilih Foto
          </span>
          <span className="text-xs text-gray-400 mt-1">
            Gunakan foto yang jelas dan terang
          </span>
        </button>
      ) : (
        <div className="space-y-5 animate-in fade-in zoom-in-95 duration-300">
          <div className="relative rounded-2xl overflow-hidden shadow-md group border border-gray-200">
            <img
              ref={imageRef}
              src={previewUrl}
              className="w-full h-64 object-cover"
              crossOrigin="anonymous"
              alt="Preview Daun"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                onClick={handleReset}
                className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600 transition-colors shadow-lg"
              >
                🗑️ Ganti Foto
              </button>
            </div>
          </div>

          {!hasilPrediksi && (
            <button
              onClick={analisisGambar}
              disabled={isMemproses}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-3 ${
                isMemproses
                  ? "bg-emerald-400 cursor-wait"
                  : "bg-emerald-600 hover:bg-emerald-700 hover:shadow-emerald-500/40 hover:-translate-y-1 active:translate-y-0"
              }`}
            >
              {isMemproses ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Memindai Penyakit...
                </>
              ) : (
                "Mulai Diagnosis AI"
              )}
            </button>
          )}
        </div>
      )}

      {/* HASIL DIAGNOSIS */}
      {hasilPrediksi && (
        <div className="mt-6 animate-in slide-in-from-bottom-4 fade-in duration-500">
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-center shadow-inner relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400"></div>

            <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
              Terdeteksi
            </p>
            <h3 className="text-3xl font-black text-gray-800 mb-1">
              {hasilPrediksi[0].kategori}
            </h3>
            <span className="inline-block bg-white text-emerald-700 font-bold px-4 py-1.5 rounded-full text-sm shadow-sm border border-emerald-100 mb-5">
              Akurasi: {hasilPrediksi[0].skor.toFixed(1)}%
            </span>

            {/* Saran Penanganan Otomatis */}
            <div className="bg-white/60 p-4 rounded-xl text-left text-sm text-gray-700 border border-emerald-50 mb-4">
              <span className="font-bold text-emerald-800 block mb-1">
                💡 Saran Cepat:
              </span>
              {SARAN_PENANGANAN[hasilPrediksi[0].kategori]}
            </div>

            {/* Progress Bars Kemungkinan Lainnya */}
            <div className="text-left space-y-3 pt-4 border-t border-emerald-100">
              <p className="text-xs font-bold text-gray-400 uppercase">
                Kemungkinan Lainnya:
              </p>
              {hasilPrediksi.slice(1, 4).map((item, index) => (
                <div key={index} className="w-full">
                  <div className="flex justify-between text-xs font-medium text-gray-500 mb-1">
                    <span>{item.kategori}</span>
                    <span>{item.skor.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gray-400 h-1.5 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${item.skor}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleReset}
              className="mt-6 text-sm font-bold text-emerald-600 hover:text-emerald-800 underline decoration-2 underline-offset-4"
            >
              Pindai Daun Lainnya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
