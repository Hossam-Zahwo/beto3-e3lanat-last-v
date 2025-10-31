# 🔧 استكشاف الأخطاء - Betoaelant Landing Page

## ⚠️ المشاكل الشائعة وحلولها

### 1. خطأ في تثبيت الإعتماديات

**المشكلة:**
```
npm error ERESOLVE could not resolve
peer react@"^16.8.0 || ^17.0.1 || ^18.0.0" from embla-carousel-react@8.3.0
```

**الحل:**
```bash
npm install --legacy-peer-deps
```

**السبب:** React 19 جديد ولا تزال بعض المكتبات لا تدعمه رسمياً.

### 2. خطأ "حدث خطأ ما"

**المشكلة:** ظهور رسالة خطأ مع أيقونة ⚠️

**الحل:**
1. تأكد من تثبيت جميع الإعتماديات
2. استخدم `npm run clean` لإعادة تثبيت كل شيء
3. تأكد من استخدام Node.js 18+

### 3. مشاكل في البناء (Build)

**المشكلة:**
```
Error: Cannot find module 'react-error-boundary'
```

**الحل:**
تم إزالة `react-error-boundary` واستبداله بـ Error Boundary مدمج في React 19.

### 4. مشاكل في التطوير المحلي

**المشكلة:** التطبيق لا يعمل على localhost:3000

**الحل:**
```bash
# إيقاف جميع عمليات Node.js
taskkill /f /im node.exe

# إعادة تشغيل
npm run dev
```

### 5. مشاكل في TypeScript

**المشكلة:**
```
Type 'ReactNode' is not assignable to type 'ReactElement'
```

**الحل:**
تم تحديث `tsconfig.json` لحل هذه المشاكل. إذا استمرت:
```bash
npm run clean
npm install --legacy-peer-deps
```

## 🚀 أوامر مفيدة

### تنظيف وإعادة تثبيت
```bash
# حذف كل شيء وإعادة تثبيت
npm run clean

# أو يدوياً
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### تشغيل التطبيق
```bash
# وضع التطوير
npm run dev

# معاينة البناء
npm run preview

# بناء للإنتاج
npm run build
```

### فحص الأخطاء
```bash
# فحص ESLint
npm run lint

# فحص TypeScript
npx tsc --noEmit
```

## 🔍 فحص المشاكل

### 1. فحص الإصدارات
```bash
node --version    # يجب أن يكون 18+
npm --version     # يجب أن يكون 8+
```

### 2. فحص المنافذ
```bash
# Windows
netstat -an | findstr :3000

# Linux/Mac
lsof -i :3000
```

### 3. فحص العمليات
```bash
# Windows
Get-Process | Where-Object {$_.ProcessName -like "*node*"}

# Linux/Mac
ps aux | grep node
```

## 📱 مشاكل PWA

### 1. Service Worker لا يعمل
- تأكد من تشغيل التطبيق على HTTPS أو localhost
- امسح cache المتصفح
- أعد تحميل الصفحة

### 2. لا يمكن تثبيت التطبيق
- تأكد من وجود `manifest.json`
- تأكد من تسجيل Service Worker
- امسح cache المتصفح

## 🌐 مشاكل الشبكة

### 1. CORS Errors
- تأكد من إعدادات Vite
- تأكد من إعدادات الخادم

### 2. مشاكل في API Calls
- تأكد من صحة URLs
- تأكد من إعدادات React Query

## 💾 مشاكل الذاكرة

### 1. استهلاك ذاكرة عالي
```bash
# إعادة تشغيل التطبيق
npm run dev

# أو إعادة تشغيل النظام
```

### 2. بطء في الأداء
- تأكد من عدم وجود memory leaks
- استخدم React DevTools لفحص المكونات

## 📞 الحصول على المساعدة

إذا لم تحل المشكلة:

1. تحقق من [Issues](https://github.com/your-repo/issues)
2. ابحث في [Stack Overflow](https://stackoverflow.com)
3. راجع [React 19 Migration Guide](https://react.dev/blog/2024/02/15/react-labs-what-we-have-been-working-on-february-2024)

## 🔄 تحديث المشروع

```bash
# تحديث الإعتماديات
npm update

# تحديث React 19
npm install react@latest react-dom@latest --legacy-peer-deps
```

## 📝 سجل التغييرات

- **v1.0.0**: تحديث إلى React 19
- **v1.0.1**: إصلاح مشاكل التوافق
- **v1.0.2**: إضافة Error Boundary مدمج

