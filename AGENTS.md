# Code Review & Engineering Guidelines (`AGENTS.md`)

Bu doküman, projedeki tüm kod incelemeleri (code review) ve yeni geliştirmeler için temel modern mühendislik standartlarını tanımlar.

## 1. SOLID Prensipleri
- **Single Responsibility (Tek Sorumluluk):** Her dosya, bileşen, hook veya fonksiyon yalnızca tek bir sorumluluğa sahip olmalıdır. UI render etme, state yönetimi ve veri dönüştürme/API çağrıları mümkün olduğunca ayrıştırılmalıdır.
- **Open/Closed (Açık/Kapalı):** Mevcut çalışan kodu sürekli `if/else` veya `switch` bloklarıyla yamamak yerine, yeni davranışlar props, composition, strategy/mapping tabloları veya eklenti yapılarıyla genişletilebilir olmalıdır.
- **Liskov Substitution (Liskov Yerine Geçme):** Alt bileşenler veya bridge/adapter katmanları, temel aldıkları kontratların (ör. `ComponentContracts.ts`) beklentilerini ve tip güvenliğini bozmamalıdır.
- **Interface Segregation (Arayüz Ayrımı):** Bileşenlere veya fonksiyonlara kullanmadıkları dev config/prop objeleri geçirilmemeli; arayüzler küçük ve ihtiyaca yönelik tutulmalıdır.
- **Dependency Inversion (Bağımlılıkların Tersine Çevrilmesi):** Yüksek seviye iş mantığı, düşük seviye detaylara (ör. doğrudan DOM manipülasyonu veya somut bir tema/ikon motoruna) değil, soyutlamalara/kontratlara bağlı olmalıdır.

## 2. Modülerlik ve Dosya Şişmesini Önleme (File Bloat Prevention)
- **Dosya Boyutu Sınırı (TS/TSX ve CSS dahil):** Hiçbir kaynak dosya (`.ts`, `.tsx`, `.css`) ideal olarak **200–300 satırı** aşmamalıdır; özellikle `.css` dosyalarının 400–500 satıra şişmesine kesinlikle izin verilmez. 350–400 satıra yaklaşan her TS/TSX/CSS dosyası sorumluluklarına göre modüler alt dosyalara (ör. `*.layout.css`, `*.cards.css`, `use*.ts`, `*Types.ts`, `*Data.ts`) bölünmelidir.
- **Fonksiyon / Bileşen Boyutu:** Tek bir fonksiyon veya React bileşeni **50–80 satırı** geçmemelidir. Karmaşık JSX blokları anlamlı alt bileşenlere, karmaşık hesaplamalar ise saf yardımcı fonksiyonlara (helper/utils) veya custom hook'lara çıkarılmalıdır.
- **Ayrıştırma (Separation of Concerns):**
  - Stil tanımları, sabitler (constants), tip tanımları ve fallback verileri (ör. SVG path haritaları) büyük bileşen dosyalarının içinde tutulmak yerine ayrı dosyalara (`*.styles.ts`, `*.types.ts`, `*.constants.ts` vb.) ayrılmalıdır.
  - Test dosyaları da tek bir dev dosyada toplanmak yerine modül/özellik bazlı bölünmelidir.

## 3. Kod Kalitesi ve Tekrarı Önleme (Clean Code & DRY)
- **Kod Tekrarını Kesinlikle Önleme (DRY):** Aynı veya çok benzer iş mantığı, bridge/adapter davranışı, veri dönüşümü, stil objesi ya da JSX bloğu iki veya daha fazla yerde tekrarlanıyorsa ortak bir helper, custom hook, paylaşılan stil modülü veya alt bileşene çıkarılmalıdır. Kopyala-yapıştır (copy-paste) kod blokları review sırasında revize nedeni sayılır.
- **Sığ İç İçe Geçme (Shallow Nesting):** Derin `if/else` ve döngü yapıları yerine **early return** (erken dönüş) kullanılmalıdır.
- **Tip Güvenliği:** `any` kullanımından kaçınılmalı, daraltılmış tipler (union types, generics, `satisfies`) tercih edilmelidir.
- **Sabitlerin Ayrıştırılması:** Değişmeyen regex, token haritası ve statik stil tanımları bileşen/döngü gövdesi yerine modül kapsamına (module scope) taşınmalıdır.

