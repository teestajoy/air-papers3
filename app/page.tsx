'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="container">
      {/* Header */}
      <header className="header">
        <div className="logo">AIR PAPERS</div>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/papers">Papers</Link>
          <Link href="/about">About</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">YOUR INFORMATION IN A CAPSULE</h1>
        <div className="hero-buttons">
          <Link href="/papers" className="hero-button">Start Browsing</Link>
          <Link href="/about" className="hero-button">About Us</Link>
        </div>
      </section>
    </main>
  );
}
