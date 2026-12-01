# CHEMISTRY LAB MANAGER – تطبيق Android و iOS

**مستشفى البكيرية العام – المختبر – قسم الكيمياء**
تصميم وإعداد: فني مختبر / فهد محمد الجبالي – Fahad Mohammed Aljebali

هذا المجلد هو مشروع تطبيق هاتف حقيقي (Capacitor) مبني على نفس تطبيق الويب.
يُنتج منه:

| المنصة | الناتج | ما تحتاجه |
|---|---|---|
| Android | ملف **APK** للتثبيت المباشر على أي هاتف | حساب GitHub مجاني فقط |
| Android – Google Play | ملف **AAB** موقّع | حساب مطوّر Google Play + مفتاح توقيع |
| iPhone / iPad | تطبيق ويب يُثبّت من Safari (PWA) | حساب GitHub مجاني فقط |
| iPhone / iPad – تطبيق أصلي | مشروع **Xcode** جاهز ثم IPA / TestFlight / App Store | جهاز Mac + حساب Apple Developer |

---

## محتويات المشروع

```
www/index.html            ← التطبيق كاملاً (نفس ملف HTML – عدّل هنا)
www/manifest.webmanifest  ← إعدادات التثبيت كتطبيق ويب
www/sw.js                 ← العمل بدون إنترنت (نسخة الويب)
www/icons/                ← أيقونات التطبيق
assets/                   ← أيقونة وشاشة البداية لتوليد أيقونات Android/iOS
capacitor.config.json     ← اسم التطبيق والمعرّف (appId)
scripts/                  ← نسخ المكتبات + إضافة صلاحيات الكاميرا والإشعارات
.github/workflows/        ← البناء التلقائي على GitHub (Android / iOS / Web)
```

---

## ١) تطبيق Android (ملف APK) – بدون برمجة وبدون تثبيت أي برنامج

1. أنشئ حساباً مجانياً على **github.com**.
2. اضغط **New repository** → اكتب الاسم `chem-lab-manager` → اختر **Private** → **Create repository**.
3. اضغط **uploading an existing file** واسحب **محتويات** هذا المجلد (وليس المجلد نفسه) ثم **Commit changes**.
   > ⚠️ مجلد `.github` مخفي في بعض الأجهزة. إن لم يظهر بعد الرفع: اضغط **Add file → Create new file**، اكتب الاسم
   > `.github/workflows/android.yml` والصق محتوى الملف من هذا المجلد، ثم احفظ. أو استخدم برنامج **GitHub Desktop** لرفع المجلد كاملاً.
4. افتح تبويب **Actions** ← اختر **Android – Build APK / AAB** ← **Run workflow** (أو سيبدأ تلقائياً بعد الرفع).
5. بعد 6–10 دقائق تظهر علامة ✅. افتح التشغيل وانزل إلى **Artifacts** ← نزّل **ChemLabManager-Android** (ملف zip يحتوي APK).
6. انقل ملف `ChemLabManager-v1.1.x.apk` للهاتف وافتحه ← اسمح بـ **التثبيت من مصادر غير معروفة** عند الطلب ← تثبيت.

كل تعديل ترفعه على `www/index.html` يُنتج نسخة APK جديدة تلقائياً برقم إصدار أعلى، وتُثبّت فوق القديمة مع الاحتفاظ بالبيانات.
(نسخ APK المبنية على GitHub موقّعة بمفتاح تجريبي يتغير بين التشغيلات أحياناً؛ للتحديث المضمون دون حذف التطبيق استخدم المفتاح الثابت في القسم ٢.)

## ٢) النشر على Google Play (ملف AAB موقّع)

1. أنشئ مفتاح توقيع مرة واحدة فقط على أي جهاز عليه Java (**احتفظ به وبكلمات المرور بأمان – فقدانه يمنع تحديث التطبيق**):
   ```bash
   keytool -genkeypair -v -keystore chemlab-release.jks -alias chemlab -keyalg RSA -keysize 2048 -validity 10000
   base64 -w0 chemlab-release.jks > keystore.txt      # على Mac: base64 -i chemlab-release.jks -o keystore.txt
   ```
2. في المستودع: **Settings → Secrets and variables → Actions → New repository secret** وأضف:
   - `ANDROID_KEYSTORE_BASE64` ← محتوى `keystore.txt`
   - `ANDROID_KEYSTORE_PASSWORD` ← كلمة مرور الملف
   - `ANDROID_KEY_ALIAS` ← `chemlab`
   - `ANDROID_KEY_PASSWORD` ← كلمة مرور المفتاح
3. شغّل البناء مرة أخرى ← سيحتوي الناتج أيضاً على `ChemLabManager-release-*.aab` و APK موقّع.
4. ارفع ملف AAB في **Google Play Console** (ويمكن النشر كـ "اختبار داخلي" لموظفي القسم فقط).