## 4. Görsel Kalite ve Düzen Denetimi (Visual & Layout Review)
Code review sürecinde yalnızca mantık hataları değil, görsel regresyon yaratabilecek tüm CSS ve yerleşim (layout) kararları mutlaka incelenmelidir:
- **Hizalama, Ortalama ve Viewport Birimleri:** Root `zoom` / `displayScale` ve klasik (non-overlay) scrollbar'lı tarayıcılarda sağa kayma ve yatay taşma yaratan `width: 100vw` kullanımı yerine `width: 100%` ve flex kapsayıcılarda `flex: 1; min-width: 0` tercih edilmelidir.
- **Yatay Taşma ve Responsive Kırılımlar:** Masaüstü, tablet (`1024px`) ve mobil (`390px`) kırılımlarında yatay taşma (`scrollWidth > clientWidth`), kesilen buton/menü, bozulan hizalama veya çift scrollbar (`overflow-y: auto` iç içe kullanımı) olmamalıdır.
- **Tema Uyumu, Kontrast ve Katmanlama:** Hem Light hem Dark temalarda WCAG AA (metinlerde en az `4.5:1`) kontrastı korunmalı; Liquid Glass / backdrop efektleri komşu veya üst katman bileşenlerde kesinti (cutout), ağarma (washout) ya da z-index çakışması üretmemelidir.
- **Varsayılan Metin Sızıntısı:** Alt bileşenlerden veya bridge katmanlarından istem dışı sabit (hardcoded) etiket/placeholder sızıntısı olmamalıdır.

## 5. Performans Denetimi (Performance Review)
Code review sırasında çalışma zamanı ve render performansını olumsuz etkileyebilecek kalıplar aktif olarak taranmalıdır:
- **DOM & Layout Thrashing Önleme:** `requestAnimationFrame`, scroll, resize, pointer handler veya WebGL çerçeve döngülerinde her öğe için tekrarlı `getComputedStyle` ve `getBoundingClientRect` çağrılarından kaçınılmalıdır. Zorunlu DOM ölçümlerinde erken çıkış (fast path) ve geçiş bazlı önbellekleme (`Map`/`WeakMap`) uygulanmalıdır.
- **Gereksiz Re-render ve Bellek Sızıntısı:** Render gövdesinde her seferinde yeniden oluşturulan ağır obje/dizi/callback'ler modül kapsamına alınmalı veya gerektiğinde `useMemo`/`useCallback` ile sabitlenmelidir. Tüm `useEffect`, event listener, timer, observer ve WebGL kaynakları cleanup fonksiyonuyla eksiksiz temizlenmelidir.
- **Boşta Sıfır Yük ve Bundle Disiplini:** Boşta (idle) durumda sürekli çalışan gereksiz interval/animasyon döngüleri olmamalı; ağır özellikler lazy-load edilmeli ve gereksiz bağımlılıklar ana paketi şişirmemelidir.

## 6. Erişilebilirlik (A11y), Test ve Dokümantasyon
- **A11y:** Etkileşimli elemanlarda uygun `aria-*` etiketleri, klavye navigasyonu, dekoratif ikonlarda `aria-hidden="true"` ve yeterli renk kontrastı sağlanmalıdır.
- **Test Zorunluluğu (Test Coverage):** Yeni eklenen her özellik, bileşen veya bug fix için mutlaka birim/entegrasyon/regresyon testi yazılmış olmalıdır. Review sırasında "test yazılmış mı?" kontrolü zorunludur; testler kırılgan kaynak-metin veya DOM detaylarına değil, öncelikle kullanıcı davranışına ve kontratlara odaklanmalıdır.
- **Dokümantasyon (Component Docs):** Geliştirilen veya davranışı değişen her bileşen/modül için ilgili dokümantasyonun (prop/kontrat açıklamaları, kullanım örnekleri, JSDoc) mevcut ve güncel olup olmadığı kontrol edilmelidir. Dokümantasyon tek bir dev dosyada şişirilmemeli; takip kolaylığı ve SOLID'e uygunluk açısından her bileşenin kendine ait, modüler bir doküman dosyası (ör. `docs/components/<BilesenAdi>.md` veya bileşen klasörü içinde) olmalıdır.

## 7. Code Review İletişim ve Yorum Kuralları
- **Yapıcı ve Nezaketli Üslup:** Her code review sonrasında PR/kodun altına geliştiriciye yönelik nezaketli, yapıcı bir yorum eklenmelidir.
- **İsimle Hitap:** Geliştiricinin adı veya kullanıcı adı biliniyorsa doğrudan ismiyle hitap edilmelidir (ör. *"Merhaba Faruk,"* veya *"Eline sağlık İbrahim,"*).
- **Teknik Gerekçe:** Revize gerektiren her madde, yalnızca "değiştir" demek yerine nedenini ve önerilen çözümü içeren net **teknik açıklamalarla** yazılmalıdır.
- **Otomatik Review & Merge (Lead Engineer İncelemesi):** PR'lar `AGENTS.md` kalite, test ve güvenlik kontrollerinden geçtiğinde teknik yorum eklenerek tek inceleme sonrası merge edilebilir; ekstra 2 ayrı onay şartı aranmaz. Bloklayıcı sorun bulunmayan ve testleri geçen PR'lar otomatik olarak merge edilip yayınlanabilir.

