'use client';

import { useState } from 'react';
import { login } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch {
      setError('Login failed');
    }
  };

  return (
    <main className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Login</h2>
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2" />
        <input type="password" required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border p-2" />
        <button type="submit" className="bg-blue-600 text-white p-2">Login</button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
    </main>
  );
}
