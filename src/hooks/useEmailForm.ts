import { useState, FormEvent } from 'react';

export function useEmailForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  return {
    email,
    setEmail,
    status,
    handleSubmit,
  };
}
