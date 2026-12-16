# Tasarım

Kitle: Şehinşah dinleyicileri, çoğunlukla telefondan. Ton: karanlık, sade, görsele yer veren.

Yön: Entropi dünyası. Yeşil siyah zemin, krem yazı, yeşil yalnızca eylem ve vurguda. Görsel yükü albüm kapakları ve düşen figür taşır. Parlama, gradyan, yuvarlak köşe yok.

| Rol | Değer |
|---|---|
| Zemin | #09100C |
| Yüzey | #0F1913 |
| Çizgi | #213028 |
| Yazı | #ECEBE0 |
| İkincil yazı | #94A498 |
| Vurgu | #45CD74 (üstündeki yazı #09100C) |

Yazı: Anton yalnızca isim ve sayfa başlıklarında (en çok 6rem, ana sayfadaki isim hariç). Barlow Condensed ara başlık, menü ve düğmelerde. Barlow gövde metninde, 17px.

Aralık 8px katları. Kenar boşluğu 16 / 32 / 56px.

Hareket: 220ms etkileşim, yaklaşık 1,2s sayfa perdesi, expo.out. Kelimeler yükselir (başlık harfleri alttan gelir), beden düşer (figür). Perde: isim harfleri yükselip çıkar, yeşil bant yukarı toplanır. Görseller animasyonsuz, doğrudan görünür; düğmeler imlece hafif yaklaşır, başlık çubuğu aşağı kaydırırken saklanır. Paragraflara kayma animasyonu yok. prefers-reduced-motion hepsini kapatır.

Sayfalar: ana sayfa (isim, son yayın, albümler, sıradaki konser, Instagram), /muzik, /konserler, /magaza, /hakkinda.
