# car-showcase

صفحة واحدة بالعربية (RTL) تعرض خمس سيارات فبطاقات، مبنية بـ HTML و CSS فقط، بلا أي مكتبة خارجية.

**النسخة المباشرة:** https://84747777.github.io/car-showcase/

![لقطة من الصفحة](preview-desktop.png)

## المميزات

- تصميم RTL كامل بالعربية.
- `CSS Grid` مع `auto-fit` باش البطاقات تتأقلم مع عرض الشاشة.
- responsive: عمود واحد فالتيليفون، وشبكة من 3 أعمدة فالشاشات الكبيرة.
- صور فوتوغرافية حقيقية، كلها بنفس النسبة (3:2) وبنفس الارتفاع مع `object-fit: cover`.
- تأثيرات hover، وألوان مختلفة لكل سيارة.
- `prefers-reduced-motion` محترم.

## التشغيل

ما كاين حتى إعداد. حل الملف مباشرة:

```bash
# من داخل المجلد
xdg-open index.html      # لينكس
# أو
python3 -m http.server 8000
# ومن بعد: http://localhost:8000
```

## الملفات

| الملف | الدور |
| --- | --- |
| `index.html` | بنية الصفحة والبطاقات |
| `style.css` | كل التنسيق والألوان والاستجابة |
| `cars/*.jpg` | صور السيارات (محمّلة فالمستودع، بلا hotlink) |
| `preview-desktop.png` | لقطة من الصفحة فالشاشة الكبيرة |
| `preview-mobile.png` | لقطة من الصفحة فشاشة التيليفون |

## مصادر الصور والرخص

كل الصور من [Wikimedia Commons](https://commons.wikimedia.org/)، برخص حرة. الصور مقصوصة على نسبة 3:2 ومصغّرة لـ 800×533 ومضغوطة (كل صورة أقل من 120 كيلوبايت)، وهادشي تغيير على الأصل.

| السيارة | الملف | المؤلف | الرخصة | صفحة الملف |
| --- | --- | --- | --- | --- |
| تويوتا كورولا (2019-2022) | `cars/corolla.jpg` | TTTNIS | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Commons](https://commons.wikimedia.org/wiki/File:2019-2022_Toyota_Corolla.jpg) |
| داسيا داستر II (2021) | `cars/duster.jpg` | Alexander Migl | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Dacia_Duster_II_Facelift_IAA_2021_1X7A0132.jpg) |
| هيونداي i10 (AC3, 2019) | `cars/i10.jpg` | Jakub CA | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Hyundai_i10_(AC3;_2019).jpg) |
| رينو كليو V (2019) | `cars/clio.jpg` | Vauxford | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:2019_Renault_Clio_Iconic_Front.jpg) |
| فولكسفاغن غولف 8 | `cars/golf.jpg` | Martin Willows | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Golf_8.jpg) |

ملاحظة على الموديلات: الصور هي أقرب موديل متوفر برخصة حرة، ماشي بالضرورة نفس سنة الصنع ونفس المحرك اللي مكتوبين فالبطاقة.

## التخصيص

- الألوان كاينة ف`--bg`, `--accent` وغيرها ف` :root` فملف `style.css`.
- زيادة سيارة: كوبي بطاقة `<article class="card">` وبدل الاسم والمواصفات، وحط الصورة ف`cars/`.
