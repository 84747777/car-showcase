# معرض السيارات — car-showcase

موقع سيارات مستعملة بالعربية (RTL): 12 سيارة، لائحة فيها بحث وفلترة وترتيب، مفضلة ومقارنة بين جوج سيارات، وصفحة تفاصيل لكل سيارة فيها معرض صور بثلاث زوايا وزر واتساب. HTML و CSS و JavaScript فقط، بلا أي مكتبة خارجية.

**النسخة المباشرة:** https://84747777.github.io/car-showcase/

![لائحة السيارات](preview-desktop.jpg)

## المميزات

- **بيانات منفصلة:** كل السيارات ف`data/cars.json`، ماشي مكتوبة فـHTML.
- **بحث وفلترة:** بحث بالكلمة (عربية أو لاتينية)، الماركة، المدينة، مدى الثمن، مدى السنة، وترتيب (الأحدث، الأرخص، الأغلى، أقل كيلومتراج).
- **صفحة تفاصيل لكل سيارة:** معرض 3 صور يتقلب بالسوايب فالتيليفون (scroll-snap) وبنقاط تحت الصور، كل المواصفات، وصف قصير، وزر واتساب.
- **زر واتساب** كيتولد من رقم واحد فـ`data/cars.json` (`site.whatsapp`)، والرسالة كتحمل اسم السيارة والثمن ورابط الصفحة.
- **التصميم:** داكن، RTL، responsive من 360px حتى 1440px، بلا scroll أفقي.
- **المفضلة:** زر قلب فكل بطاقة، كيتسجل فـ`localStorage`، وصفحة `favorites.html` فيها السيارات المحفوظة، وفلتر «المفضلة فقط» فاللائحة.
- **المقارنة:** تختار جوج سيارات (زر «قارن»)، وشريط فأسفل الشاشة كيوريك الاختيار، وصفحة `compare.html` فيها جدول جنب لجنب — المواصفات اللي كتختلف ملوّنة، والأرخص كيتعلم بـ«أرخص».
- **المشاركة:** زر «شارك» فصفحة السيارة كيستعمل Web Share API فالتيليفون، وإلا ما كانش كينسخ الرابط مع تنبيه.
- **الحالات:** هيكل تحميل (skeleton) قبل ما توصل البيانات، حالة «ما كاين حتى نتيجة» مع زر مسح الفلاتر، وحالة خطأ إلا ما تحمّلش `cars.json`.
- **SEO:** عنوان ووصف لكل صفحة سيارة كيتولدو من البيانات، Open Graph وTwitter Card، canonical، بيانات منظمة (schema.org/Car)، `sitemap.xml` و`robots.txt`.
- **الوصولية:** `aria-label` و`aria-pressed` على أزرار المفضلة والمقارنة، تنقل بلوحة المفاتيح فالمعرض (الأسهم)، `:focus-visible` واضح، `aria-live` على عدد النتائج والتنبيهات، وتباين ألوان كافي.
- **الأداء:** الصور مضغوطة (كل صورة أقل من 100 كيلوبايت، 800×533)، والبطاقات كتحمل الصور بـ`loading="lazy"`.

## التشغيل محلياً

لازم سيرفر محلي حيت الصفحة كتقرا `cars.json` بـ`fetch`:

```bash
python3 -m http.server 8000
# ومن بعد: http://localhost:8000
```

## الملفات

| الملف | الدور |
| --- | --- |
| `index.html` | صفحة اللائحة (البحث، الفلاتر، الشبكة) |
| `car.html` | صفحة التفاصيل (`car.html?id=<id>`) |
| `css/style.css` | كل التنسيق والألوان والاستجابة |
| `js/app.js` | أدوات مشتركة: تحميل البيانات، تنسيق الثمن، بناء البطاقة، رابط واتساب |
| `js/list.js` | البحث والفلترة والترتيب ومزامنة الفلاتر مع الرابط |
| `js/car.js` | صفحة التفاصيل ومعرض الصور والسيارات القريبة وSEO |
| `favorites.html` + `js/favorites.js` | صفحة المفضلة (من `localStorage`) |
| `compare.html` + `js/compare.js` | صفحة المقارنة بين جوج سيارات |
| `sitemap.xml` / `robots.txt` | خريطة الموقع وقواعد الزحف |
| `data/cars.json` | كل بيانات السيارات + إعدادات الموقع (رقم واتساب، الرابط) |
| `cars/<slug>/1.jpg` `2.jpg` `3.jpg` | صور كل سيارة: من الأمام، من الخلف، الداخل |

