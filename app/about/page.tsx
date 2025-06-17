'use client';

import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="container">
      {/* Header */}
      <div className="header">
        <div className="logo">AIR PAPERS</div>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/papers">Papers</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>

      {/* About Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">About Air Papers</h1>
        <p className="hero-description">
          Air Papers is a platform that simplifies research paper discovery.
          We summarize long academic documents into digestible insights using AI,
          so you spend less time reading and more time understanding.
        </p>
        <div>
          <Link href="/" className="hero-button">Go Home</Link>
          <Link href="/papers" className="hero-button">Browse Papers</Link>
        </div>
      </section>
    </main>
  );
}