## 8. Git ve Atomic Semantic Commit Kuralları
- **Atomic Commit Zorunluluğu:** Her mantıksal değişiklik (özellik, hata düzeltmesi, varlık/görsel ekleme, yönlendirme entegrasyonu, test paketi, dokümantasyon veya script/konfigürasyon) kendi bağımsız **atomic commit**'i olarak kaydedilmelidir. Alakasız veya farklı sorumluluklara ait değişiklikler tek bir commit içinde birleştirilmemelidir.
- **Görev Sonunda Otomatik Aşamalı Commit (Unutma!):** Bir görev, yeni özellik veya düzeltme tamamlandığında kullanıcı ayrıca hatırlatmadan, yapılan tüm işlemler mantıksal aşamalara bölünerek (`git add <dosyalar>` → `git commit`) **aşamalı atomic semantic commit**'ler halinde kaydedilmelidir; çalışma dizini tamamlanmış ama commit'lenmemiş değişikliklerle bırakılmamalıdır.
- **Semantic Commit (Conventional Commits) Formatı:** Tüm commit mesajları `<type>(<scope>): <açıklama>` standardına uymalıdır:
  - `feat`: Yeni özellik veya bileşen
  - `fix`: Hata düzeltmesi
  - `test`: Yeni test ekleme veya mevcut testleri güncelleme
  - `refactor`: Davranış değiştirmeyen kod iyileştirmesi
  - `docs`: Dokümantasyon ve kılavuz güncellemeleri
  - `chore`: Script, `.bat` komutları, build veya bakım işleri
  - `style`: Biçimlendirme / stil düzenlemeleri
- **Commit Öncesi Doğrulama:** Commit atılmadan önce `commands/run-test-all.bat --no-pause` (tip kontrolü ve tüm testler) çalıştırılarak hatasız geçtiği doğrulanmalıdır.

## 9. Onaylı UI & Etkileşim Desenleri (Approved UI & Interaction Patterns)
- **Tam Genişlikli Sonsuz Swipe + Scroll Marquee (`useInfiniteMarquee`):**
  - Yatay kaydırılabilir, dokunmatik swipe, trackpad scroll ve masaüstü mouse sürükle-kaydır (drag-to-swipe) destekli sonsuz vitrinlerde saf CSS `translateX` animasyonu yerine **`src/hooks/useInfiniteMarquee.ts`** hook'u kullanılmalıdır.
  - **3x Kopya & Çift Yönlü Kesintisiz Sarma:** Öğe listesi 3 özdeş kopya (`[0, 1, 2]`) halinde `overflow-x: auto` (gizli scrollbar) içine render edilir, başlangıçta ortadaki kopyaya (`setWidth`) konumlanır ve `< 0.5 * setWidth` veya `>= 1.5 * setWidth` sınırında sessizce `±setWidth` kaydırılarak her iki yönde sonsuz döngü sağlanır.
  - **Full-Bleed (`width: 100%`) Yerleşim:** Sayfanın solundan sağına tam genişlik gereken marquee/vitrin bölümleri `width: 100vw` hack'i kullanmak yerine üstteki `maxWidth` kapsayıcısının dışına çıkarılıp doğrudan `width: 100%` olarak yerleştirilir; yalnızca başlık ve kontrol satırı iç `maxWidth` ile hizalanır.
  - **Boşta Sıfır Yük & Erişilebilirlik:** Tek kopya genişliği yalnızca `ResizeObserver` ile ölçülür (`rAF` içinde layout ölçümü yapılmaz); `IntersectionObserver` ile ekran dışındayken `rAF` tamamen durdurulur; `prefers-reduced-motion: reduce`, hover, focus, drag, touch ve wheel anlarında otomatik kayma duraklatılır; sürükleme (> 6px) sonrası kazara link tıklaması bastırılır; klon kopyalara `aria-hidden="true"` ve `tabIndex={-1}` verilir.
- **Gerçek Light & Dark Demo Önizlemeleri:** Demo vitrin kartlarında sahte CSS/wireframe maketler yerine canlı demoların hem **Light** hem **Dark** modda alınmış yüksek çözünürlüklü (`2880×1800` Retina 16:10) gerçek ekran görüntüleri (`public/demos/<demo>-light.jpg` & `<demo>-dark.jpg`) tema durumuna (`isDark`) bağlı olarak kullanılmalıdır.
- **Ölçeklenebilir Demo & Seçilebilir Ekran/Blok Standardı:**
  - **Sıfır Eager Import:** Yeni demolar asla `src/App.tsx` veya root `src/index.ts` içine statik import edilmez. Yalnızca `src/core/registry/demoRoutes.ts` ve `src/features/demos/demoRegistry.ts` (lazy-loaded) kayıtlarına eklenir; böylece her demo kendi izole JS + CSS chunk'ına bölünür.
  - **Props-First (`View` + `Demo` Ayrımı):** Her demo ekranı ve alt bloğu, dışarıdan kendi API verisini `props` ile alabilecek şekilde (varsayılan olarak showcase mock verisine düşerek) tasarlanmalı; kendi sınıf önekine sahip izole CSS dosyalarıyla `npx truncgil-uxigl add screen:<id>` ve `block:<id>` seçici kurulumuna uyumlu olmalıdır.
  - **Görsel Lazy Loading:** Vitrin kartlarında yalnızca ilk görünür öncelikli kartlar eager, diğer tüm kartlar ve marquee klonları `loading="lazy" decoding="async"` ile yüklenmelidir.



