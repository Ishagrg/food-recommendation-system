import { useState } from 'react';
import { errorMessage } from '../api.js';
import TasteShape from './TasteShape.jsx';

const WELCOME_TASTES = { spicy: 5, sweet: 2, salty: 3, sour: 4 };

// The shared layout of the login and register pages.
export default function AuthPage({ title, button, onSubmit, children, footer }) {
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSending(true);
    try {
      await onSubmit(Object.fromEntries(new FormData(event.target)));
    } catch (failure) {
      setError(errorMessage(failure));
      setSending(false);
    }
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <TasteShape tastes={WELCOME_TASTES} label="" className="hidden w-full max-w-lg lg:block" />
      <div className="mx-auto w-full max-w-md">
        <h1 className="text-5xl font-bold sm:text-6xl">{title}</h1>
        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          {children}
          {error && <p role="alert" className="border-l-4 border-ink pl-3 font-medium">{error}</p>}
          <button type="submit" disabled={sending} className="button w-full">
            {sending ? 'One moment…' : button}
          </button>
        </form>
        <p className="mt-6 text-muted">{footer}</p>
      </div>
    </div>
  );
}
