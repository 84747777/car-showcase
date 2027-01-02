# معرض السيارات — car-showcase

موقع سيارات مستعملة بالعربية (RTL): 12 سيارة، لائحة فيها بحث وفلترة وترتيب، مفضلة ومقارنة بين جوج سيارات، صفحة تفاصيل لكل سيارة فيها معرض صور بثلاث زوايا وزر واتساب، أنيميشن فيراري كحلة، وكتالوغ منظم فيه 14 ماركة و99 موديل بالتفاصيل الداخلية. HTML و CSS و JavaScript فقط، بلا أي مكتبة خارجية.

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
- **أنيميشن فيراري كحلة:** مسرح فوق اللائحة فيه سيارة رياضية سوداء مرسومة بـSVG خالص (بلا صورة ولا فيديو)، كتدخل للشاشة وكتتحرك العجلات ديالها وكيبان ضوء الفرامل والخطوط ديال السرعة. CSS + شوية JavaScript (IntersectionObserver) وكيحترم `prefers-reduced-motion`.
- **كتالوغ الماركات والموديلات:** صفحة `catalog.html` فيها 14 ماركة و99 موديل منظمين ماركة ← نوع ← موديل، مع البحث والفلترة، وكل موديل فيه التفاصيل: المحرك، القوة، العزم، 0–100، السرعة القصوى، ناقل الحركة، نوع الدفع، المقاعد، الشاشة، سعة الصندوق ونوع الوقود.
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
| `catalog.html` + `js/catalog.js` | صفحة الكتالوغ (14 ماركة، 99 موديل، بحث وفلترة) |
| `js/stage.js` | تشغيل أنيميشن مسرح الفيراري منين كيبان فالشاشة |
| `data/cars.json` | كل بيانات السيارات + إعدادات الموقع (رقم واتساب، الرابط) |
| `data/catalog.json` | كتالوغ الماركات والأنواع والموديلات بالتفاصيل الداخلية |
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
| ![أنيميشن الفيراري](preview-stage.jpg) | ![الكتالوغ](preview-catalog.jpg) |

## كتالوغ الماركات والموديلات

`catalog.html` كتقرا `data/catalog.json`. البنية: ماركة ← نوع ← موديل.

```json
{
  "brands": [
    { "id": "ferrari", "name": "فيراري", "country": "إيطاليا",
      "types": [
        { "name": "رياضية", "models": [
          { "id": "ferrari-296-gtb", "name": "296 GTB", "years": "2021 – الآن", "type": "رياضية",
            "engine": "3.0 V6 توين توربو + محرك كهربائي", "power": "830 حصان",
            "torque": "740 نيوتن·متر", "accel": "2.9 ثانية", "top": "330 كم/س",
            "gearbox": "8 سرعات DCT", "drive": "خلفي", "seats": "2",
            "screen": "عداد رقمي + شاشة ركاب 8.8 بوصة", "boot": "201 لتر",
            "fuel": "هايبرد (بنزين + كهرباء)" } ] } ] } ]
}
```

- **المجموعة الحالية:** 14 ماركة (فيراري، لامبورغيني، بورش، بي إم دبليو، مرسيدس-بنز، أودي، تويوتا، نيسان، فولكس فاغن، رينو، داسيا، هيونداي، كيا، تيسلا) و99 موديل.
- **الأنواع:** رياضية، كوبيه، سيدان، هاتشباك، SUV، بيك أب، فان.
- **الزيادة:** زيد ماركة جديدة فـ`brands` (ولا موديل فماركة كاينة) بنفس المفاتيح، وكيبان أوتوماتيكياً فالصفحة والفلاتر. الصفحة ما كتحتاج حتى تعديل فالكود.
- **الأرقام:** حسب المواصفات الرسمية المعلنة، وكيختلفو حسب النسخة والسنة والسوق. هادي نسخة تجريبية، ماشي كتالوغ رسمي ديال الشركات.

## أنيميشن فيراري كحلة

فوق اللائحة فـ`index.html` كاين `<section class="stage">`: سيارة رياضية سوداء مرسومة بـSVG داخل الملف (بلا صورة ولا فيديو، بلا مكتبة)، والتنسيق فـ`css/style.css` تحت عنوان «مسرح الفيراري».

- كتدخل السيارة للشاشة أول مرة كيبان فيها القسم (`js/stage.js` كيزيد `.is-live` بـIntersectionObserver).
- العجلات كتدور، ضوء الفرامل كيضوي، خطوط السرعة والطريق كيتحركو.
- مع `prefers-reduced-motion: reduce` كيتوقف كلشي وكتبقى السيارة ثابتة.
- الرسم توضيحي ديالنا، ماشي صورة رسمية ديال فيراري، وهادا مكتوب تحت الأنيميشن فالصفحة.

## صور الكتالوغ والرخص

كل موديل فـ`catalog.html` عندو صورة من **ويكيميديا كومنز** (رخص حرة: CC BY-SA وCC BY وغيرها)، والرخصة واسم الملف والرابط كيبانو تحت كل موديل منين كتحل البطاقة.

- **96 موديل بصورة** من 99، و**3 موديلات بلا صورة** (فيراري Portofino M، مرسيدس EQE 350+، رينو Express Van): حطينا بلاصة أنيقة مكتوب فيها «بلا صورة» عوض صورة غالطة ولا مزيفة.
- اللائحة الكاملة ديال الصور والرخص فـ[`CREDITS.md`](CREDITS.md).
- الصور محمّلة بـ`loading="lazy"` وبعرض 480 بكسل (المجموع حوالي 5 ميغا)، باش ما تثقلش الصفحة فالتيليفون.
- الصورة كتوضّح الموديل، ماشي بالضرورة نفس النسخة ولا نفس اللون ولا نفس السنة.

## تأثيرات الحركة (مستوحاة من Magic UI، بـCSS خالص)

بلا React وبلا build، غير CSS وJavaScript عادي:

- **Aurora** خلفية الهيرو: تدرجات ملوّنة كتتحرك ببطء فـ60 ثانية، مقنّعة باش تذوب من الحواف، وكتوقف فالتيليفونات (بلور أخف بلا حركة).
- **نص متحرك**: لمعة ذهبية كتعدي على عنوان الصفحة الرئيسية وعنوان الكتالوغ.
- **بطاقات الكتالوغ**: ضوء خفيف كيتبع الفأرة، ظل ناعم، ورفعة 2 بكسل عند المرور (غير فالديڤايس اللي عندها فأرة).
- كلشي كيتوقف مع `prefers-reduced-motion: reduce`.

## SEO والوصولية

- كل صفحة سيارة فيها `<title>` و`meta description` كيتولدو من البيانات، `canonical`، Open Graph وTwitter Card، وبيانات منظمة `schema.org/Car` بالثمن بالدرهم.
- `sitemap.xml` فيه الصفحة الرئيسية وصفحة الكتالوغ و12 صفحة سيارة، و`robots.txt` كيشير ليه وكيمنع الزحف على صفحتي المفضلة والمقارنة (خاصين بالمستخدم).
- الأزرار كاملة عندها أسماء مقروءة، المعرض كيتقلب بالأسهم، والتركيز واضح بلوحة المفاتيح.

## ملاحظة

هاد الموقع نسخة تجريبية للعرض: البيانات (الأسعار، الكيلومتراج، المدن) تجريبية، وما كاين حتى بيع ولا وسيط.
