# Pozisyon Atölyesi

Radyografi teknikerliği öğrencileri için pozisyonlama pratiği yapılan bir web uygulaması. Uygulamada 3D bir hasta ve tüp bulunur. Röntgen görüntüsü gerçek BT verisinden telefonda anlık olarak hesaplanır (DRR).

**Durum:** taslak. Şu an omuz bölgesi hazır: AP dış ve iç rotasyon, Grashey ve skapular Y. Pozisyonlama içeriğini henüz bir eğitmen kontrol etmedi.

Uygulama yalnızca eğitim amaçlıdır; tanı koymak ya da gerçek hastada çekim parametresi seçmek için kullanılmaz.

## Çalıştırma

Uygulama statik bir sitedir: `index.html` ve yanındaki dosyalardan oluşur. GitHub Pages üzerinden yayınlanır. Yerelde denemek için bu klasörü herhangi bir statik sunucuyla açabilirsiniz.

## Kaynaklar ve lisanslar

- **BT verisi (`ct/`):** Wasserthal J. ve ark., TotalSegmentator veri seti (Zenodo 10047263), CC BY 4.0. Veri kırpıldı, yeniden örneklendi ve 8 bite dönüştürüldü.
- **3D hasta modeli (`human/`):** Microsoft Rocketbox Avatar Library, MIT lisansı. Ayrıntı için `human/LICENSE.txt` dosyasına bakın.
- **Vücut çizimleri (`fig/body_*`):** Goran_tek-en, Wikimedia Commons, CC BY-SA 4.0. Çizimler değiştirildi.
- **İskelet çizimi (`fig/skel_*`):** Mikael Häggström'ün LadyofHats temelli çizimi, kamu malı. Ayrıntı için `fig/LICENSES.txt` dosyasına bakın.
- **three.js:** MIT lisansı.
- **IBM Plex yazı tipi:** OFL lisansı.
