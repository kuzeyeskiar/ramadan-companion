# SaaS Geri Bildirim Analiz Aracı

Bu proje, kullanıcı geri bildirimlerini analiz etmek için oluşturulmuş basit bir SaaS (Software as a Service) prototipidir. Kullanıcıdan alınan metinleri Anthropic Claude 3.5 Sonnet modeli kullanarak analiz eder ve belirlenen formatta çıktı verir.

## Özellikler

-   **Ana Problemler:** Kullanıcıların en çok şikayet ettiği konuları listeler.
-   **Olumlu Noktalar:** Kullanıcıların beğendiği yönleri özetler.
-   **Aksiyon Alınabilir İyileştirmeler:** 3 adede kadar somut öneri sunar.

## Kurulum

1.  Bu klasöre gidin:
    ```bash
    cd feedback-analysis-saas
    ```

2.  Gerekli paketleri yükleyin:
    ```bash
    npm install
    ```

3.  `.env` dosyasını düzenleyin ve kendi Anthropic API anahtarınızı ekleyin:
    ```
    ANTHROPIC_API_KEY=sk-ant-xxxxxxxx
    ```

## Çalıştırma

Sunucuyu başlatmak için:

```bash
node server.js
```

Ardından tarayıcınızda `http://localhost:3000` adresine gidin.

## Kullanım

1.  Metin kutusuna analiz etmek istediğiniz kullanıcı geri bildirimlerini (yorumlar, destek biletleri, anket sonuçları vb.) yapıştırın.
2.  "Analiz Et" butonuna tıklayın.
3.  Sonuçlar saniyeler içinde aşağıda görüntülenecektir.
