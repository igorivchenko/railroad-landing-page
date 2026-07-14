import { useState, FormEvent } from 'react';

export function useConsultationForm() {
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleBookingSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!bookingEmail || !bookingName) return;

    setBookingStatus('submitting');
    setTimeout(() => {
      setBookingStatus('success');
    }, 1500);
  };

  return {
    bookingName,
    setBookingName,
    bookingEmail,
    setBookingEmail,
    bookingPhone,
    setBookingPhone,
    bookingStatus,
    handleBookingSubmit,
  };
}
