
/**
 * Input sanitization utilities to prevent XSS and ensure data security
 */

// Remove HTML tags and potentially dangerous characters
export const sanitizeInput = (input: string): string => {
  if (!input || typeof input !== 'string') return '';
  
  return input
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/[<>'"&]/g, (match) => {
      // Escape dangerous characters
      const escapeMap: { [key: string]: string } = {
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '&': '&amp;'
      };
      return escapeMap[match] || match;
    })
    .trim();
};

// Validate email format
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number (basic validation for international formats)
export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s-()]/g, ''));
};

// Validate name (letters, spaces, hyphens, apostrophes only)
export const validateName = (name: string): boolean => {
  const nameRegex = /^[a-zA-Z\u0600-\u06FF\s-']{2,50}$/;
  return nameRegex.test(name);
};

// Sanitize and validate form data
export const sanitizeFormData = (formData: {
  name: string;
  phone: string;
  inquiry: string;
}) => {
  const sanitized = {
    name: sanitizeInput(formData.name),
    phone: sanitizeInput(formData.phone),
    inquiry: sanitizeInput(formData.inquiry)
  };

  const errors: string[] = [];

  if (!validateName(sanitized.name)) {
    errors.push('Invalid name format');
  }

  if (!validatePhone(sanitized.phone)) {
    errors.push('Invalid phone number format');
  }

  if (sanitized.inquiry.length > 1000) {
    errors.push('Inquiry message is too long');
  }

  return {
    sanitized,
    errors,
    isValid: errors.length === 0
  };
};
