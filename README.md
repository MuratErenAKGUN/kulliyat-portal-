# Külliyat Eğitim & Oyun Portalı

Klasik cilt dokusunda tasarlanmış, **1.000 kavram ve lügat açıklaması** içeren çok modüllü çevrimdışı (offline-first) ve online düello destekli eğitim portalı.

## İçerdiği Modüller
1. **Risale Tabu:** 1.000 kavram, 3 zorluk seviyesi (Kolay / Orta / Zor) ve parantez içi lügat açıklamaları.
2. **Külliyat Lingo:** Lügat ipucuyla 5–7 harfli ıstılahları tahmin etme oyunu.
3. **Çengel Bulmaca (Tek Başına & Online Düello):** 9x9 otomatik bulmaca üreteci, Türkçe dokunmatik klavye ve 5 haneli oda koduyla arkadaşla canlı süre yarışı.
4. **Görsel Ezber Kartları:** Tematik SVG illüstrasyonlu hafıza kartları.
5. **Vecize Tamamlama:** Hakikat cümlelerindeki eksik kavramları yerleştirme.
6. **Lügat Eşleştirme:** Kavramlarla açıklamalarını eşleştirme.
7. **Hangi Eser, Hangi Mesele?:** Külliyat bilgi yarışması.
8. **Temsil & Hakikat:** Temsillerle işaret ettikleri hakikatleri eşleştirme.
9. **İktisat & Dijital Denge Kalkanı:** 30 dakikalık otomatik tefekkür uyarısı ve kitap mütalaa takibi.

## Yayın Notları
- **Sürüm:** Dosyaları değiştirdikten sonra `python3 surum_guncelle.py` çalıştırın; `sw.js` içindeki sürüm otomatik güncellenir ve kullanıcılara "Yeni sürüm hazır" bildirimi gider.
- **Firebase:** `database.rules.json` içeriğini Realtime Database → Kurallar sekmesine yapıştırın, yayınlamadan önce *Rules Playground*'da deneyin.
- **Aralıklı tekrar:** Görsel kartlar Leitner kutularıyla çalışır (1-3-7-16 gün); gün başına en fazla 10 yeni kart gelir.
