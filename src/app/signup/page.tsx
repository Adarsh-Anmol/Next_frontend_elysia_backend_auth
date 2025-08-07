'use client';

import { useState } from 'react';
import { signup } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signup(email, password);
      router.push('/dashboard');
    } catch {
      setError('Signup failed');
    }
  };

  return (
    <main className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Sign Up</h2>
      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        <input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2" />
        <input type="password" required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border p-2" />
        <button type="submit" className="bg-green-600 text-white p-2">Sign Up</button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
    </main>
  );
}
