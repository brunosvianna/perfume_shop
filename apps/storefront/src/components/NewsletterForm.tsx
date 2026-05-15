'use client';

import { useState } from 'react';

type Status = 'idle' | 'pending' | 'success' | 'error';

export function NewsletterForm({ variant = 'footer' }: { variant?: 'footer' | 'hero' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setStatus('pending');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: variant }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus('success');
      setMessage('Pronto. Você entrou na lista VIP de pré-lançamento.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Algo deu errado. Tente novamente em instantes.');
    }
  }

  const tone = variant === 'hero' ? 'text-obsidian' : 'text-cream';
  const inputBg = variant === 'hero' ? 'bg-cream/60' : 'bg-cream/10';
  const inputBorder = variant === 'hero' ? 'border-iris-deep/20' : 'border-cream/30';

  return (
    <form onSubmit={onSubmit} className={`w-full ${tone}`} aria-label="Inscrição na newsletter">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`newsletter-${variant}`} className="sr-only">
          Seu e-mail
        </label>
        <input
          id={`newsletter-${variant}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === 'pending' || status === 'success'}
          className={`flex-1 rounded-sm border ${inputBorder} ${inputBg} px-4 py-2.5 text-sm placeholder:opacity-60 focus:border-iris focus:outline-none focus:ring-1 focus:ring-iris`}
        />
        <button
          type="submit"
          disabled={status === 'pending' || status === 'success'}
          className="rounded-sm bg-iris-deep px-5 py-2.5 text-sm font-medium uppercase tracking-wider text-cream transition-colors hover:bg-iris-deep/90 disabled:opacity-50"
        >
          {status === 'pending' ? 'Enviando…' : 'Inscrever'}
        </button>
      </div>
      {status === 'success' && (
        <p className="mt-3 text-xs text-iris" role="status">
          {message}
        </p>
      )}
      {status === 'error' && (
        <p className="mt-3 text-xs text-red-400" role="alert">
          {message}
        </p>
      )}
      <p className={`mt-3 text-xs opacity-70`}>
        Ao se inscrever você concorda com nossa{' '}
        <a href="/politica-de-privacidade" className="underline underline-offset-2">
          Política de Privacidade
        </a>
        .
      </p>
    </form>
  );
}
