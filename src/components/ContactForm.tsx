import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useToast } from '../hooks/use-toast';
import { sanitizeFormData } from '../utils/inputSanitizer';
import { FaUser, FaPhone, FaRegCommentDots } from 'react-icons/fa';

const ContactForm = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', phone: '', inquiry: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { sanitized, errors: validationErrors, isValid } = sanitizeFormData(formData);
    if (!isValid) {
      setErrors(validationErrors);
      toast({
        title: "Validation Error",
        description: validationErrors.join(', '),
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setErrors([]);
    setTimeout(() => {
      console.log('Secure form submission:', sanitized);
      toast({ title: "Success!", description: t('form.success') });
      setFormData({ name: '', phone: '', inquiry: '' });
      setIsLoading(false);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'name' && value.length > 50) return;
    if (name === 'phone' && value.length > 20) return;
    if (name === 'inquiry' && value.length > 1000) return;
    setFormData({ ...formData, [name]: value });
    if (errors.length > 0) setErrors([]);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto animate-on-scroll">
          <Card className="backdrop-blur-xl bg-white/70 border border-gray-200 shadow-2xl rounded-3xl overflow-hidden transition-all duration-500">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl md:text-5xl font-bold text-brand-primary mb-2">
                {t('contact.title')}
              </CardTitle>
              <CardDescription className="text-lg text-gray-600">
                {t('contact.subtitle')}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Name Field */}
                <div className="relative">
                  <FaUser className="absolute top-3.5 left-3 text-gray-400 text-lg" />
                  <Input
                    type="text"
                    name="name"
                    placeholder={t('form.name')}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={50}
                    className="pl-10 h-12 text-lg rounded-xl border focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 transition-all"
                  />
                </div>

                {/* Phone Field */}
                <div className="relative">
                  <FaPhone className="absolute top-3.5 left-3 text-gray-400 text-lg" />
                  <Input
                    type="tel"
                    name="phone"
                    placeholder={t('form.phone')}
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    maxLength={20}
                    className="pl-10 h-12 text-lg rounded-xl border focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 transition-all"
                  />
                </div>

                {/* Inquiry Field */}
                <div className="relative">
                  <FaRegCommentDots className="absolute top-3 left-3 text-gray-400 text-lg" />
                  <Textarea
                    name="inquiry"
                    placeholder={t('form.inquiry')}
                    value={formData.inquiry}
                    onChange={handleChange}
                    rows={4}
                    maxLength={1000}
                    className="pl-10 pt-3 text-lg rounded-xl border focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 transition-all resize-none"
                  />
                </div>

                {/* Errors */}
                {errors.length > 0 && (
                  <div className="bg-red-100 border border-red-300 rounded-lg p-3 text-red-700 text-sm">
                    <ul>
                      {errors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-14 text-lg font-semibold bg-brand-primary hover:bg-brand-primary-dark text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  {isLoading ? '⏳ Sending...' : t('form.submit')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* خلفية ديكورية لطيفة */}
      <div className="absolute -top-20 -left-20 w-60 h-60 bg-brand-primary/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-16 right-0 w-48 h-48 bg-purple-300/30 rounded-full blur-2xl animate-spin-slow"></div>
    </section>
  );
};

export default ContactForm;
