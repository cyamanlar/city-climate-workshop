# City and Climate Workshop

An open course that explains local government and climate work in Türkiye from zero. In English and Turkish.

*Kent ve İklim Atölyesi: belediyeciliği ve iklim çalışmalarını sıfırdan anlatan açık ders. [Türkçesi aşağıda](#kent-ve-iklim-atölyesi).*

**[Open the site / Siteyi aç](https://cyamanlar.github.io/city-climate-workshop/)**

© 2026 cyamanlar

> City and Climate Workshop is an independent and free resource made for education. It is not an official publication of any institution and has no official link to one. The content was prepared with the help of AI. The main laws (the Constitution, 5393, 5216, 5355, 5779, 2464, 1319, 2560 and 7552) were compared with the text on mevzuat.gov.tr on 26 December 2026. For other laws and regulations, secondary texts or texts with an unclear date were also used. No lawyer has read the course.

## For students

A bilingual site for high school and university students. The links below open the live site. To use it offline, download the repository and open `docs/index.html` in a browser.

| Chapter | Read | Slides | Game |
| --- | --- | --- | --- |
| 1. What is a city, who is the municipality? | [EN](https://cyamanlar.github.io/city-climate-workshop/en/chapter-1.html) | [EN](https://cyamanlar.github.io/city-climate-workshop/en/slides-1.html) | [Whose Door?](https://cyamanlar.github.io/city-climate-workshop/en/game-1.html) |
| 2. What does a municipality do, and who decides? | [EN](https://cyamanlar.github.io/city-climate-workshop/en/chapter-2.html) | [EN](https://cyamanlar.github.io/city-climate-workshop/en/slides-2.html) | [Call Centre 153](https://cyamanlar.github.io/city-climate-workshop/en/game-2.html) |
| 3. Where does a municipality's money come from? | [EN](https://cyamanlar.github.io/city-climate-workshop/en/chapter-3.html) | [EN](https://cyamanlar.github.io/city-climate-workshop/en/slides-3.html) | [Budget Master](https://cyamanlar.github.io/city-climate-workshop/en/game-3.html) |

Every page has a TR and EN button and a high school or university level. Each chapter has a 5-question pre-test and an 8-question final test. There is also a [glossary](https://cyamanlar.github.io/city-climate-workshop/en/glossary.html) and a [teachers' guide](https://cyamanlar.github.io/city-climate-workshop/en/teachers.html).

**Publish your own copy:** Settings > Pages > Deploy from a branch > `main` and `/docs`. On a free GitHub account, Pages works only for public repositories.

**Edit:** change the files in `ogrenci/`, then run `pip install markdown` and `python ogrenci/build.py`. Do not edit `docs/` by hand.

**Privacy:** no names, no cookies, no tracking. Test answers stay in the student's browser.

**Limits:** only the main laws were compared with the official text on 26 December 2026. No lawyer has read the course. Not yet tested with students. We suggest an expert reads it before classroom use. English texts are teaching summaries, not official translations of the laws.

---

# Kent ve İklim Atölyesi

Belediyeciliği ve iklim çalışmalarını sıfırdan anlatan açık ders. Türkçe ve İngilizce.

> Kent ve İklim Atölyesi, eğitim amaçlı hazırlanmış bağımsız ve ücretsiz bir kaynaktır. Hiçbir kurumun resmi yayını değildir, hiçbir kurumla resmi bağı yoktur. İçerik yapay zekâ desteğiyle hazırlandı. Başlıca kanunlar (Anayasa, 5393, 5216, 5355, 5779, 2464, 1319, 2560, 7552) 26 Aralık 2026'da mevzuat.gov.tr metniyle karşılaştırıldı. Öteki kanunlar ve yönetmelikler için ikincil ya da tarihi belirsiz metinler de kullanıldı. Bir hukukçu okumadı.

## Öğrenciler için

Lise ve üniversite öğrencileri için hazırlanmış site. Aşağıdaki bağlantılar çalışan siteyi açar. İnternetsiz kullanmak için depoyu indir ve `docs/index.html` dosyasını tarayıcıda aç.

| Bölüm | Oku | Sunum | Oyun |
| --- | --- | --- | --- |
| 1. Kent nedir, belediye kimdir? | [TR](https://cyamanlar.github.io/city-climate-workshop/tr/chapter-1.html) | [TR](https://cyamanlar.github.io/city-climate-workshop/tr/slides-1.html) | [Kimin Kapısı?](https://cyamanlar.github.io/city-climate-workshop/tr/game-1.html) |
| 2. Belediye ne yapar, kim karar verir? | [TR](https://cyamanlar.github.io/city-climate-workshop/tr/chapter-2.html) | [TR](https://cyamanlar.github.io/city-climate-workshop/tr/slides-2.html) | [Çağrı Merkezi 153](https://cyamanlar.github.io/city-climate-workshop/tr/game-2.html) |
| 3. Belediyenin parası nereden gelir? | [TR](https://cyamanlar.github.io/city-climate-workshop/tr/chapter-3.html) | [TR](https://cyamanlar.github.io/city-climate-workshop/tr/slides-3.html) | [Bütçe Ustası](https://cyamanlar.github.io/city-climate-workshop/tr/game-3.html) |

Her sayfanın üstünde TR ve EN düğmesi vardır. Lise ya da üniversite düzeyi seçilebilir. Her bölümde 5 soruluk ön test ve 8 soruluk son test bulunur. Ayrıca [sözlük](https://cyamanlar.github.io/city-climate-workshop/tr/glossary.html) ve [öğretmen kılavuzu](https://cyamanlar.github.io/city-climate-workshop/tr/teachers.html) vardır.

### Kendi kopyanı yayına alma

1. Kendi deponda **Settings > Pages** sayfasını aç.
2. **Source** için *Deploy from a branch* seç.
3. **Branch** için `main`, klasör için `/docs` seç ve **Save** düğmesine bas.
4. Birkaç dakika sonra adres `https://HESAP-ADIN.github.io/DEPO-ADIN/` olur.

Ücretsiz GitHub hesabında Pages yalnızca herkese açık depolarda çalışır.

### İçeriği değiştirme

`docs/` klasörü otomatik üretilir, elle değiştirme. Kaynaklar `ogrenci/` klasöründedir.

```
pip install markdown
python ogrenci/build.py
```

| Klasör | İçinde ne var? |
| --- | --- |
| `ogrenci/content/` | Bölüm metinleri, sözlük, öğretmen kılavuzu (tr ve en) |
| `ogrenci/slides/` | Türkçe slaytlar ve İngilizce çevirileri |
| `ogrenci/games/` | Üç oyun. İki dil aynı dosyada: `⟦Türkçe¦English⟧` |
| `ogrenci/quiz/` | Ön test ve son test soruları |
| `ogrenci/static/` | Stil, betik ve yazı tipleri |

Bir metni değiştirdiğinde iki dili birlikte güncelle. Çevirisi eksik slaytta derleme durur.

### Gizlilik

Site ad ya da e-posta istemez, çerez ve izleme kodu kullanmaz, veri göndermez. Test yanıtları yalnızca öğrencinin tarayıcısında durur.

### Bilinen sınırlar

- Öğrencilerle denenmedi. Öğrenmeyi artırdığını gösteren veri yoktur.
- Sınıfta kullanmadan önce bir uzmanın okuması önerilir.
- Kanunlar değişir. Maddeyi kaynak bağlantısından kontrol et.

---

## Copyright and licence / Telif hakkı ve lisans

**© 2026 cyamanlar.** cyamanlar is the copyright holder of the original texts, questions, slides, pictures and games in this repository. You may use them under the licences below if you give this name and the site address.

Bu depodaki özgün metin, soru, slayt, görsel ve oyunların telif hakkı sahibi cyamanlar'dır. Aşağıdaki lisanslarla, bu adı ve site adresini yazarak kullanabilirsin.

Texts and pictures / metin ve görseller: [CC BY 4.0](LICENSE-CONTENT.md). Code / kod: [MIT](LICENSE). Overpass font / yazı tipi: [SIL OFL](ogrenci/static/fonts/OFL.txt).

Suggested citation / önerilen atıf: cyamanlar (2026). City and Climate Workshop / Kent ve İklim Atölyesi, 1.1.5. https://cyamanlar.github.io/city-climate-workshop/
