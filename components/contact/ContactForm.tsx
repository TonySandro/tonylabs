"use client";

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export function ContactForm() {
  const t = useTranslations('ContactPage');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', subject: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = t('validationRequired');
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = t('validationRequired');
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('validationEmail');
      isValid = false;
    }

    if (!formData.subject.trim()) {
      newErrors.subject = t('validationRequired');
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = t('validationRequired');
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <Card className="bg-card border-border/20 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />
      <CardContent className="pt-8">
        <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">
          {t('formTitle')}
        </h2>

        {status === 'success' && (
          <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-start gap-3 animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
            <p className="text-sm font-medium">{t('successMessage')}</p>
          </div>
        )}

        {status === 'error' && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl flex items-start gap-3 animate-fadeIn">
            <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
            <p className="text-sm font-medium">{t('errorMessage')}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {t('nameLabel')}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t('namePlaceholder')}
              disabled={status === 'loading'}
              className={`w-full h-11 px-4 rounded-lg bg-background border text-white text-sm placeholder-muted-foreground/50 focus:outline-none transition-all duration-300 ${errors.name
                ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                : 'border-border/30 focus:border-primary focus:ring-1 focus:ring-primary'
                }`}
            />
            {errors.name && <span className="text-xs text-red-400 mt-0.5">{errors.name}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {t('emailLabel')}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t('emailPlaceholder')}
              disabled={status === 'loading'}
              className={`w-full h-11 px-4 rounded-lg bg-background border text-white text-sm placeholder-muted-foreground/50 focus:outline-none transition-all duration-300 ${errors.email
                ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                : 'border-border/30 focus:border-primary focus:ring-1 focus:ring-primary'
                }`}
            />
            {errors.email && <span className="text-xs text-red-400 mt-0.5">{errors.email}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="subject" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {t('subjectLabel')}
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder={t('subjectPlaceholder')}
              disabled={status === 'loading'}
              className={`w-full h-11 px-4 rounded-lg bg-background border text-white text-sm placeholder-muted-foreground/50 focus:outline-none transition-all duration-300 ${errors.subject
                ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                : 'border-border/30 focus:border-primary focus:ring-1 focus:ring-primary'
                }`}
            />
            {errors.subject && <span className="text-xs text-red-400 mt-0.5">{errors.subject}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {t('messageLabel')}
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={t('messagePlaceholder')}
              disabled={status === 'loading'}
              rows={5}
              className={`w-full p-4 rounded-lg bg-background border text-white text-sm placeholder-muted-foreground/50 focus:outline-none transition-all duration-300 resize-none ${errors.message
                ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                : 'border-border/30 focus:border-primary focus:ring-1 focus:ring-primary'
                }`}
            />
            {errors.message && <span className="text-xs text-red-400 mt-0.5">{errors.message}</span>}
          </div>

          <Button
            type="submit"
            disabled={status === 'loading'}
            className="w-full h-12 shadow-lg shadow-primary/20 flex items-center justify-center font-bold"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t('sendingButton')}
              </>
            ) : (
              t('sendButton')
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
