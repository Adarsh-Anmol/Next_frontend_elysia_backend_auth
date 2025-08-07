// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6 text-center">
      <h1 className="text-3xl mb-4">Welcome to Auth Test</h1>
      <p className="mb-4">Please <Link href="/login" className="text-blue-600 underline">Login</Link> or <Link href="/signup" className="text-blue-600 underline">Sign Up</Link> to continue.</p>
    </main>
  );
}
