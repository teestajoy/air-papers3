'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f3ef] text-gray-900">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-semibold text-[#1f1f53]">AIR PAPERS</h1>
        <nav className="space-x-6 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/pages" className="hover:underline">Papers</Link>
          <Link href="/about" className="hover:underline">About</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-20 bg-[#0c0435] text-white mx-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 underline decoration-sky-400">
          YOUR INFORMATION IN A CAPSULE
        </h2>
        <div className="flex flex-col sm:flex-row gap-6">
          <Link
            href="/pages"
            className="bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition"
          >
            START BROWSING
          </Link>
          <Link
            href="/about"
            className="bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition"
          >
            ABOUT US
          </Link>
        </div>
      </section>
    </main>
  );
}