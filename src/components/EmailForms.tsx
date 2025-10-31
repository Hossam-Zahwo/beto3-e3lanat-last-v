import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

// Accounting Email Form Component
export const AccountingEmailForm = () => {
  const { t, isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    companyName: '',
    representativeName: '',
    email: '',
    phone: '',
    description: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const numericValue = value.replace(/[^0-9+]/g, '');
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.companyName.trim()) {
      newErrors.companyName = t("email.form.companyNameRequired");
    }
    if (!formData.representativeName.trim()) {
      newErrors.representativeName = t("email.form.representativeNameRequired");
    }
    if (!formData.email.trim()) {
      newErrors.email = t("email.form.emailRequired");
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t("email.form.emailInvalid");
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t("email.form.phoneRequired");
    } else {
      const phoneRegexes = [
        /^(\+20)?0?1[0125][0-9]{8}$/,
        /^(\+966)?0?5[0-9]{8}$/,
        /^(\+971)?0?5[0-9]{8}$/,
        /^(\+1)?[2-9]\d{2}[2-9]\d{2}\d{4}$/
      ];
      const isValidPhone = phoneRegexes.some(regex => regex.test(formData.phone));
      if (!isValidPhone) {
        newErrors.phone = t("email.form.phoneInvalid");
      }
    }
    if (!formData.description.trim()) {
      newErrors.description = t("email.form.descriptionRequired");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: '188746a5-14bb-47b8-8882-397d7e8bba3d',
          subject: 'New Accounting Service Request',
          companyName: formData.companyName,
          representativeName: formData.representativeName,
          email: formData.email,
          phone: formData.phone,
          description: formData.description,
          service: 'Accounting, Auditing & Tax Services'
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          companyName: '',
          representativeName: '',
          email: '',
          phone: '',
          description: ''
        });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors({ submit: t("email.form.submitError") });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <div className="text-6xl mb-4 text-green-600">✓</div>
        <h3 className="text-2xl font-semibold text-green-800 mb-3">
          {t("email.form.successTitle")}
        </h3>
        <p className="text-green-700 text-lg">
          {t("email.form.successMessage")}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        {t("email.accounting.formTitle")}
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t("email.form.companyName")} *
            </label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                errors.companyName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t("email.form.companyNamePlaceholder")}
            />
            {errors.companyName && (
              <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t("email.form.representativeName")} *
            </label>
            <input
              type="text"
              name="representativeName"
              value={formData.representativeName}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                errors.representativeName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t("email.form.representativeNamePlaceholder")}
            />
            {errors.representativeName && (
              <p className="text-red-500 text-sm mt-1">{errors.representativeName}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t("email.form.email")} *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t("email.form.emailPlaceholder")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t("email.form.phone")} *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t("email.form.phonePlaceholder")}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("email.form.description")} *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
              errors.description ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder={t("email.form.descriptionPlaceholder")}
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
          )}
        </div>

        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700">{errors.submit}</p>
          </div>
        )}

        <div className="text-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
          >
            {isSubmitting ? t("email.form.sending") : t("email.form.submit")}
          </button>
        </div>
      </form>
    </div>
  );
};

// Amazon Email Form Component
export const AmazonEmailForm = () => {
  const { t, isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    sellerName: '',
    storeName: '',
    email: '',
    phone: '',
    serviceType: ''
  });
  const [hasStore, setHasStore] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const numericValue = value.replace(/[^0-9+]/g, '');
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.sellerName.trim()) {
      newErrors.sellerName = t("email.form.sellerNameRequired");
    }
    // storeName is now optional, even if hasStore is true
    // if (hasStore && !formData.storeName.trim()) {
    //   newErrors.storeName = t("email.form.storeNameRequired");
    // }
    if (!formData.email.trim()) {
      newErrors.email = t("email.form.emailRequired");
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t("email.form.emailInvalid");
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t("email.form.phoneRequired");
    } else {
      const phoneRegexes = [
        /^(\+20)?0?1[0125][0-9]{8}$/,
        /^(\+966)?0?5[0-9]{8}$/,
        /^(\+971)?0?5[0-9]{8}$/,
        /^(\+1)?[2-9]\d{2}[2-9]\d{2}\d{4}$/
      ];
      const isValidPhone = phoneRegexes.some(regex => regex.test(formData.phone));
      if (!isValidPhone) {
        newErrors.phone = t("email.form.phoneInvalid");
      }
    }
    if (!formData.serviceType) {
      newErrors.serviceType = t("email.form.serviceTypeRequired");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: '05ca5e9c-7c1b-4a38-85ab-03de26598124',
          subject: 'New Amazon Account Management Request',
          sellerName: formData.sellerName,
          storeName: formData.storeName,
          email: formData.email,
          phone: formData.phone,
          serviceType: formData.serviceType,
          hasOnlineStore: hasStore ? 'Yes' : 'No',
          service: 'Amazon Account Management'
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          sellerName: '',
          storeName: '',
          email: '',
          phone: '',
          serviceType: ''
        });
        setHasStore(false);
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors({ submit: t("email.form.submitError") });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <div className="text-6xl mb-4 text-green-600">✓</div>
        <h3 className="text-2xl font-semibold text-green-800 mb-3">
          {t("email.form.successTitle")}
        </h3>
        <p className="text-green-700 text-lg">
          {t("email.form.successMessage")}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        {t("email.amazon.formTitle")}
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t("email.form.sellerName")} *
            </label>
            <input
              type="text"
              name="sellerName"
              value={formData.sellerName}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                errors.sellerName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t("email.form.sellerNamePlaceholder")}
            />
            {errors.sellerName && (
              <p className="text-red-500 text-sm mt-1">{errors.sellerName}</p>
            )}
          </div>

          <div className="flex items-center h-full">
            <label className="flex items-center space-x-2 rtl:space-x-reverse">
              <input
                type="checkbox"
                checked={hasStore}
                onChange={(e) => setHasStore(e.target.checked)}
                className="rounded border-gray-300 text-yellow-500 shadow-sm focus:border-yellow-500 focus:ring focus:ring-yellow-200 focus:ring-opacity-50"
              />
              <span className="text-sm font-medium text-gray-700">{t("email.form.hasStore")}</span>
            </label>
          </div>
        </div>

        {hasStore && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t("email.form.storeName")}
            </label>
            <input
              type="text"
              name="storeName"
              value={formData.storeName}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                errors.storeName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t("email.form.storeNamePlaceholder")}
            />
            <p className="text-gray-500 text-xs mt-1">{t("email.form.optional")}</p>
            {errors.storeName && (
              <p className="text-red-500 text-sm mt-1">{errors.storeName}</p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t("email.form.email")} *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t("email.form.emailPlaceholder")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t("email.form.phone")} *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t("email.form.phonePlaceholder")}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("email.form.serviceType")} *
          </label>
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
              errors.serviceType ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">{t("email.form.serviceTypePlaceholder")}</option>
            <option value="listing">{t("email.form.serviceType.listing")}</option>
            <option value="ads">{t("email.form.serviceType.ads")}</option>
            <option value="optimization">{t("email.form.serviceType.optimization")}</option>
            <option value="full">{t("email.form.serviceType.full")}</option>
          </select>
          {errors.serviceType && (
            <p className="text-red-500 text-sm mt-1">{errors.serviceType}</p>
          )}
        </div>

        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700">{errors.submit}</p>
          </div>
        )}

        <div className="text-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
          >
            {isSubmitting ? t("email.form.sending") : t("email.form.submit")}
          </button>
        </div>
      </form>
    </div>
  );
};
