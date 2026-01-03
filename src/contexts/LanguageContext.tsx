
/* eslint-disable react-refresh/only-export-components -- file exports context hook alongside provider */
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
  isLTR: boolean;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Enhanced Translation object with more comprehensive content
const translations = {
  en: {
    // Header
    'header.navAria': 'Main navigation',
    'header.logoAlt': 'Company logo',
    'header.closeMenu': 'Close menu',
    'header.openMenu': 'Open menu',
    
    // Navigation
    'nav.services': 'Services',
    'nav.process': 'Process',
    'nav.whyUs': 'Why Us',
    'nav.contact': 'Contact',
    
    // Hero Section
'hero.title': ' We Grow Your Amazon, Noon & Jumia Sales – Fast, Smart & Profitable',
'hero.subtitle': 'We help you professionally manage your Amazon, Noon, and Jumia accounts to increase sales and profits',
'hero.cta': 'Get Started Now',
'hero.secondary': 'Explore Services',
'hero.ariaLabel': 'Hero Section',
    'hero.ctaAria': 'Scroll to contact section',
    'hero.secondaryAria': 'Scroll to services section',
    'hero.scrollDownAria': 'Scroll down to services',
    'hero.scrollToServices': 'Scroll to services',
    'hero.trustedPartners': 'Trusted partners with leading marketplaces',


    // Services
    'services.title': 'Our Professional Services',
    'services.subtitle': 'Complete solutions to boost your e-commerce success',
    
    'service1.title': 'Account Optimization',
    'service1.desc': 'Complete optimization of your seller account for maximum visibility and conversion rates.',
    
    'service2.title': 'Product Launch Strategy',
    'service2.desc': 'Strategic product launches with keyword research, listing optimization, and launch campaigns.',
    
    'service3.title': 'PPC Management',
    'service3.desc': 'Advanced advertising campaigns management to maximize ROI and reduce ACoS.',
    
    'service4.title': 'Inventory Management',
    'service4.desc': 'Smart inventory planning and management to avoid stockouts and optimize cash flow.',
    
    'service5.title': 'Account Opening',
    'service5.desc': 'Across all platforms (Egypt, Saudi Arabia, UAE, USA)',
    
    'service6.title': 'Analytics & Reporting',
    'service6.desc': 'Detailed performance analytics and regular reporting to track your business growth.',
    
    // Process
    'process.title': 'Our Proven Work Process',
    'process.subtitle': 'Simple steps to transform your e-commerce business',
    
    'step1.title': 'Initial Consultation',
    'step1.desc': 'Free comprehensive audit of your current account and business goals assessment.',
    
    'step2.title': 'Strategy Development',
    'step2.desc': 'Custom strategy creation based on your products, market, and competition analysis.',
    
    'step3.title': 'Implementation',
    'step3.desc': 'Professional execution of optimization strategies and campaign setups.',
    
    'step4.title': 'Monitoring & Testing',
    'step4.desc': 'Continuous monitoring and A/B testing to improve performance metrics.',
    
    'step5.title': 'Scaling & Growth',
    'step5.desc': 'Strategic scaling of successful campaigns and expansion to new markets.',
    
    'step6.title': 'Ongoing Support',
    'step6.desc': 'Regular performance reviews and strategy adjustments for sustained growth.',
    
    // Why Us
    'whyus.title': 'The Real Difference',
    'whyus.quote': 'We don\'t just manage your account - we become your strategic partner in building a sustainable, profitable e-commerce empire.',
    'whyus.highlight': 'Average 300% ROI increase within 90 days',
    
    // Contact Form
    'contact.title': 'Ready to Transform Your Business?',
    'contact.subtitle': 'Get your free consultation and custom strategy plan today',
    'form.name': 'Full Name',
    'form.phone': 'Phone Number',
    'form.inquiry': 'Tell us about your business goals',
    'form.submit': 'Get Free Consultation',
    'form.success': 'Thank you! We\'ll contact you within 24 hours.',
'form.error': 'Please fill in all required fields.',

    'form.sending': '⏳ Sending...',
    'form.validationError': 'Validation Error',
    
    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.privacy.title': 'Privacy Policy',
    'footer.privacy.content': `Last updated: August 24, 2025\n\nThis Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.\n\nWe use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.`,
    'footer.terms.title': 'Terms of Service',
    'footer.terms.content': `Last updated: August 24, 2025\n\nPlease read these terms and conditions carefully before using Our Service.\n\nBy accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of the terms then You may not access the Service.`,
    'footer.description': 'Professional Amazon, Noon & Jumia account management services to maximize your e-commerce success.',
    'footer.quickLinks': 'Quick Links',
    'footer.connect': 'Connect',
    
    // Language Toggle
    'lang.ar': 'العربية',
    'lang.en': 'English',
    'lang.switchTo': 'Switch to',
    'lang.current': 'Current language',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.retry': 'Retry',
    'common.close': 'Close',
    'common.next': 'Next',
    'common.previous': 'Previous',
    
    // Service Selector
    'serviceSelector.title': 'Choose Your Required Service',
    'serviceSelector.subtitle': 'Choose the service or services you need and we will provide you with a free consultation',
    'serviceSelector.accounting.title': 'Accounting, Auditing & Tax Services',
    'serviceSelector.accounting.description': 'Comprehensive accounting services for institutions and companies',
    'serviceSelector.amazon.title': 'Amazon Account Management',
    'serviceSelector.amazon.description': 'Amazon store management and sales optimization',
    'serviceSelector.info': 'You can submit each form independently. We will contact you as soon as possible.',
    'serviceSelector.backToServices': 'Back to Services',
    
    // Service Section
    'serviceSection.title': 'Accounting, Auditing & Tax Services',
    'serviceSection.description.part1': 'In collaboration with ',
    'serviceSection.description.nas': 'NAS',
    'serviceSection.description.part2': ' and ',
    'serviceSection.description.bto3': 'Bto3 E3lanat',
    'serviceSection.description.details': 'NAS Accounting Office, led by Certified Accountant Nasser Eid Abdullah, provides professional services for companies including financial auditing, tax consulting, and government procedures management. We are committed to the latest laws and regulations to ensure compliance and maximize profitability, while saving time for managing and growing your business.',
    'serviceSection.audit.title': 'Financial Auditing',
    'serviceSection.audit.description': 'Comprehensive financial data review',
    'serviceSection.audit.details': 'Detailed analysis of financial statements, internal controls, and compliance with accounting standards to ensure accuracy and identify areas for improvement.',
    'serviceSection.tax.title': 'Tax Consulting',
    'serviceSection.tax.description': 'Specialized tax consulting services',
    'serviceSection.tax.details': 'Expert tax planning and advisory services to optimize your tax position, ensure compliance with all tax laws, and identify potential savings.',
    'serviceSection.government.title': 'Government Procedures',
    'serviceSection.government.description': 'Management of all government procedures',
    'serviceSection.government.details': 'Handling all government-related procedures, including registrations, licensing, and compliance, to ensure your business operates smoothly without legal hurdles.',
    
    // Carousel
    'carousel.accounting.title.part1': 'In collaboration with ',
    'carousel.accounting.title.nas': 'NAS',
    'carousel.accounting.title.part2': ' and ',
    'carousel.accounting.title.bto3': 'Bto3 E3lanat',
    'carousel.accounting.description': 'Professional accounting services led by Certified Accountant Nasser Eid Abdullah',
    'carousel.audit.title': 'Financial Auditing',
    'carousel.audit.description': 'Comprehensive financial data review with accuracy and compliance assurance',
    'carousel.tax.title': 'Tax Consulting',
    'carousel.tax.description': 'Specialized tax consulting to help you save legally',
    'carousel.government.title': 'Government Procedures Management',
    'carousel.government.description': 'We help you complete all government procedures quickly and efficiently',
    'carousel.amazon.title': 'Amazon Store Management',
    'carousel.amazon.description': 'Professional management of your Amazon store to increase sales and profits',
    'carousel.company.title': 'Comprehensive Company Services',
    'carousel.company.description': 'Integrated solutions for all your accounting and administrative needs',
    'carousel.previousSlide': 'Previous slide',
    'carousel.nextSlide': 'Next slide',
    'carousel.goToSlide': 'Go to slide',
    'carousel.goto': 'Go to slide',
    
    // Accounting Form
    'accountingForm.title': 'Request for Accounting, Auditing & Tax Services',
    'accountingForm.companyName': 'Company Name',
    'accountingForm.companyNamePlaceholder': 'Enter company name',
    'accountingForm.representativeName': 'Representative Name',
    'accountingForm.representativeNamePlaceholder': 'Enter representative name',
    'accountingForm.email': 'Email',
    'accountingForm.emailPlaceholder': 'Enter email address',
    'accountingForm.phone': 'Phone Number',
    'accountingForm.phonePlaceholder': 'Enter phone number',
    'accountingForm.description': 'Brief Description of Requirements',
    'accountingForm.descriptionPlaceholder': 'Explain your accounting needs and required services',
    'accountingForm.submit': 'Submit Request',
    'accountingForm.success.title': 'Your request has been sent successfully!',
    'accountingForm.success.message': 'We will contact you as soon as possible',
    
    // Amazon Form
    'amazonForm.title': 'Request for Amazon Account Management Service and Noon and Jumia',
    'amazonForm.sellerName': 'Seller Name',
    'amazonForm.sellerNamePlaceholder': 'Enter seller name',
    'amazonForm.storeName': 'Store Name',
    'amazonForm.storeNamePlaceholder': 'Enter store name',
    'amazonForm.email': 'Email',
    'amazonForm.emailPlaceholder': 'Enter email address',
    'amazonForm.phone': 'Phone Number',
    'amazonForm.phonePlaceholder': 'Enter phone number',
    'amazonForm.serviceType': 'Required Service Type',
    'amazonForm.serviceTypePlaceholder': 'Choose service type',
    'amazonForm.serviceType.listing': 'Product Listing Management',
    'amazonForm.serviceType.ads': 'Advertisement Management',
    'amazonForm.serviceType.optimization': 'Store Optimization',
    'amazonForm.serviceType.full': 'Comprehensive Service',
    'amazonForm.submit': 'Submit Request',
    'amazonForm.success.title': 'Your request has been sent successfully!',
    'amazonForm.success.message': 'We will contact you as soon as possible',
    
    // Email Page
    'email.title': 'Choose Your Required Service',
    'email.subtitle': 'Choose the service or services you need and we will provide you with a free consultation',
    'email.info': 'You can submit each form independently. We will contact you as soon as possible.',
    'email.backToServices': 'Back to Services',
    'email.getFreeConsultation': 'Get Free Consultation',
    
    'email.accounting.title': 'Accounting, Auditing & Tax Services',
    'email.accounting.description': 'Comprehensive accounting services for institutions and companies',
    'email.accounting.formTitle': 'Request for Accounting, Auditing & Tax Services',
    
    // Social Media
    'social.facebook': 'Facebook',
    'social.instagram': 'Instagram',
    
    'email.amazon.title': 'Amazon Account Management and Noon and Jumia',
    'email.amazon.description': 'Amazon store management and sales optimization',
    'email.amazon.formTitle': 'Request for Amazon Account Management Service',
    
    'email.form.companyName': 'Company Name',
    'email.form.companyNamePlaceholder': 'Enter company name',
    'email.form.companyNameRequired': 'Company name is required',
    'email.form.representativeName': 'Representative Name',
    'email.form.representativeNamePlaceholder': 'Enter representative name',
    'email.form.representativeNameRequired': 'Representative name is required',
    'email.form.email': 'Email',
    'email.form.emailPlaceholder': 'Enter email address',
    'email.form.emailRequired': 'Email is required',
    'email.form.emailInvalid': 'Please enter a valid email address',
    'email.form.phone': 'Phone Number',
    'email.form.phonePlaceholder': 'Enter phone number',
    'email.form.phoneRequired': 'Phone number is required',
    'email.form.phoneInvalid': 'Please enter a valid phone number for Egypt, Saudi Arabia, UAE, or USA.',
    'email.form.description': 'Brief Description of Requirements',
    'email.form.descriptionPlaceholder': 'Explain your accounting needs and required services',
    'email.form.descriptionRequired': 'Description is required',
    'email.form.sellerName': 'Seller Name',
    'email.form.sellerNamePlaceholder': 'Enter seller name',
    'email.form.sellerNameRequired': 'Seller name is required',
    'email.form.storeName': 'Store Name',
    'email.form.storeNamePlaceholder': 'Enter store name',
    'email.form.storeNameRequired': 'Store name is required',
    'email.form.optional': 'Optional',
    'email.form.hasStore': 'I have an online store',
    'email.form.serviceType': 'Required Service Type',
    'email.form.serviceTypePlaceholder': 'Choose service type',
    'email.form.serviceTypeRequired': 'Service type is required',
    'email.form.serviceType.listing': 'Product Listing Management',
    'email.form.serviceType.ads': 'Advertisement Management',
    'email.form.serviceType.optimization': 'Store Optimization',
    'email.form.serviceType.full': 'Comprehensive Service',
    'email.form.submit': 'Submit Request',
    'email.form.sending': '⏳ Sending...',
    'email.form.successTitle': 'Your request has been sent successfully!',
    'email.form.successMessage': 'We will contact you as soon as possible',
    'header.viewTickets': 'View Tickets',
    'header.logout': 'Logout',
    'tickets.title': 'Support Tickets',
    'tickets.subtitle': 'Manage your marketplace requests across Amazon, Noon, and Jumia. Select a marketplace below to open a new ticket.',
    'tickets.home': 'Home',
    'tickets.adminDashboard.title': 'Admin Dashboard',
    'tickets.adminDashboard.subtitle': 'Snapshot of recent ticket activity.',
    'tickets.adminDashboard.topClients': 'Top Clients',
    'tickets.adminDashboard.topAgentsClosed': 'Top Agents (Closed)',
    'tickets.adminDashboard.viewAll': 'View all',
    'tickets.adminDashboard.showTop5': 'Show top 5',
    'tickets.noActivity': 'No ticket activity recorded yet.',
    'tickets.noClosed': 'No closed tickets yet.',
    'tickets.list.title': 'Your Tickets',
    'tickets.list.subtitle': 'Review the status of every request you have submitted.',
    'tickets.list.signInToView': 'Sign in to view tickets',
    'tickets.status': 'Status',
    'tickets.platform.supportTag': 'Premium marketplace support',
    'tickets.form.issueType': 'Issue type',
    'tickets.form.extraDetails': 'Extra details (optional)',
    'tickets.form.linkLabel': 'Link (optional)',
    'tickets.form.linkPlaceholder': 'https://example.com',
    'tickets.form.placeholder': 'Describe what you need help with...',
    'tickets.form.create': 'Create Ticket',
    'tickets.form.submitting': 'Submitting...',
    'tickets.marketplace.title': 'Choose Your Marketplace',
    'tickets.marketplace.subtitle': 'Pick a marketplace circle and tell us what you need. All services are available across Amazon, Noon, and Jumia.',
    'tickets.list.emptyClient': 'No tickets yet. Use the circles above to create your first request.',
    'tickets.list.emptyAnon': 'Log in to create and view your tickets.',
    'tickets.stats.ticketsSuffix': 'tickets',
    'tickets.stats.closedSuffix': 'closed',
    'detail.agentActions': 'Agent actions',
    'detail.assign.title': 'Assign to agent',
    'detail.assign.subtitle': 'Choose an agent responsible for this request. Updating the assignment will make the ticket visible to that agent immediately.',
    'detail.assign.unassigned': 'Unassigned',
    'detail.assign.update': 'Update assignment',
    'detail.assign.assigning': 'Assigning...',
    'detail.assign.noAgents': 'No agent profiles were loaded. Ensure your Firestore rules allow admins to read users documents or add agents to the system.',
    'detail.attachments.title': 'Attachments',
    'detail.attachments.subtitle': 'Supporting screenshots or product photos appear here.',
    'detail.attachments.empty': 'No files uploaded yet.',
    'detail.upload.title': 'Add product imagery',
    'detail.upload.subtitle': 'Upload clear product photos (JPG/PNG, up to 10MB each) to help our team list your new item faster.',
    'detail.upload.cta': 'Click to upload or drag and drop',
    'detail.upload.hint': 'You can upload multiple images.',
    // Tickets: misc labels
    'tickets.userLabel': 'User',
    'tickets.unknown': 'Unknown',
    'tickets.unknownClient': 'Unknown client',
    'tickets.unknownAgent': 'Unknown agent',
    'email.form.submitError': 'Failed to submit form. Please try again.',
  },
  ar: {
    // Header
    'header.navAria': 'التنقل الرئيسي',
    'header.logoAlt': 'شعار الشركة',
    'header.closeMenu': 'إغلاق القائمة',
    'header.openMenu': 'فتح القائمة',
    
    // Navigation
    'nav.services': 'الخدمات',
    'nav.process': 'العملية',
    'nav.whyUs': 'لماذا نحن',
    'nav.contact': 'اتصل بنا',
    
    // Hero Section
  'hero.title': 'ننمي مبيعاتك على أمازون ونون وجوميا - بسرعة وذكاء',
  'hero.subtitle': 'نساعدك في إدارة حسابات أمازون ونون وجوميا بشكل احترافي لزيادة المبيعات والأرباح',
'hero.cta': 'ابدأ الآن',
'hero.secondary': 'استكشاف الخدمات',
'hero.ariaLabel': 'القسم الرئيسي',
    'hero.ctaAria': 'التمرير إلى قسم التواصل',
    'hero.secondaryAria': 'التمرير إلى قسم الخدمات',
    'hero.scrollDownAria': 'التمرير لأسفل إلى الخدمات',
    'hero.scrollToServices': 'التمرير إلى الخدمات',
    'hero.trustedPartners': 'شركاء موثوقون مع منصات السوق الرائدة',

    // Services
    'services.title': 'خدماتنا المهنية',
    'services.subtitle': 'حلول شاملة لتعزيز نجاح التجارة الإلكترونية',
    
    'service1.title': 'تحسين الحساب',
    'service1.desc': 'تحسين شامل لحساب البائع لتحقيق أقصى رؤية ومعدلات تحويل.',
    
    'service2.title': 'استراتيجية إطلاق المنتجات',
    'service2.desc': 'إطلاق منتجات استراتيجي مع بحث الكلمات المفتاحية وتحسين القوائم وحملات الإطلاق.',
    
    'service3.title': 'إدارة الإعلانات المدفوعة',
    'service3.desc': 'إدارة حملات إعلانية متقدمة لتعظيم العائد على الاستثمار وتقليل تكلفة المبيعات الإعلانية.',
    
    'service4.title': 'إدارة المخزون',
    'service4.desc': 'تخطيط وإدارة ذكية للمخزون لتجنب نفاد المخزون وتحسين التدفق النقدي.',
    
    'service5.title': 'فتح حسابات',
    'service5.desc': 'جميع المنصات ( مصر السعودية الامارات امريكا )',
    
    'service6.title': 'التحليلات والتقارير',
    'service6.desc': 'تحليلات أداء مفصلة وتقارير منتظمة لتتبع نمو عملك.',
    
    // Process
    'process.title': 'خطوات العمل',
    'process.subtitle': 'خطوات بسيطة لتحويل أعمال التجارة الإلكترونية',
    
    'step1.title': 'الاستشارة الأولية',
    'step1.desc': 'تدقيق شامل مجاني لحسابك الحالي وتقييم أهداف العمل.',
    
    'step2.title': 'تطوير الاستراتيجية',
    'step2.desc': 'إنشاء استراتيجية مخصصة بناءً على منتجاتك وتحليل السوق والمنافسة.',
    
    'step3.title': 'التنفيذ',
    'step3.desc': 'تنفيذ مهني لاستراتيجيات التحسين وإعداد الحملات.',
    
    'step4.title': 'المراقبة والاختبار',
    'step4.desc': 'مراقبة مستمرة واختبار أ/ب لتحسين مقاييس الأداء.',
    
    'step5.title': 'التوسع والنمو',
    'step5.desc': 'توسع استراتيجي للحملات الناجحة والتوسع إلى أسواق جديدة.',
    
    'step6.title': 'الدعم المستمر',
    'step6.desc': 'مراجعات أداء منتظمة وتعديلات الاستراتيجية للنمو المستدام.',
    
    // Why Us
    'whyus.title': 'الفرق الحقيقي',
    'whyus.quote': 'نحن لا نقوم بإدارة حسابك فقط - بل نصبح شريكك الاستراتيجي في بناء إمبراطورية تجارة إلكترونية مستدامة ومربحة.',
    'whyus.highlight': 'متوسط زيادة 300% في العائد على الاستثمار خلال 90 يومًا',
    
    // Contact Form
    'contact.title': 'مستعد لتحويل عملك؟',
    'contact.subtitle': 'احصل على استشارتك المجانية وخطة استراتيجية مخصصة اليوم',
    'form.name': 'الاسم الكامل',
    'form.phone': 'رقم الهاتف',
    'form.inquiry': 'أخبرنا عن أهداف عملك',
    'form.submit': 'احصل على استشارة مجانية',
    'form.success': 'شكرًا لك! سنتواصل معك خلال 24 ساعة.',
    'form.error': 'يرجى ملء جميع الحقول المطلوبة.',
    'form.sending': '⏳ جاري الإرسال...',
    'form.validationError': 'خطأ في التحقق',
    
    // Footer
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.privacy.title': 'سياسة الخصوصية',
    'footer.privacy.content': `آخر تحديث: 24 أغسطس 2025\n\nتصف سياسة الخصوصية هذه سياساتنا وإجراءاتنا بشأن جمع واستخدام والكشف عن معلوماتك عند استخدامك للخدمة وتخبرك عن حقوق الخصوصية الخاصة بك وكيف يحميك القانون.\n\nنحن نستخدم بياناتك الشخصية لتوفير الخدمة وتحسينها. باستخدام الخدمة، فإنك توافق على جمع واستخدام المعلومات وفقًا لسياسة الخصوصية هذه.`,
    'footer.terms.title': 'شروط الخدمة',
    'footer.terms.content': `آخر تحديث: 24 أغسطس 2025\n\nيرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدمتنا.\n\nمن خلال الوصول إلى الخدمة أو استخدامها، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من الشروط، فلا يجوز لك الوصول إلى الخدمة.`,
    'footer.description': 'خدمات إدارة حسابات أمازون ونون وجوميا احترافية لزيادة نجاح التجارة الإلكترونية.',
    'footer.quickLinks': 'روابط سريعة',
    'footer.connect': 'الاتصال',
    
    // Language Toggle
    'lang.ar': 'العربية',
    'lang.en': 'English',
    'lang.switchTo': 'التبديل إلى',
    'lang.current': 'اللغة الحالية',
    
    // Common
    'common.loading': 'جاري التحميل...', 
    'common.error': 'حدث خطأ ما',
    'common.retry': 'إعادة المحاولة',
    'common.close': 'إغلاق',
    'common.next': 'التالي',
    'common.previous': 'السابق',
    
    // Service Selector
    'serviceSelector.title': 'اختر الخدمة المطلوبة',
    'serviceSelector.subtitle': 'اختر الخدمة أو الخدمات التي تحتاجها وسنقوم بتقديم استشارة مجانية لك',
    'serviceSelector.accounting.title': 'المحاسبة والمراجعة والخدمات الضريبية',
    'serviceSelector.accounting.description': 'خدمات محاسبية شاملة للمؤسسات والشركات',
    'serviceSelector.amazon.title': 'إدارة حسابات أمازون',
    'serviceSelector.amazon.description': 'إدارة متاجر أمازون وتحسين المبيعات',
    'serviceSelector.info': 'يمكنك إرسال كل فورم بشكل مستقل. سيتم التواصل معك في أقرب وقت ممكن.',
    'serviceSelector.backToServices': 'العودة للخدمات',
    
    // Service Section
    'serviceSection.title': 'المحاسبة والمراجعة والخدمات الضريبية',
    'serviceSection.description.part1': 'بالتعاون مع ',
    'serviceSection.description.nas': 'NAS',
    'serviceSection.description.part2': ' و ',
    'serviceSection.description.bto3': 'بتوع إعلانات',
    'serviceSection.description.details': 'مكتب NAS بقيادة المحاسب القانوني/ ناصر عيد عبد الله، يقدم خدمات احترافية للشركات تشمل المراجعة المالية، الاستشارات الضريبية، وإدارة الإجراءات الحكومية. نلتزم بأحدث القوانين واللوائح لضمان الامتثال وتعظيم الربحية، مع توفير الوقت لإدارة وتنمية أعمالك.',
    'serviceSection.audit.title': 'المراجعة المالية',
    'serviceSection.audit.description': 'مراجعة شاملة للبيانات المالية',
    'serviceSection.audit.details': 'تحليل مفصل للبيانات المالية والضوابط الداخلية والامتثال لمعايير المحاسبة لضمان الدقة وتحديد مجالات التحسين.',
    'serviceSection.tax.title': 'الاستشارات الضريبية',
    'serviceSection.tax.description': 'استشارات متخصصة في الضرائب',
    'serviceSection.tax.details': 'خدمات استشارية وتخطيط ضريبي متخصصة لتحسين وضعك الضريبي، وضمان الامتثال لجميع القوانين الضريبية، وتحديد الوفورات المحتملة.',
    'serviceSection.government.title': 'الإجراءات الحكومية',
    'serviceSection.government.description': 'إدارة جميع الإجراءات الحكومية',
    'serviceSection.government.details': 'إدارة جميع الإجراءات المتعلقة بالحكومة، بما في ذلك التسجيلات والتراخيص والامتثال، لضمان تشغيل عملك بسلاسة دون عقبات قانونية.',
    
    // Carousel
    'carousel.accounting.title.part1': 'بالتعاون مع ',
    'carousel.accounting.title.nas': 'NAS',
    'carousel.accounting.title.part2': ' و ',
    'carousel.accounting.title.bto3': 'بتوع إعلانات',
    'carousel.accounting.description': 'خدمات محاسبية احترافية بقيادة المحاسب القانوني ناصر عيد عبد الله',
    'carousel.audit.title': 'المراجعة المالية',
    'carousel.audit.description': 'مراجعة شاملة للبيانات المالية مع ضمان الدقة والامتثال للقوانين',
    'carousel.tax.title': 'الاستشارات الضريبية',
    'carousel.tax.description': 'استشارات متخصصة في الضرائب لمساعدتك في التوفير بشكل قانوني',
    'carousel.government.title': 'إدارة الإجراءات الحكومية',
    'carousel.government.description': 'نساعدك في إتمام جميع الإجراءات الحكومية بسرعة وكفاءة',
    'carousel.amazon.title': 'إدارة متاجر أمازون',
    'carousel.amazon.description': 'إدارة احترافية لمتجرك على أمازون لزيادة المبيعات والأرباح',
    'carousel.company.title': 'خدمات شاملة للشركات',
    'carousel.company.description': 'حلول متكاملة لجميع احتياجاتك المحاسبية والإدارية',
    'carousel.previousSlide': 'الشريحة السابقة',
    'carousel.nextSlide': 'الشريحة التالية',
    'carousel.goToSlide': 'انتقل إلى الشريحة',
    'carousel.goto': 'انتقل إلى الشريحة',
    
    // Accounting Form
    'accountingForm.title': 'طلب خدمة المحاسبة والمراجعة والخدمات الضريبية',
    'accountingForm.companyName': 'اسم الشركة',
    'accountingForm.companyNamePlaceholder': 'أدخل اسم الشركة',
    'accountingForm.representativeName': 'اسم الممثل',
    'accountingForm.representativeNamePlaceholder': 'أدخل اسم الممثل',
    'accountingForm.email': 'البريد الإلكتروني',
    'accountingForm.emailPlaceholder': 'أدخل البريد الإلكتروني',
    'accountingForm.phone': 'رقم الهاتف',
    'accountingForm.phonePlaceholder': 'أدخل رقم الهاتف',
    'accountingForm.description': 'وصف مختصر للاحتياج',
    'accountingForm.descriptionPlaceholder': 'اشرح احتياجاتك المحاسبية والخدمات المطلوبة',
    'accountingForm.submit': 'إرسال الطلب',
    'accountingForm.success.title': 'تم إرسال طلبك بنجاح!',
    'accountingForm.success.message': 'سنقوم بالتواصل معك في أقرب وقت ممكن',
    
    // Amazon Form
    'amazonForm.title': 'طلب خدمة إدارة حسابات أمازون ونون وجوميا',
    'amazonForm.sellerName': 'اسم البائع',
    'amazonForm.sellerNamePlaceholder': 'أدخل اسم البائع',
    'amazonForm.storeName': 'اسم المتجر',
    'amazonForm.storeNamePlaceholder': 'أدخل اسم المتجر',
    'amazonForm.email': 'البريد الإلكتروني',
    'amazonForm.emailPlaceholder': 'أدخل البريد الإلكتروني',
    'amazonForm.phone': 'رقم الهاتف',
    'amazonForm.phonePlaceholder': 'أدخل رقم الهاتف',
    'amazonForm.serviceType': 'نوع الخدمة المطلوبة',
    'amazonForm.serviceTypePlaceholder': 'اختر نوع الخدمة',
    'amazonForm.serviceType.listing': 'إدارة قوائم المنتجات',
    'amazonForm.serviceType.ads': 'إدارة الإعلانات',
    'amazonForm.serviceType.optimization': 'تحسين المتجر',
    'amazonForm.serviceType.full': 'خدمة شاملة',
    'amazonForm.submit': 'إرسال الطلب',
    'amazonForm.success.title': 'تم إرسال طلبك بنجاح!',
    'amazonForm.success.message': 'سنقوم بالتواصل معك في أقرب وقت ممكن',
    
    // Email Page
    'email.title': 'اختر الخدمة المطلوبة',
    'email.subtitle': 'اختر الخدمة أو الخدمات التي تحتاجها وسنقوم بتقديم استشارة مجانية لك',
    'email.info': 'يمكنك إرسال كل فورم بشكل مستقل. سيتم التواصل معك في أقرب وقت ممكن.',
    'email.backToServices': 'العودة للخدمات',
    'email.getFreeConsultation': 'احصل على استشارة مجانية',
    
    'email.accounting.title': 'المحاسبة والمراجعة والخدمات الضريبية',
    'email.accounting.description': 'خدمات محاسبية شاملة للمؤسسات والشركات',
    'email.accounting.formTitle': 'طلب خدمة المحاسبة والمراجعة والخدمات الضريبية',
    
    // Social Media
    'header.viewTickets': 'عرض التذاكر',
    'header.logout': 'تسجيل الخروج',
    'tickets.title': 'تذاكر الدعم',
    'tickets.subtitle': 'أدر طلباتك عبر أمازون ونون وجوميا. اختر منصة لفتح تذكرة جديدة.',
    'tickets.home': 'الصفحة الرئيسية',
    'tickets.adminDashboard.title': 'لوحة تحكم المدير',
    'tickets.adminDashboard.subtitle': 'نظرة سريعة على نشاط التذاكر مؤخراً.',
    'tickets.adminDashboard.topClients': 'أفضل العملاء',
    'tickets.adminDashboard.topAgentsClosed': 'أفضل الوكلاء (المغلقة)',
    'tickets.adminDashboard.viewAll': 'عرض الكل',
    'tickets.adminDashboard.showTop5': 'عرض أفضل 5',
    'tickets.noActivity': 'لا يوجد نشاط للتذاكر حتى الآن.',
    'tickets.noClosed': 'لا توجد تذاكر مغلقة بعد.',
    'tickets.list.title': 'تذاكرك',
    'tickets.list.subtitle': 'راجع حالة كل طلب قمت بتقديمه.',
    'tickets.list.signInToView': 'سجّل الدخول لعرض التذاكر',
    'tickets.status': 'الحالة',
    'tickets.platform.supportTag': 'دعم احترافي للمتاجر',
    'tickets.form.issueType': 'نوع المشكلة',
    'tickets.form.extraDetails': 'تفاصيل إضافية (اختياري)',
    'tickets.form.linkLabel': 'رابط (اختياري)',
    'tickets.form.linkPlaceholder': 'https://example.com',
    'tickets.form.placeholder': 'صف ما تحتاج المساعدة به...',
    'tickets.form.create': 'إنشاء تذكرة',
    'tickets.form.submitting': 'جاري الإرسال...',
    'tickets.marketplace.title': 'اختر المنصة',
    'tickets.marketplace.subtitle': 'اختر منصة واضغط لبدء الطلب. جميع الخدمات متاحة لأمازون ونون وجوميا.',
    'tickets.list.emptyClient': 'لا توجد تذاكر حتى الآن. استخدم الدوائر أعلاه لإنشاء أول طلب.',
    'tickets.list.emptyAnon': 'سجّل الدخول لإنشاء وعرض التذاكر.',
    'tickets.stats.ticketsSuffix': 'تذاكر',
    'tickets.stats.closedSuffix': 'مغلقة',
    'detail.agentActions': 'إجراءات الوكيل',
    'detail.assign.title': 'تعيين إلى وكيل',
    'detail.assign.subtitle': 'اختر الوكيل المسؤول عن هذا الطلب. سيظهر التذكرة لديه مباشرة بعد التعيين.',
    'detail.assign.unassigned': 'غير معيّن',
    'detail.assign.update': 'تحديث التعيين',
    'detail.assign.assigning': 'جاري التعيين...',
    'detail.assign.noAgents': 'لم يتم تحميل ملفات الوكلاء. تأكد من سماح قواعد فَيَربيز للمدير بقراءة مستندات المستخدمين أو أضف الوكلاء إلى النظام.',
    'detail.attachments.title': 'المرفقات',
    'detail.attachments.subtitle': 'تظهر هنا لقطات الشاشة أو صور المنتج الداعمة.',
    'detail.attachments.empty': 'لا توجد ملفات مرفوعة بعد.',
    'detail.upload.title': 'أضف صور المنتج',
    'detail.upload.subtitle': 'ارفع صوراً واضحة للمنتج (JPG/PNG حتى 10MB) لمساعدتنا في إدراج المنتج سريعاً.',
    'detail.upload.cta': 'انقر للرفع أو اسحب وأفلت',
    'detail.upload.hint': 'يمكنك رفع عدة صور.',
    // Tickets: misc labels
    'tickets.userLabel': 'المستخدم',
    'tickets.unknown': 'غير معروف',
    'tickets.unknownClient': 'عميل غير معروف',
    'tickets.unknownAgent': 'وكيل غير معروف',
    'social.facebook': 'فيسبوك',
    'social.instagram': 'إنستغرام',
    
    'email.amazon.title': 'إدارة حسابات أمازون و نون و جوميا',
    'email.amazon.description': 'إدارة متاجر أمازون وتحسين المبيعات',
    'email.amazon.formTitle': 'طلب خدمة إدارة حسابات أمازون و نون و جوميا',
    
    'email.form.companyName': 'اسم الشركة',
    'email.form.companyNamePlaceholder': 'أدخل اسم الشركة',
    'email.form.companyNameRequired': 'اسم الشركة مطلوب',
    'email.form.representativeName': 'اسم الممثل',
    'email.form.representativeNamePlaceholder': 'أدخل اسم الممثل',
    'email.form.representativeNameRequired': 'اسم الممثل مطلوب',
    'email.form.email': 'البريد الإلكتروني',
    'email.form.emailPlaceholder': 'أدخل البريد الإلكتروني',
    'email.form.emailRequired': 'البريد الإلكتروني مطلوب',
    'email.form.emailInvalid': 'يرجى إدخال بريد إلكتروني صحيح',
    'email.form.phone': 'رقم الهاتف',
    'email.form.phonePlaceholder': 'أدخل رقم الهاتف',
    'email.form.phoneRequired': 'رقم الهاتف مطلوب',
    'email.form.phoneInvalid': 'يرجى إدخال رقم هاتف صحيح لمصر أو السعودية أو الإمارات أو الولايات المتحدة الأمريكية.',
    'email.form.description': 'وصف مختصر للاحتياجات',
    'email.form.descriptionPlaceholder': 'اشرح احتياجاتك المحاسبية والخدمات المطلوبة',
    'email.form.descriptionRequired': 'الوصف مطلوب',
    'email.form.sellerName': 'اسم البائع',
    'email.form.sellerNamePlaceholder': 'أدخل اسم البائع',
    'email.form.sellerNameRequired': 'اسم البائع مطلوب',
    'email.form.storeName': 'اسم المتجر',
    'email.form.storeNamePlaceholder': 'أدخل اسم المتجر',
    'email.form.storeNameRequired': 'اسم المتجر مطلوب',
    'email.form.optional': 'اختياري',
    'email.form.hasStore': 'لدي متجر إلكتروني',
    'email.form.serviceType': 'نوع الخدمة المطلوبة',
    'email.form.serviceTypePlaceholder': 'اختر نوع الخدمة',
    'email.form.serviceTypeRequired': 'نوع الخدمة مطلوب',
    'email.form.serviceType.listing': 'إدارة قوائم المنتجات',
    'email.form.serviceType.ads': 'إدارة الإعلانات',
    'email.form.serviceType.optimization': 'تحسين المتجر',
    'email.form.serviceType.full': 'خدمة شاملة',
    'email.form.submit': 'إرسال الطلب',
    'email.form.sending': '⏳ جاري الإرسال...', 
    'email.form.successTitle': 'تم إرسال طلبك بنجاح!',
    'email.form.successMessage': 'سنقوم بالتواصل معك في أقرب وقت ممكن',
    'email.form.submitError': 'فشل في إرسال الفورم. يرجى المحاولة مرة أخرى.',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Try to get language from localStorage
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
      setLanguage(savedLang);
    } else {
      // Try to detect language from browser
      const browserLang = navigator.language.split('-')[0];
      if (browserLang === 'ar') {
        setLanguage('ar');
      } else {
        setLanguage('en');
      }
    }
  }, []);

  useEffect(() => {
    // Save language to localStorage
    localStorage.setItem('language', language);
    
    // Update HTML attributes
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('data-lang', language);
    
    // Update meta tags
    const metaLang = document.querySelector('meta[name="language"]');
    if (metaLang) {
      metaLang.setAttribute('content', language === 'ar' ? 'Arabic' : 'English');
    }
    
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute('content', language === 'ar' ? 'ar_AR' : 'en_US');
    }
    
    // Dispatch custom event for HTML updates
    window.dispatchEvent(new CustomEvent('languageChanged', {
      detail: { lang: language, dir: language === 'ar' ? 'rtl' : 'ltr' }
    }));
    
    // Update page title based on language
    const title = document.querySelector('title');
    if (title) {
      if (language === 'ar') {
        title.textContent = 'Bto3 E3lanat - خدمات إعلانية احترافية | تسويق رقمي متخصص';
      } else {
        title.textContent = 'Bto3 E3lanat - Professional Advertising Services | Specialized Digital Marketing';
      }
    }
    
    // Update meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      if (language === 'ar') {
        metaDesc.setAttribute('content', 'نقدم خدمات إعلانية احترافية ومتخصصة في التسويق الرقمي، إدارة حسابات أمازون، والمحاسبة والمراجعة. خبرة 10+ سنوات في مجال الإعلانات الرقمية.');
      } else {
        metaDesc.setAttribute('content', 'We provide professional and specialized advertising services in digital marketing, Amazon account management, and accounting & auditing. 10+ years of experience in digital advertising.');
      }
    }
    
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';
  const isRTL = language === 'ar';
  const isLTR = language === 'en';

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      t, 
      dir, 
      isRTL, 
      isLTR, 
      toggleLanguage 
    }}>
      {children}
    </LanguageContext.Provider>
  );
};
