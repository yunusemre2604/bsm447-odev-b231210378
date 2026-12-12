# Ghibli Karakterleri — BSM447 Dönem Ödevi

Studio Ghibli karakterlerini canlı API üzerinden listeleyen, arama yapılabilen, karakter detayında ilk film bilgisini ikinci bir API isteğiyle çeken ve beğenilen karakterleri cihazda kalıcı olarak saklayan React Native (Expo + TypeScript) mobil uygulamasıdır.

## Öğrenci ve Proje Bilgileri

| Alan | Değer |
| --- | --- |
| **Öğrenci No** | `B231210378` |
| **Ders** | BSM447 Mobil Uygulama Geliştirme (2026–2027 Güz) |
| **Konu** | K23 — Ghibli Arşivi |
| **Varyant** | c. Karakterler (`https://ghibliapi.vercel.app/people`) |
| **Ek Kural** | #5 — Yükleniyor ve hata ekranı |
| **Kalıcı Veri Yöntemi** | `@react-native-async-storage/async-storage` |

## Özellikler ve Teknik Mimari

- **Teknoloji Yığını:** React Native, Expo SDK 58 ve TypeScript (`strict: true`).
- **Navigasyon:** React Navigation ile **Bottom Tab Navigator** (`Liste`, `Kaydedilenler`) ve üzerinde açılan **Native Stack Navigator** (`Detay`). Detay ekranı seçilen karakter verisini yalnızca `route.params` üzerinden alır.
- **Canlı API ve Liste Ekranı:** Yerleşik `fetch` + `useEffect` ile `https://ghibliapi.vercel.app/people` adresinden canlı veri çekilir ve `FlatList` (`keyExtractor={(item) => item.id}`) ile listelenir.
- **Arama:** Liste üstündeki `TextInput` alanı ile karakter adlarında büyük/küçük harfe duyarsız anlık filtreleme yapılır; eşleşme yoksa Türkçe boş sonuç mesajı gösterilir.
- **Detay Ekranı ve İkinci API İsteği (`films[0]`):** Seçilen karakterin `gender`, `age` ve `eye_color` bilgileri gösterilir (boş, `"NA"` veya `"Unknown"` değerler `"Bilinmiyor"` olarak biçimlendirilir). Konuya özel beklenti kapsamında karakterin `films[0]` adresine ikinci bir `fetch` isteği atılarak ilk filmin adı (`title`) yüklenir.
- **Kalıcı Depolama (`AsyncStorage`) ve Kaydedilenler Ekranı:** Detay ekranındaki **"Kaydet / Kaydedilenlerden çıkar"** düğmesiyle karakterler `@react-native-async-storage/async-storage` üzerinden cihazda saklanır; uygulama kapatılıp açıldığında kayıtlar korunur ve **Kaydedilenler** sekmesinde listelenir.
- **Ek Kural #5 (Yükleniyor ve Hata Ekranı):** Veri yüklenirken `ActivityIndicator` ve Türkçe bilgilendirme metni gösterilir. İnternet bağlantısı yokluğunda veya sunucu hatasında uygulama çökmeden anlaşılır Türkçe hata mesajı ve **"Tekrar dene"** düğmesi sunulur.

## Ekran Görüntüleri

| Liste Ekranı | Karakter Detay Ekranı |
| :---: | :---: |
| ![Liste Ekranı](screenshots/01-liste.jpeg) | ![Karakter Detay Ekranı](screenshots/02-detay.jpeg) |

| Kaydedilenler Ekranı | Ek Kural #5 — Hata ve Tekrar Dene Durumu |
| :---: | :---: |
| ![Kaydedilenler Ekranı](screenshots/03-kaydedilenler.jpeg) | ![Ek Kural #5 — Hata ve Tekrar Dene Durumu](screenshots/04-hata.jpeg) |

## Demo Videosu

Üç ekranın ve temel akışların (liste, arama, detay, ilk film isteği, kaydetme ve kalıcılık) gösterildiği en fazla 1 dakikalık ekran kaydı:

- [Uygulama Demo Videosunu İzle (YouTube Shorts)](https://youtube.com/shorts/xvBdh5iee3c?si=GK3oZ6gFYzLdPvd4)

## Android APK İndirme

EAS Build (`preview` profili) ile üretilmiş kurulabilir Android APK dosyası:

- [Ghibli Karakterleri v1.0.0 — Android APK İndir](https://github.com/yunusemre2604/bsm447-odev-b231210378/releases/download/v1.0.0/application-7880f405-5851-4ea4-b88e-0687d76115a4.apk)

## Kurulum ve Çalıştırma

```bash
git clone https://github.com/yunusemre2604/bsm447-odev-b231210378.git
cd bsm447-odev-b231210378
npm install
npx expo start
```

Uygulamayı telefonunuzdaki **Expo Go** ile QR kodu okutarak ya da yukarıdaki Android APK dosyasını cihazınıza kurarak çalıştırabilirsiniz.
