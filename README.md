# NEUROVISION
## Yapay Zekâ Destekli Akıllı Gözlük ve Yapay Görme Sistemi — 3D İnteraktif Sunum & Simülasyon

**Proje Türü:** Yapay Zekâ · Bilgisayarlı Görü · Nöroteknoloji · Otonom Algılama  
**Vizyon:** Görme engelli bireylerin çevrelerini mümkün olduğunca doğal görmeye yakın şekilde algılamalarını hedefleyen (**Neural Encoder + Görsel Korteks Fosfen Simülasyonu**) ve aynı zamanda günlük yaşamlarında **yapay zekâ destekli sesli asistan** hizmeti sunan bütünleşik bir akıllı gözlük geliştirmek.

---

## İnteraktif Web Sunumu Özellikleri

Bu depoda yer alan web uygulaması (`index.html`, `styles.css`, `app.js`), geliştirici ekibe projenin donanım, yazılım ve sinyal işleme mimarisini canlı olarak göstermek üzere tasarlanmıştır:

1. **3D Kafa, Akıllı Gözlük ve V1 Görsel Korteks Simülasyonu**
   - 360° döndürülebilir, X-Ray şeffaflık ayarlı 3B anatomik kafa ve gözlük modeli.
   - Kamera görüş konisi (FOV), sağ/sol gözlük sapındaki işlemci/batarya yerleşimi, açık kulak ses kanalı ve başın arkasındaki (oksipital lob) **96-elektrotlu V1 görsel korteks matrisi**.
   - Tıklanabilir 6 donanım bileşeni ve mühendislik notları.

2. **Canlı Günlük Yaşam Simülasyon Stüdyosu**
   - **Mutfakta Eşya Bulma:** Mavi bardağı fareyle gerçek zamanlı sürükleyerek mesafe, el yönlendirme vektörü, fosfen çıktısı ve sesli yanıtın canlı değişimini gözlemleme.
   - **Sokakta Hareket & Tehlike Analizi:** Yaklaşan araç hızı, Optical Flow vektörleri, çarpışma süresi (`TTC`) ve proaktif uyarı.
   - **Belge & Reçete Okuma (OCR):** Canlı tarama çizgisi ve paragraf bazlı sesli okuma.
   - **Yeni Odayı Tanıma (3B SLAM):** Engel/kapı tespiti ve sol üstte canlı kuşbakışı 3B SLAM radar haritası.
   - **Gerçek Kamera Modu (`📷 Gerçek Kamerayı Aç`):** Bilgisayar kamerasını açarak canlı görüntüden gerçek zamanlı fosfen simülasyonu üretme.
   - **Türkçe Sesli Asistan (`🔊 Asistanı Sesli Dinle`):** Web Speech API ile asistan yanıtlarını Türkçe seslendirme.

---

## Çalıştırma

Herhangi bir derleme veya paket kurulumu gerektirmez. Doğrudan `index.html` dosyasını tarayıcıda açabilir veya yerel bir sunucu başlatabilirsiniz:

```bash
python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini ziyaret edin. *(Not: Gerçek kamera testi için `localhost` veya `HTTPS` gereklidir.)*

---

## Kullanılacak Teknik Altyapı

| Modül | Teknolojiler |
|---|---|
| Programlama & Görüntü İşleme | Python, OpenCV |
| Derin Öğrenme & Algılama | PyTorch, YOLO, Semantic/Instance Segmentation |
| Derinlik & Hareket | Monocular/Stereo Depth Estimation, Optical Flow, Object Tracking |
| 3B Çevre Modelleme | Open3D, SLAM |
| Sesli Yapay Zekâ Asistanı | Whisper (ASR), VLM, LLM, Text-to-Speech (TTS), OCR |
| Neural Encoding & Simülasyon | NumPy, SciPy, PyTorch, Dynaphos, BionicVisionXR, OpenGL / Unity |

---

## Bilimsel ve Etik Not

NeuroVision bir araştırma ve mühendislik projesidir. Bilgisayar mühendisliği kapsamında geliştirilecek prototip gerçek elektriksel beyin uyarımı yapmayacak; görsel korteks uyarımını bilimsel literatüre (Dobelle Eye, Orion, Dynamic Stimulation of Visual Cortex, Dynaphos) dayalı hesaplamalı fosfen modelleriyle simüle edecektir.