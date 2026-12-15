# Code Review & Engineering Guidelines (`AGENTS.md`)

Bu doküman, projedeki tüm kod incelemeleri (code review) ve yeni geliştirmeler için temel modern mühendislik standartlarını tanımlar.

## 1. SOLID Prensipleri
- **Single Responsibility (Tek Sorumluluk):** Her dosya, bileşen, hook veya fonksiyon yalnızca tek bir sorumluluğa sahip olmalıdır. UI render etme, state yönetimi ve veri dönüştürme/API çağrıları mümkün olduğunca ayrıştırılmalıdır.
- **Open/Closed (Açık/Kapalı):** Mevcut çalışan kodu sürekli `if/else` veya `switch` bloklarıyla yamamak yerine, yeni davranışlar props, composition, strategy/mapping tabloları veya eklenti yapılarıyla genişletilebilir olmalıdır.
- **Liskov Substitution (Liskov Yerine Geçme):** Alt bileşenler veya bridge/adapter katmanları, temel aldıkları kontratların (ör. `ComponentContracts.ts`) beklentilerini ve tip güvenliğini bozmamalıdır.
- **Interface Segregation (Arayüz Ayrımı):** Bileşenlere veya fonksiyonlara kullanmadıkları dev config/prop objeleri geçirilmemeli; arayüzler küçük ve ihtiyaca yönelik tutulmalıdır.
- **Dependency Inversion (Bağımlılıkların Tersine Çevrilmesi):** Yüksek seviye iş mantığı, düşük seviye detaylara (ör. doğrudan DOM manipülasyonu veya somut bir tema/ikon motoruna) değil, soyutlamalara/kontratlara bağlı olmalıdır.

## 2. Modülerlik ve Dosya Şişmesini Önleme (File Bloat Prevention)
- **Dosya Boyutu Sınırı:** Bir kaynak dosya (`.ts`, `.tsx`, `.css`) ideal olarak **200–300 satırı** aşmamalıdır. 400+ satıra yaklaşan dosyalar review sırasında bölünme adayı olarak işaretlenmelidir.
- **Fonksiyon / Bileşen Boyutu:** Tek bir fonksiyon veya React bileşeni **50–80 satırı** geçmemelidir. Karmaşık JSX blokları anlamlı alt bileşenlere, karmaşık hesaplamalar ise saf yardımcı fonksiyonlara (helper/utils) veya custom hook'lara çıkarılmalıdır.
- **Ayrıştırma (Separation of Concerns):**
  - Stil tanımları, sabitler (constants), tip tanımları ve fallback verileri (ör. SVG path haritaları) büyük bileşen dosyalarının içinde tutulmak yerine ayrı dosyalara (`*.styles.ts`, `*.types.ts`, `*.constants.ts` vb.) ayrılmalıdır.
  - Test dosyaları da tek bir dev dosyada toplanmak yerine modül/özellik bazlı bölünmelidir.

## 3. Kod Kalitesi ve Bakım Kolaylığı (Clean Code & DRY)
- **Tekrarı Önleme (DRY):** Aynı veya çok benzer mantık iki veya daha fazla yerde (ör. birden fazla Bridge bileşeninde) tekrarlanıyorsa ortak bir helper, HOC veya custom hook'a çıkarılmalıdır.
- **Sığ İç İçe Geçme (Shallow Nesting):** Derin `if/else` ve döngü yapıları yerine **early return** (erken dönüş) kullanılmalıdır.
- **Tip Güvenliği:** `any` kullanımından kaçınılmalı, daraltılmış tipler (union types, generics, `satisfies`) tercih edilmelidir.
- **Yan Etkiler ve Temizlik:** `useEffect`, event listener, timer ve observer'lar mutlaka cleanup fonksiyonu ile temizlenmelidir.

## 4. Erişilebilirlik (A11y), Performans, Test ve Dokümantasyon
- **A11y:** Etkileşimli elemanlarda uygun `aria-*` etiketleri, klavye navigasyonu ve yeterli renk kontrastı sağlanmalıdır.
- **Performans:** Gereksiz re-render'lardan kaçınılmalı; ağır hesaplamalar gerektiğinde memoize edilmelidir.
- **Test Zorunluluğu (Test Coverage):** Yeni eklenen her özellik, bileşen veya bug fix için mutlaka birim/entegrasyon/regresyon testi yazılmış olmalıdır. Review sırasında "test yazılmış mı?" kontrolü zorunludur; testler kırılgan DOM detaylarına değil, kullanıcı davranışına ve kontratlara odaklanmalıdır.
- **Dokümantasyon (Component Docs):** Geliştirilen veya davranışı değişen her bileşen/modül için ilgili dokümantasyonun (prop/kontrat açıklamaları, kullanım örnekleri, JSDoc) mevcut ve güncel olup olmadığı kontrol edilmelidir. Dokümantasyon tek bir dev dosyada şişirilmemeli; takip kolaylığı ve SOLID'e uygunluk açısından her bileşenin kendine ait, modüler bir doküman dosyası (ör. `docs/components/<BilesenAdi>.md` veya bileşen klasörü içinde) olmalıdır.

## 5. Code Review İletişim ve Yorum Kuralları
- **Yapıcı ve Nezaketli Üslup:** Her code review sonrasında PR/kodun altına geliştiriciye yönelik nezaketli, yapıcı bir yorum eklenmelidir.
- **İsimle Hitap:** Geliştiricinin adı veya kullanıcı adı biliniyorsa doğrudan ismiyle hitap edilmelidir (ör. *"Merhaba Faruk,"* veya *"Eline sağlık İbrahim,"*).
- **Teknik Gerekçe:** Revize gerektiren her madde, yalnızca "değiştir" demek yerine nedenini ve önerilen çözümü içeren net **teknik açıklamalarla** yazılmalıdır.
- **En Az İki Review Onayı (Lead Engineer İncelemesi):** Kodun Lead Engineer tarafından sağlıklı şekilde code review edilebilmesi ve merge edilebilmesi için PR'ların en az **2 ayrı review onayı** alması zorunludur.
