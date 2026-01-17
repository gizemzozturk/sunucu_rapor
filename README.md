# ESHOT Filo Yönetim DSS (Karar Destek Sistemi)

## 1. Projenin Amacı
Bu proje; öğrencilerin gerçekçi bir iş problemi üzerinden sunucu taraflı yazılım geliştirme, **MVC (Model-View-Controller)** mimarisini uygulama, REST prensiplerine uygun API tasarlama ve sürdürülebilir yazılım geliştirme becerilerini kazanmalarını sağlamak amacıyla geliştirilmiştir.

Uygulama, İzmir ESHOT Genel Müdürlüğü için tasarlanmış bir **Filo Yönetim ve Karar Destek Sistemi (DSS)** simülasyonudur. Yöneticilerin araç filosu, hat performansları, maliyet analizleri ve bakım süreçlerini tek bir merkezden izlemesine ve verilere dayalı kararlar almasına olanak tanır.

## 2. Senaryo ve İş Kuralları
Proje kapsamında, gerçek hayat senaryolarını simüle eden iş mantığı (business logic) kuralları uygulanmıştır:

*   **Senaryo 1: Kritik Bakım Uyarısı**
    *   **Kural:** Bir aracın son bakımından bu yana katettiği mesafe **15.000 km**'yi veya **180 günü** aşarsa, sistem otomatik olarak "KRİTİK" seviyesinde bakım uyarısı oluşturur ve bu araçların servise çekilmesini önerir.
    *   **Uygulama:** `Maintenance` modülü, araç verilerini analiz ederek risk seviyelerini (Düşük, Orta, Yüksek) belirler.

*   **Senaryo 2: Dinamik Sefer Planlama (Hat Optimizasyonu)**
    *   **Kural:** Bir hattın doluluk oranı **%85'in üzerindeyse** sistem "Sefer Artır", **%40'ın altındaysa** "Sefer Azalt" önerisi sunar. Ayrıca yakıt maliyeti ve yolcu geliri karşılaştırılarak hattın karlılık durumu (KARLI/ZARAR) otomatik hesaplanır.
    *   **Uygulama:** `Trips` ve `Costs` modülleri, yolcu ve yakıt verilerini çapraz sorgulayarak optimizasyon önerileri üretir.

## 3. Proje Mimarisi (MVC)
Uygulama katı bir **MVC** yapısına sahiptir:

*   **Model:** Veri yapısı ve iş kuralları (`data.js` üzerinden simüle edilmiştir).
*   **View (Public):** Kullanıcı arayüzü (`HTML`, `CSS`, `Frontend JS`). Verilerin sunulduğu katmandır.
*   **Controller (`controllers/`):** İstemciden gelen istekleri karşılar, ilgili iş mantığını yürütür ve doğru View'i döndürür (`pageController.js`).
*   **Router (`routes/`):** URL adreslerini ilgili Controller fonksiyonlarına yönlendirir (`mainRoutes.js`).

### Klasör Yapısı
```
eshot-fleet-dss/
├── app.js               # Sunucu giriş noktası (Server)
├── routes/              # Rota tanımları
│   └── mainRoutes.js
├── controllers/         # İş mantığı ve sayfa kontrolcüleri
│   └── pageController.js
├── public/              # View katmanı (Statik dosyalar)
│   ├── assets/          # CSS, JS, Resimler
│   ├── index.html       # Dashboard
│   └── ...              # Diğer HTML sayfaları
└── .env                 # Ortam değişkenleri configuration
```

## 4. Kurulum Adımları
Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Gereksinimler:** Node.js (v14+) yüklü olmalıdır.

2.  **Kurulum:**
    Terminali proje klasöründe açın ve bağımlılıkları yükleyin:
    ```bash
    npm install
    ```

3.  **Yapılandırma:**
    `.env.example` dosyasının adını `.env` olarak değiştirin (veya olduğu gibi kullanın, varsayılan port 3000'dir).

4.  **Çalıştırma:**
    Uygulamayı başlatın:
    ```bash
    node app.js
    ```

5.  **Erişim:**
    Tarayıcınızda `http://localhost:3000` adresine gidin.
    *   **Kullanıcı Adı:** `admin`
    *   **Şifre:** `admin123`

## 5. API Endpoint Listesi (Rotalar)
Uygulama aşağıdaki endpoint'ler üzerinden hizmet verir:

| Metot | Endpoint            | Açıklama                     |
|-------|---------------------|------------------------------|
| GET   | `/`                 | Giriş Ekranı (Login)         |
| GET   | `/index.html`       | Ana Dashboard (Özet Rapor)   |
| GET   | `/fleet.html`       | Filo Durumu Listesi          |
| GET   | `/routes.html`      | Hat Performans Analizi       |
| GET   | `/trips.html`       | Sefer Planlama               |
| GET   | `/maintenance.html` | Bakım Yönetimi               |
| GET   | `/costs.html`       | Maliyet Analizi              |
| GET   | `/electric.html`    | Elektrikli Dönüşüm Analizi   |
| GET   | `/transfers.html`   | Aktarma Merkezi Analizi      |

## 6. Kullanılan Teknolojiler
*   **Backend:** Node.js, Express.js
*   **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
*   **CSS Framework:** Tailwind CSS (CDN)
*   **Grafik Kütüphanesi:** Chart.js
*   **İkon Seti:** Lucide Icons

---
**Geliştirici Notu:** Bu proje eğitim amaçlı hazırlanmış olup, veriler simülasyon amaçlıdır (Mock Data).