## رقم واتساب

الرقم فمكان واحد: `data/cars.json` →

```json
"site": { "name": "معرض السيارات", "whatsapp": "+212706351848", "url": "https://84747777.github.io/car-showcase/" }
```

هاد الرقم هو رقم صاحب المعرض (بصيغة دولية). كافي تبدلو فهاد الملف وكيبان التغيير فكل أزرار واتساب، بلا ما تمس شي ملف آخر.

## زيادة سيارة

1. زيد مجلد `cars/<slug>/` فيه `1.jpg` و`2.jpg` و`3.jpg` (نسبة 3:2، 800×533).
2. زيد كائن فـ`data/cars.json` بنفس الحقول:

```json
{
  "id": "slug",
  "brand": "الماركة", "brandKey": "brand latin",
  "model": "الموديل", "modelKey": "model latin",
  "year": 2020, "engine": "1.5", "power": 110,
  "gearbox": "يدوي", "fuel": "بنزين",
  "km": 90000, "city": "أكادير", "price": 120000,
  "color": "أبيض", "doors": 5, "seats": 5,
  "description": "وصف قصير",
  "features": ["مكيف", "شاشة لمس"],
  "images": [
    {"src": "cars/slug/1.jpg", "view": "من الأمام", "credit": {"author": "...", "license": "CC BY-SA 4.0", "licenseUrl": "...", "page": "..."}},
    {"src": "cars/slug/2.jpg", "view": "من الخلف", "credit": {...}},
    {"src": "cars/slug/3.jpg", "view": "الداخل", "credit": {...}}
  ]
}
```

الفلترة والبحث كيتحدثو بوحدهم من `cars.json`. `brandKey` و`modelKey` كيخلّيو البحث كيخدم بالحروف اللاتينية حتى إلا كانت الواجهة بالعربية.

## مصادر الصور والرخص

