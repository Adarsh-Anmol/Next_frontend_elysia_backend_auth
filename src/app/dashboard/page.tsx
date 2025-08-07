'use client';

import { useEffect, useState } from 'react';
import { getUser, logout } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getUser().then((userData) => {
      if (!userData) {
        router.push('/login');
      } else {
        setUser(userData);
        setLoading(false);
      }
    });
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (loading) return <p className="p-6 justify-center items-center text-center">Loading...</p>;

  return (
    <main className="p-6">
      <h1 className="text-2xl justify-center items-center text-center">Dashboard</h1>
      <p className="mb-4 justify-center items-center text-center">Welcome, {user?.email}</p>
      <div className="justify-center items-center text-center">
        <button onClick={handleLogout} className="text-red-600 underline">Logout</button>
      </div>  
    </main>
  );
}