## ٣) iPhone / iPad – الطريقة السريعة (تطبيق ويب PWA، مجانية)

1. بعد رفع المشروع على GitHub: **Settings → Pages → Source: GitHub Actions**.
2. **Actions → Web (PWA) – GitHub Pages → Run workflow**. سيظهر رابط مثل `https://USERNAME.github.io/chem-lab-manager/`.
3. افتح الرابط في **Safari** على iPhone ← زر المشاركة ⬆️ ← **إضافة إلى الشاشة الرئيسية**.
4. يظهر التطبيق بأيقونته ويعمل بملء الشاشة وبدون إنترنت بعد أول فتح.

> ملاحظة: GitHub Pages للمستودعات **الخاصة** يتطلب خطة GitHub مدفوعة. في المستودع العام يكون **الكود** عاماً، لكن **بيانات المختبر لا تُرفع أبداً** – تبقى على كل جهاز. يمكن أيضاً رفع مجلد `www` على أي خادم https داخل المستشفى.

## ٤) iPhone / iPad – تطبيق أصلي (App Store / TestFlight)

Apple تشترط جهاز **Mac** عليه **Xcode** لتوقيع التطبيق:

```bash
npm install
npm run build
npm run ios:add          # ينشئ مجلد ios ويضيف صلاحيات الكاميرا والصور
npm run assets           # يولّد الأيقونات وشاشة البداية
npx cap sync ios
npx cap open ios         # يفتح Xcode
```
في Xcode: اختر **App → Signing & Capabilities → Team** (حساب Apple الخاص بك) ← وصّل الـ iPhone ← ▶️ **Run**.
- بحساب Apple مجاني: يعمل التطبيق على جهازك لمدة 7 أيام ثم يُعاد تثبيته.
- بعضوية **Apple Developer Program** (اشتراك سنوي): **Product → Archive** ← رفع إلى **TestFlight** لتوزيعه على موظفي القسم، أو النشر في App Store، أو التوزيع الداخلي عبر Apple Business Manager حسب سياسة المستشفى.

يمكنك أيضاً تشغيل **Actions → iOS – Build Xcode project** للتأكد أن المشروع يُبنى بنجاح على Mac سحابي؛ الناتج مشروع Xcode ونسخة للمحاكي (غير موقّعة).

## ٥) البناء على جهازك (للمطورين)

```bash
npm install && npm run build
npm run android:add && npm run assets && npx cap sync android
npx cap open android      # Android Studio ← Build → Build APK(s)
```
بعد أي تعديل على `www/index.html`: `npm run sync`.

---

## ما الذي يعمل داخل تطبيق الهاتف

- **الكاميرا**: تصوير الأعطال والصيانة وشاشات الأجهزة (Validation) – يطلب الإذن عند أول استخدام.
- **التقارير**: Excel و CSV و **PDF** تُحفظ وتُفتح نافذة المشاركة (حفظ في الملفات، واتساب، البريد...). مكتبات Excel/PDF مضمّنة وتعمل بدون إنترنت.
- **الإشعارات**: من **الإعدادات → تفعيل الإشعارات**: تنبيه فوري بالتنبيهات الجديدة عند فتح التطبيق + **ملخص يومي الساعة 7:30 صباحاً**.
- **زر الرجوع** في Android: يغلق النوافذ ثم يرجع للصفحة السابقة ثم يخرج.
- **OCR** (قراءة النصوص من الصور) يحتاج إنترنت أول مرة لتحميل المحرك.

## ⚠️ ملاحظات مهمة

- **البيانات محفوظة داخل كل جهاز** (لا توجد مزامنة بين الأجهزة في هذا الإصدار). صدّر **نسخة احتياطية** دورياً من الإعدادات، واستعدها على جهاز آخر عند الحاجة.
  المزامنة الفورية بين جميع موظفي القسم تحتاج خادماً مركزياً (مثل Supabase) – مرحلة قادمة.
- حذف التطبيق من الهاتف **يحذف بياناته** – صدّر نسخة احتياطية أولاً.
- غيّر كلمات مرور الحسابات التجريبية فور أول دخول (admin / inventory / viewer).
- لتغيير معرّف التطبيق قبل النشر في المتاجر عدّل `appId` في `capacitor.config.json` (لا تغيّره بعد النشر).
- أسماء وشعارات Roche و Beckman Coulter و Sebia و Tosoh علامات تجارية لأصحابها وتُستخدم للتعريف فقط.
- استشر قسم تقنية المعلومات بالمستشفى قبل التوزيع الرسمي (سياسة الأجهزة وأمن المعلومات).
