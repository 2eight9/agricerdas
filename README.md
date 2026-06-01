# 🌽 Agri Cerdas - AI Pendeteksi Penyakit Daun Jagung

Agri Cerdas adalah aplikasi web berbasis _Machine Learning_ yang dirancang untuk membantu petani mendiagnosis penyakit pada daun jagung secara _real-time_ dan luring (_offline_) langsung dari _browser_.

## ✨ Fitur Utama

- **🧠 Pemrosesan Klien (Client-Side AI):** Model berjalan sepenuhnya di dalam _browser_ menggunakan **TensorFlow.js**, sehingga tidak memerlukan _server/API backend_ untuk memproses gambar.
- **⚡ Cepat & Ringan:** Menggunakan arsitektur **MobileNetV2** yang dioptimasi khusus untuk perangkat _mobile_.
- **🛡️ Data Augmentation:** Model telah dilatih ulang dengan teknik rotasi, _zoom_, dan pergeseran gambar agar kebal terhadap berbagai variasi sudut foto.
- **💡 Saran Penanganan:** Dilengkapi dengan fitur UX untuk memberikan instruksi pengobatan otomatis pasca-diagnosis.

## 🦠 Kelas Penyakit yang Dideteksi

1. **Bercak Daun** (_Gray Leaf Spot_)
2. **Karat Daun** (_Common Rust_)
3. **Hawar Daun** (_Northern Leaf Blight_)
4. **Daun Sehat** (_Healthy_)

## 🛠️ Teknologi yang Digunakan

- **Frontend:** Next.js (React), Tailwind CSS
- **Machine Learning:** TensorFlow (Python / Keras), TensorFlow.js (Web)
- **Deployment:** Vercel

## 🚀 Cara Menjalankan di Lokal (Development)

1. _Clone repository_ ini ke komputer kamu.
2. Buka terminal/CMD di dalam folder _project_ ini.
3. Ketik dan jalankan perintah berikut secara berurutan:

```bash
npm install
npm run dev
```
