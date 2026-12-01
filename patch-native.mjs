// يضيف صلاحيات الكاميرا والإشعارات ورقم الإصدار للمشروعين Android و iOS
// الاستخدام: node scripts/patch-native.mjs [android|ios|all]
import fs from 'node:fs';
const target = process.argv[2] || 'all';

if ((target === 'android' || target === 'all') && fs.existsSync('android')) {
  const mf = 'android/app/src/main/AndroidManifest.xml';
  let x = fs.readFileSync(mf, 'utf8');
  for (const p of ['android.permission.INTERNET', 'android.permission.CAMERA', 'android.permission.POST_NOTIFICATIONS']) {
    if (!x.includes(`"${p}"`)) x = x.replace('<application', `<uses-permission android:name="${p}" />\n    <application`);
  }
  if (!x.includes('android.hardware.camera'))
    x = x.replace('<application', `<uses-feature android:name="android.hardware.camera" android:required="false" />\n    <application`);
  fs.writeFileSync(mf, x);
  const g = 'android/app/build.gradle';
  let b = fs.readFileSync(g, 'utf8');
  if (process.env.VERSION_CODE) b = b.replace(/versionCode\s+\d+/, `versionCode ${parseInt(process.env.VERSION_CODE, 10)}`);
  if (process.env.VERSION_NAME) b = b.replace(/versionName\s+"[^"]*"/, `versionName "${process.env.VERSION_NAME}"`);
  fs.writeFileSync(g, b);
  console.log('✓ Android patched');
}

if ((target === 'ios' || target === 'all') && fs.existsSync('ios')) {
  const pl = 'ios/App/App/Info.plist';
  let x = fs.readFileSync(pl, 'utf8');
  const keys = {
    NSCameraUsageDescription: 'يستخدم التطبيق الكاميرا لتصوير شاشات الأجهزة وتقارير الصيانة والتحقق.',
    NSPhotoLibraryUsageDescription: 'يستخدم التطبيق الصور لإرفاق تقارير الصيانة والأعطال والتحقق.',
    NSPhotoLibraryAddUsageDescription: 'يحفظ التطبيق التقارير والصور في مكتبة الصور عند طلبك.',
  };
  let add = '';
  for (const [k, v] of Object.entries(keys)) if (!x.includes(`<key>${k}</key>`)) add += `\t<key>${k}</key>\n\t<string>${v}</string>\n`;
  if (!x.includes('<key>ITSAppUsesNonExemptEncryption</key>')) add += `\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>\n`;
  const i = x.lastIndexOf('</dict>');
  x = x.slice(0, i) + add + x.slice(i);
  fs.writeFileSync(pl, x);
  console.log('✓ iOS patched');
}
