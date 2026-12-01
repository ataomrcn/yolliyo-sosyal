# Yolliyo post ve story sistemi

Bu dosya, 2 günde bir çalışan otomatik görevin talimatıdır. Her çalışma sıfırdan başlar, gereken her şey burada.

## Hesaplar ve kimlikler

- Instagram: @yolliyocomtr (İşletme hesabı), Buffer üzerinden.
- Buffer organizasyonu: "My organization" `6b0ee028505c8348bec7398f`
- Buffer Instagram kanalı: `6b0ee0518541f09ecb0a0c5c`
- İçerik takvimi (Sheets): https://claude.ai/artifact/D7eTxnBkrHJ6xwxpayEDvv
  - workbook node `9649c074-0e01`, proje id `621b370f-6039-40c4-966e-db49fbca324f`, engine `workbook`, sayfa `Takvim`.
  - Sütunlar: A Tarih | B Tür (Post/Story) | C Başlık / hook | D Tema | E Panel ekranı | F Not | G Durum.
  - Durum: Planlandı → Tasarlandı → Buffer'da → Yayında.
- Panel kodu (salt okunur): GitHub `ataomrcn/yolliyo`, ekranlar `src/app/(dashboard)/panel/`, bileşenler `src/components/dashboard/`, tasarım kuralları `DESIGN.md` ve `PRODUCT.md`.
- Görsel deposu: GitHub `ataomrcn/yolliyo-sosyal` (herkese açık). Buffer görseli buradan çeker:
  `https://raw.githubusercontent.com/ataomrcn/yolliyo-sosyal/main/<YYYY-MM>/<dosya>.png`

## Her çalışmada yapılacaklar

1. Takvimi oku (`readCells` Takvim A1:G60). Bugünden sonraki, Durum'u "Planlandı" olan **ilk Post satırını ve ilk Story satırını** seç. Bunlar yoksa takvimin sonuna aynı düzende (çift günler post, tek günler story) yeni 14 günlük satırlar ekle ve onları kullan.
2. Her biri için panel kodunda ilgili ekranı oku. Görseldeki etiketler, durum adları ve kart yapısı koddakiyle aynı olsun.
3. Tasarla: `kaynak/<YYYY-MM>/<YYYY-MM-DD>_<post|story>_<kisa-ad>.html`. Başlangıç noktası `sablonlar/` altındaki iki örnek. Aynı dil, ama aynı düzen değil: her görsel kendi konusuna göre kurulur.
4. Render: `npm i` (bir kez), ardından `node araclar/render.js <html dosyaları>`. Çıktıyı Read ile aç ve kontrol et: taşma, kırpılma, Türkçe karakter, okunabilirlik, güvenli alan. Sorun varsa düzelt, tekrar render et.
5. Commit + push (`main`). Sonra raw URL'nin çalıştığını Buffer'a vererek doğrula.
6. Buffer'a **taslak** olarak koy (`create_post`, `saveToDraft: true`, `schedulingType: automatic`, `mode: customScheduled`, `dueAt` = takvimdeki gün 11:00, `+03:00`):
   - Post: `metadata.instagram {type:"post", shouldShareToFeed:true}`, açıklama metni, görsel altText.
   - Story: `metadata.instagram {type:"story", shouldShareToFeed:false}`, metin yok, görsel altText.
   - Asla `saveToDraft` olmadan, asla `shareNow` ile paylaşma. Yayın kararı Ömürcan'ın.
7. Takvimde ilgili satırların Durum'unu "Buffer'da" yap.
8. Ömürcan'a kısa bir mesaj: hangi günler hazırlandı, başlıklar, Buffer'da onaylaması gerektiği, varsa [doğrula] notları.

## İçerik kuralları

- Dil: Türkçe, "sen" diliyle. "Siz" yok.
- İçerik %100 Yolliyo'nun işine bağlı: panel, operasyon, bilgilendirme.
- Pazaryeri ve platform adı yok (Trendyol, Shopify, ikas vb.).
- Uydurma rakam yok. İddialar sadece yolliyo.com, panel kodu ve Ömürcan'ın söyledikleriyle sınırlı. Emin olunmayan bir şey varsa yazma, mesajda [doğrula] diye sor.
- Görsellerde gerçek müşteri adı, adresi, telefonu, sipariş tutarı yok. Örnek veri kullan ve görselde "Örnek görünüm" etiketi bulunsun. Açıklamada "(Görseldeki veriler örnek görünümdür.)" satırı olsun.
- Farkımız: aramayı bir insan yapar, yapay zekâ ya da toplu WhatsApp değil. Panel yapay zekâyı sadece adres önerisinde kullanır.
- Operasyon gerçekleri (koddan doğrulanmış): adres etiketleri Eksik Adres / Kontrol Gerekli / Kargolanabilir / Elle Onaylı; güven puanı yüksek/orta/düşük; gerektiğinde ekip arar; iadede hemen aranır; kargo her gün termin süresi içinde çıkar; kurulum ücretsiz, depo masrafı yok.
- Post açıklaması: ilk satır başlıkla aynı; 3-5 kısa paragraf; son paragrafta "Bir e-ticaret markasıysan … profildeki linkten formu doldur, seni arayalım."; en fazla 5 hashtag (#eticaret #fulfillment #kargo #eticaretmarkası #yolliyo).
- Story'de anket ya da link çıkartması gerekiyorsa görsele çıkartma için boş alan bırak. Buffer çıkartmalı story'leri telefona bildirim olarak gönderir, Ömürcan elle ekler. Mesajında bunu belirt.

## Görsel dil (panelin DESIGN.md'si)

- Boyut: post 1080×1440 (3:4), story 1080×1920. Story güvenli alanı üstte 260, altta 340 piksel boş.
- Renkler: arka plan #0A0908, kart #151311, kenarlık #292623, yazı #F8F8F7, ikincil yazı #A7A3A0, muted #252220.
- Tek vurgu rengi amber #FFB400. Başarı #34D399, hata/uyarı rose #FB7185.
- Arka planda %4,5 beyaz 72 px ızgara ve sağ üstte hafif amber ışık (şablonlardaki gibi).
- Yazı: Inter (başlıklar 800-900, sıkı harf aralığı), sayılar ve sipariş no Geist Mono.
- Başlıkta noktalama yok, bir kelime grubu amber.
- Sağ üstte "yolliyo." logotipi (nokta amber), sol üstte "Yolliyo panelinden" rozeti.
- Yasak: bej/kağıt arka plan, kutu ya da kamyon çizimi, ucuz SaaS görünümü, eski altın #CFA31F.