كل الصور من [Wikimedia Commons](https://commons.wikimedia.org/)، برخص حرة (CC BY 4.0 وCC BY-SA 4.0). الصور مقصوصة على نسبة 3:2 ومصغّرة لـ800×533 ومضغوطة، وهادشي تغيير على الأصل. كل صورة محمّلة فالمستودع، بلا hotlink.

| فولكسفاغن غولف 8 (2020) | من الأمام | `cars/golf-8/1.jpg` | Mathieu BROSSAIS | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Volkswagen_Golf_VIII_-_Life_1st_-_Avant.jpg) |
| فولكسفاغن غولف 8 (2020) | من الخلف | `cars/golf-8/2.jpg` | Thomas doerfer | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:VW_Golf_VIII_Life_1.5_TSI_Heck.jpg) |
| فولكسفاغن غولف 8 (2020) | الداخل | `cars/golf-8/3.jpg` | Mathieu BROSSAIS | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Volkswagen_Golf_VIII_-_Life_1st_-_Int%C3%A9rieur.jpg) |
| رينو كليو 5 (2019) | من الأمام | `cars/clio-5/1.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2019_Renault_Clio_Iconic_TCE_1.0_Front.jpg) |
| رينو كليو 5 (2019) | من الخلف | `cars/clio-5/2.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2019_Renault_Clio_Iconic_TCE_1.0_Rear.jpg) |
| رينو كليو 5 (2019) | الداخل | `cars/clio-5/3.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2019_Renault_Clio_Iconic_TCe_100_Interior.jpg) |
| داسيا داستر 2 (2021) | من الأمام | `cars/duster-2/1.jpg` | (G)jabz | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Dacia_Duster_Mk2_-_Front_View.jpg) |
| داسيا داستر 2 (2021) | من الخلف | `cars/duster-2/2.jpg` | (G)jabz | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Dacia_Duster_Mk2_-_Rear_View.jpg) |
| داسيا داستر 2 (2021) | الداخل | `cars/duster-2/3.jpg` | (G)jabz | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Dacia_Duster_Mk2_-_Interior_View.jpg) |
| كيا بيكانتو (2018) | من الأمام | `cars/picanto/1.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2017_Kia_Picanto_GT-Line_S_1.2_Front.jpg) |
| كيا بيكانتو (2018) | من الخلف | `cars/picanto/2.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2017_Kia_Picanto_GT-Line_S_1.2_Rear.jpg) |
| كيا بيكانتو (2018) | الداخل | `cars/picanto/3.jpg` | Areaseven | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2018_Kia_Picanto_GT-Line_S_-_Interior_1.jpg) |
| سيتروين C3 (2019) | من الأمام | `cars/c3/1.jpg` | Tokumeigakarinoaoshima | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Citro%C3%ABn_C3_SHINE_(ABA-B6HN01)_front.jpg) |
| سيتروين C3 (2019) | من الخلف | `cars/c3/2.jpg` | Tokumeigakarinoaoshima | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Citro%C3%ABn_C3_SHINE_(ABA-B6HN01)_rear.jpg) |
| سيتروين C3 (2019) | الداخل | `cars/c3/3.jpg` | Tokumeigakarinoaoshima | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Citro%C3%ABn_C3_SHINE_(ABA-B6HN01)_interior.jpg) |
| بيجو 208 (2020) | من الأمام | `cars/208/1.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2019_Peugeot_208_GT_Line_PureTech_Automatic_1.2_Front.jpg) |
| بيجو 208 (2020) | من الخلف | `cars/208/2.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2019_Peugeot_208_GT_Line_PureTech_Automatic_1.2_Rear.jpg) |
| بيجو 208 (2020) | الداخل | `cars/208/3.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2019_Peugeot_208_GT_Line_PureTech_Automatic_1.2_Interior.jpg) |
| رينو ميغان 4 (2018) | من الأمام | `cars/megane-4/1.jpg` | Tokumeigakarinoaoshima | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Renault_MEGANE_GT_Line_(ABA-BBH5F)_front.jpg) |
| رينو ميغان 4 (2018) | من الخلف | `cars/megane-4/2.jpg` | Tokumeigakarinoaoshima | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Renault_MEGANE_GT_Line_(ABA-BBH5F)_rear.jpg) |
| رينو ميغان 4 (2018) | الداخل | `cars/megane-4/3.jpg` | Ryanbp08 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Interieur_Megane_IV_Intens.jpg) |

