import { useState, FormEvent } from 'react';

export interface ConsultationFormData {
  name: string;
  email: string;
  phone?: string;
}

export function useConsultationForm() {
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleBookingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!bookingEmail || !bookingName) return;

    setBookingStatus('submitting');
    setErrorMessage(null);

    const scriptUrl = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL as string | undefined;

    const payload: ConsultationFormData = {
      name: bookingName.trim(),
      email: bookingEmail.trim(),
      phone: bookingPhone.trim(),
    };

    try {
      if (scriptUrl) {
        await fetch(scriptUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });
      } else {
        // Fallback delay for testing when env variable is not set
        console.warn('VITE_GOOGLE_APPS_SCRIPT_URL is not set. Simulating form submission.');
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      setBookingStatus('success');
    } catch (error: unknown) {
      console.error('Failed to submit form to Google Apps Script:', error);
      setBookingStatus('error');
      setErrorMessage('Не вдалося відправити форму. Спробуйте ще раз.');
    }
  };

  return {
    bookingName,
    setBookingName,
    bookingEmail,
    setBookingEmail,
    bookingPhone,
    setBookingPhone,
    bookingStatus,
    errorMessage,
    handleBookingSubmit,
  };
}
