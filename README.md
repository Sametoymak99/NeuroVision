# NEUROVISION
### Yapay Zekâ Destekli Akıllı Gözlük ve Bütünleşik Yapay Görme Sistemi

[![Canlı Simülasyon](https://img.shields.io/badge/Canl%C4%B1_3D_Sim%C3%BClasyon-GitHub_Pages-0ea5e9?style=for-the-badge)](https://sametoymak99.github.io/NeuroVision/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Sametoymak99%2FNeuroVision-10b981?style=for-the-badge)](https://github.com/Sametoymak99/NeuroVision)

> **Canlı Sunum & 3D Simülasyon Linki:** **[https://sametoymak99.github.io/NeuroVision/](https://sametoymak99.github.io/NeuroVision/)**  
> **Kaynak Kod Deposu:** **[https://github.com/Sametoymak99/NeuroVision](https://github.com/Sametoymak99/NeuroVision)**

---

## Hakkında (About NeuroVision)

**NeuroVision**, görme engelli bireylerin çevrelerini yalnızca sesli veya dokunsal olarak dinlemelerinin ötesine geçerek; **görsel korteks protezi araştırmaları için gelişmiş görüntü kodlama (Neural Encoding)** ile **yapay zekâ destekli kişisel sesli asistanı** tek bir akıllı gözlük mimarisinde birleştirmeyi hedefleyen bütünleşik bir Ar-Ge ve mühendislik projesidir.

Mevcut yardımcı teknolojiler genellikle iki ayrı uçta yer alır:
1. Çevreyi kamerayla analiz edip yalnızca sesli betimleyen akıllı gözlükler (*Envision, Ray-Ban Meta vb.*),
2. Sınırlı elektrot kapasitesiyle beyinde yapay ışık noktaları (*fosfen*) oluşturmayı araştıran kortikal nöroprotez sistemleri (*Dobelle Eye, Orion, Dynaphos*).

**NeuroVision'ın özgün yaklaşımı**, gözlük kamerasından alınan görüntüyü tek bir **Ortak 3B Sahne Modeli** üzerinde işleyerek aynı anda iki senkron algı kanalına aktarmaktır:
- **Kanal 1 — Yapay Görme (Neural Encoder & Fosfen Simülasyonu):** Milyonlarca piksellik sahneden en kritik nesne, kenar, derinlik ve hareket bilgisini seçerek 96-kanallı görsel korteks (V1) elektrot matrisine uygun uyarım örüntülerine dönüştürür.
- **Kanal 2 — İşitsel Yapay Zekâ Asistanı:** Aynı sahne modelini kullanarak doğal dildeki soruları yanıtlar, belgeleri okur (OCR) ve yaklaşan tehlikelere karşı açık kulak hoparlör üzerinden proaktif uyarı verir.

---

## Sistem Mimarisi Akışı

```mermaid
flowchart LR
    A["Gözlük Kamerası (RGB / Stereo)"] --> C["Derin Öğrenme & 3B Görü Motoru (YOLO · Seg · Depth · Flow · SLAM · OCR)"]
    B["Yönlü Mikrofon (Whisper ASR)"] --> D["Ortak 3B Sahne Modeli (Konum · Hız · Önem Skoru · Metin)"]
    C --> D
    D --> E["Kanal 1: Neural Encoder -> 96-Kanal V1 Fosfen Simülasyonu"]
    D --> F["Kanal 2: VLM / LLM Asistan -> Açık Kulak TTS Sesli Yanıt"]
```

---

## İnteraktif Web Sunumu & Simülatör Özellikleri

Canlı web arayüzü ([sametoymak99.github.io/NeuroVision](https://sametoymak99.github.io/NeuroVision/)), geliştirici ekibe tüm mimariyi uygulamalı olarak sunmak üzere 4 ana bölümden oluşur:

1. **01 · 3D Kafa, Akıllı Gözlük ve V1 Korteks Sahnesi**
   - 360° döndürülebilir, X-Ray şeffaflık kesitli anatomik 3B kafa ve akıllı gözlük modeli.
   - Kamera görüş konisi (FOV), işlemci/batarya yerleşimi, ses dalgaları ve oksipital lobdaki **96-elektrotlu V1 korteks dizisi** üzerinde canlı sinyal akışı.
   - Tıklanabilir 6 donanım bileşeni ve mühendislik notları.

2. **02 · Canlı Günlük Yaşam Simülasyon Stüdyosu**
   - **Mutfakta Eşya Bulma (Sürüklenebilir):** Mavi bardağı fareyle gerçek zamanlı sürükleyerek mesafe, el yönlendirme vektörü, fosfen konumu ve sesli asistan yanıtının anlık değişimini test etme.
   - **Sokakta Hareket & Tehlike Analizi:** Yaklaşan aracın hızı (`km/s`), Optical Flow vektörleri ve çarpışma süresi (`TTC`) üzerinden proaktif tehlike uyarısı.
   - **Belge & Reçete Okuma (OCR):** Canlı lazer tarama ve paragraf/dozaj bazlı sesli okuma.
   - **Yeni Odayı Tanıma (3B SLAM):** Engel/kapı tespiti ve canlı kuşbakışı 3B SLAM radar haritası.
   - **Gerçek Kamera Modu (`📷 Gerçek Kamerayı Aç`):** Bilgisayar kamerasını açarak gerçek ortam görüntüsünden canlı fosfen simülasyonu üretme.
   - **Türkçe Sesli Asistan (`🔊 Asistanı Sesli Dinle`):** Web Speech API ile asistan yanıtlarını Türkçe sesli dinleme.

3. **03 · Bütünleşik Sinyal Mimarisi ve Özgün Araştırma Katkıları**
   - Canlı animasyonlu mimari şema ve *Anlamsal Önem*, *3B Derinlik*, *Dinamik Zamansal Uyarım* ve *Kişiye Özel Kalibrasyon* yöntemleri.

4. **04 · Teknoloji Yığını, 6 Aşamalı Yol Haritası ve Bütçe Planı**
   - Sıfır ek donanım maliyetiyle başlanabilecek açık kaynak yazılım matrisi ve 6 aşamalı geliştirme takvimi.

---

## Kullanılacak Teknolojiler ve Mimariler

| Alt Sistem | Önerilen Mimari & Kütüphaneler | Sistemdeki Rolü |
|---|---|---|
| **Görüntü & Nesne Algılama** | `Python`, `OpenCV`, `PyTorch`, `YOLOv8/v11`, `SAM / SegFormer` | Gerçek zamanlı nesne/insan tespiti ve piksel bazlı sınır bölütleme |
| **Derinlik & Hareket Analizi** | `Depth Anything / MiDaS`, `RAFT Optical Flow`, `ByteTrack` | Monoküler/stereo mesafe tahmini, araç/nesne hız ve yön takibi |
| **3B Haritalama & OCR** | `Open3D`, `ORB-SLAM3`, `PaddleOCR / EasyOCR` | 3B nokta bulutu haritalama ve belge/reçete paragraf okuma |
| **Sesli AI Asistanı** | `Whisper (ASR)`, `VLM / LLM`, `Piper / Coqui TTS` | Doğal dilde görsel soru-cevap, eşya bulma ve proaktif uyarılar |
| **Neural Encoder & Simülasyon** | `NumPy`, `SciPy`, `PyTorch`, `Dynaphos`, `OpenGL / Unity` | Elektrot uyarım kodlaması ve biyolojik tabanlı fosfen simülasyonu |

---

## Yerel Olarak Çalıştırma

Herhangi bir paket kurulumu veya derleme adımı gerektirmez:

```bash
git clone https://github.com/Sametoymak99/NeuroVision.git
cd NeuroVision
python3 -m http.server 8000
```

Tarayıcınızda [http://localhost:8000](http://localhost:8000) adresini açın. *(Gerçek webcam testi için `localhost` veya `HTTPS` bağlantısı gereklidir.)*

---

## Bilimsel Referanslar ve Etik Sınırlar

- **Dobelle Eye** — Tarihsel görsel korteks protezi araştırmaları
- **Orion Visual Cortical Prosthesis** — Kamera ve kablosuz kortikal implant mimarisi
- **Dynamic Stimulation of Visual Cortex** — Dinamik sıralı elektrot uyarımıyla şekil algısı
- **Dynaphos** — [github.com/bionicvisionlab/dynaphos](https://github.com/bionicvisionlab/dynaphos)
- **BionicVisionXR** — [github.com/bionicvisionlab/BionicVisionXR](https://github.com/bionicvisionlab/BionicVisionXR)

> **Önemli Not:** NeuroVision bir bilgisayar mühendisliği ve yapay zekâ araştırma projesidir. Geliştirilecek prototip gerçek beyin implantı veya elektriksel uyarım içermez; görsel korteks uyarımı bilimsel literatürdeki matematiksel algı modelleriyle bilgisayar ortamında simüle edilir.