| فولكسفاغن بولو 6 (2018) | من الأمام | `cars/polo-6/1.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2018_Volkswagen_Polo_SE_1.0_Front.jpg) |
| فولكسفاغن بولو 6 (2018) | من الخلف | `cars/polo-6/2.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2018_Volkswagen_Polo_SE_1.0_Rear.jpg) |
| فولكسفاغن بولو 6 (2018) | الداخل | `cars/polo-6/3.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2018_Volkswagen_Polo_SE_TSi_BlueMotion_1.0_Interior.jpg) |
| شكودا فابيا 3 (2018) | من الأمام | `cars/fabia-3/1.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2018_Skoda_Fabia_facelift_1.0_Front.jpg) |
| شكودا فابيا 3 (2018) | من الخلف | `cars/fabia-3/2.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2018_Skoda_Fabia_facelift_1.0_Rear.jpg) |
| شكودا فابيا 3 (2018) | الداخل | `cars/fabia-3/3.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2018_Skoda_Fabia_facelift_Interior.jpg) |
| أوبل كورسا E (2016) | من الأمام | `cars/corsa-e/1.jpg` | Mr.choppers | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2016_Opel_Corsa_1.4_5-door_in_Argon_Silver,_front_left.jpg) |
| أوبل كورسا E (2016) | من الخلف | `cars/corsa-e/2.jpg` | Mr.choppers | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2016_Opel_Corsa_1.4_5-door_in_Argon_Silver,_rear_left.jpg) |
| أوبل كورسا E (2016) | الداخل | `cars/corsa-e/3.jpg` | KarleHorn | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Opel_Corsa_E_Innenraum.JPG) |
| شكودا أوكتافيا 4 (2021) | من الأمام | `cars/octavia-4/1.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2021_Skoda_Octavia_SE_First_Edition_TSi_e-TEC_SA_1.0_Front.jpg) |
| شكودا أوكتافيا 4 (2021) | من الخلف | `cars/octavia-4/2.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2021_Skoda_Octavia_SE_First_Edition_TSi_e-TEC_SA_1.0_Rear.jpg) |
| شكودا أوكتافيا 4 (2021) | الداخل | `cars/octavia-4/3.jpg` | Mike-fiesta | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:Skoda_Octavia_IV_interior.jpg) |
| كيا سبورتاج 4 (2016) | من الأمام | `cars/sportage-4/1.jpg` | Areaseven | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2016_Kia_Sportage_-_Front_1.JPG) |
| كيا سبورتاج 4 (2016) | من الخلف | `cars/sportage-4/2.jpg` | Areaseven | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2016_Kia_Sportage_-_Rear.JPG) |
| كيا سبورتاج 4 (2016) | الداخل | `cars/sportage-4/3.jpg` | Areaseven | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [صفحة الملف](https://commons.wikimedia.org/wiki/File:2016_Kia_Sportage_-_Interior_1.JPG) |

### ملاحظات على الصور

- الصور توضيحية للموديل، ماشي بالضرورة نفس السيارة المعروضة ولا نفس سنة الصنع ولا نفس التجهيز. هادشي مكتوب حتى فصفحة كل سيارة.
- رينو ميغان 4: صورتَي الخارج من تجهيز GT Line، والصورة الداخلية من تجهيز Intens (نفس الموديل، تجهيز مختلف).
- شكودا فابيا 3: صورة الداخل من نفس الجيل (فابيا 3 فيس-ليفت)، تجهيز مختلف على الصور الخارجية.
- شكودا أوكتافيا 4: صورة الداخل من تجهيز آخر (شاشة كبيرة) — نفس الموديل.
- كيا سبورتاج 4: الصور الخارجية تصوّرات من معرض بيع، فيها لوحة إعلانية صغيرة.
- كل صورة عندها الإسناد ديالها تحت المعرض فصفحة التفاصيل.
- عدد الموديلات اللي لقينا ليهم صورة داخلية برخصة حرة: **12 من 12**.

## لقطات

| الشاشة الكبيرة | التيليفون |
| --- | --- |
| ![لائحة السيارات](preview-desktop.jpg) | ![اللائحة فالتيليفون](preview-mobile.jpg) |
| ![صفحة التفاصيل](preview-detail.jpg) | ![التفاصيل فالتيليفون](preview-detail-mobile.jpg) |
| ![المقارنة](preview-compare.jpg) | ![المفضلة](preview-favorites.jpg) |

## SEO والوصولية

- كل صفحة سيارة فيها `<title>` و`meta description` كيتولدو من البيانات، `canonical`، Open Graph وTwitter Card، وبيانات منظمة `schema.org/Car` بالثمن بالدرهم.
- `sitemap.xml` فيه الصفحة الرئيسية و12 صفحة سيارة، و`robots.txt` كيشير ليه وكيمنع الزحف على صفحتي المفضلة والمقارنة (خاصين بالمستخدم).
- الأزرار كاملة عندها أسماء مقروءة، المعرض كيتقلب بالأسهم، والتركيز واضح بلوحة المفاتيح.

## ملاحظة

هاد الموقع نسخة تجريبية للعرض: البيانات (الأسعار، الكيلومتراج، المدن) تجريبية، وما كاين حتى بيع ولا وسيط.
