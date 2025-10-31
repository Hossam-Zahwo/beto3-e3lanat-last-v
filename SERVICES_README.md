# دليل استخدام مكونات الخدمات الجديدة

## نظرة عامة
تم إنشاء مجموعة من المكونات الجديدة لتوفير قسم خدمة "المحاسبة والمراجعة والخدمات الضريبية" مع نظام فورمات متكامل.

## المكونات المنشأة

### 1. ServiceSection.jsx
**الموقع:** `src/components/ServiceSection.jsx`

**الوصف:** مكون يعرض قسم المحاسبة والمراجعة والخدمات الضريبية مع تصميم جذاب.

**المميزات:**
- عنوان رئيسي "المحاسبة والمراجعة والخدمات الضريبية"
- نص وصفي شامل عن مكتب NAS
- عرض بصري للخدمات الثلاث الرئيسية مع أيقونات
- تصميم responsive باستخدام Tailwind CSS

**الاستخدام:**
```jsx
import ServiceSection from './components/ServiceSection';

// في الصفحة الرئيسية
<ServiceSection />
```

### 2. ServiceSelector.jsx
**الموقع:** `src/components/ServiceSelector.jsx`

**الوصف:** مكون يسمح للمستخدمين باختيار الخدمات المطلوبة مع عرض الفورمات المناسبة.

**المميزات:**
- تشيك بوكس لاختيار الخدمات
- عرض الفورمات عند اختيار الخدمة
- دعم اختيار متعدد للخدمات
- رسائل توجيهية للمستخدم

**الخدمات المتاحة:**
- المحاسبة والمراجعة والخدمات الضريبية
- إدارة حسابات أمازون

**الاستخدام:**
```jsx
import ServiceSelector from './components/ServiceSelector';

// في الصفحة
<ServiceSelector />
```

### 3. AccountingForm.jsx
**الموقع:** `src/components/forms/AccountingForm.jsx`

**الوصف:** فورم مخصص لطلب خدمات المحاسبة والمراجعة.

**الحقول:**
- اسم الشركة (مطلوب)
- اسم الممثل (مطلوب)
- البريد الإلكتروني (مطلوب)
- رقم الهاتف (مطلوب)
- وصف مختصر للاحتياج (مطلوب)

**المميزات:**
- تحقق من صحة البيانات
- رسالة نجاح بعد الإرسال
- تسجيل البيانات في console.log
- تصميم responsive

### 4. AmazonForm.jsx
**الموقع:** `src/components/forms/AmazonForm.jsx`

**الوصف:** فورم مخصص لطلب خدمات إدارة حسابات أمازون.

**الحقول:**
- اسم البائع (مطلوب)
- اسم المتجر (مطلوب)
- البريد الإلكتروني (مطلوب)
- رقم الهاتف (مطلوب)
- نوع الخدمة المطلوبة (مطلوب)

**أنواع الخدمات:**
- إدارة قوائم المنتجات
- إدارة الإعلانات
- تحسين المتجر
- خدمة شاملة

## بيانات الكارووسل المحدثة

تم تحديث ملف `src/data/carouselData.js` ليشمل:

### carouselData
- 6 شرائح محدثة مع محتوى محسن
- تركيز على خدمات مكتب NAS
- ألوان وتدرجات محسنة

### servicesData
- بيانات محدثة للخدمات
- وصف شامل لخدمات المحاسبة
- ميزات مفصلة لكل خدمة

## التصليحات

### CursorTrail.tsx
تم تصليح لون الكرات من الأصفر-البرتقالي إلى الأصفر النقي:
```tsx
// قبل
from-yellow-400 to-orange-400

// بعد
from-yellow-300 to-yellow-500
```

## كيفية الإدماج

### 1. في الصفحة الرئيسية
```jsx
import ServiceSection from './components/ServiceSection';
import ServiceSelector from './components/ServiceSelector';

function HomePage() {
  return (
    <div>
      {/* المحتوى الحالي */}
      <ServiceSection />
      <ServiceSelector />
      {/* باقي المحتوى */}
    </div>
  );
}
```

### 2. في صفحة الخدمات
```jsx
import ServiceSection from './components/ServiceSection';
import ServiceSelector from './components/ServiceSelector';

function ServicesPage() {
  return (
    <div>
      <ServiceSection />
      <ServiceSelector />
    </div>
  );
}
```

## التخصيص

### تغيير الألوان
يمكن تخصيص الألوان من خلال تعديل classes Tailwind في كل مكون.

### إضافة خدمات جديدة
1. أضف الخدمة في `ServiceSelector.jsx`
2. أنشئ الفورم المناسب
3. أضف البيانات في `carouselData.js`

### تعديل النصوص
جميع النصوص موجودة في المكونات ويمكن تعديلها مباشرة.

## المتطلبات

- React 16.8+
- Tailwind CSS
- TypeScript/JavaScript

## الدعم

لأي استفسارات أو تعديلات، يرجى التواصل مع فريق التطوير.
