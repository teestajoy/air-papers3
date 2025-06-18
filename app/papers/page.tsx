'use client';
// ✅ Added About link
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Accordion from '../components/Accordion';
import Link from 'next/link';

type Summary = {
  summaryPath: string;
  summaryText: string | null;
  title: string;
  error?: string;
};

const ITEMS_PER_PAGE = 25;

function PapersContent() {
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentPage = parseInt(searchParams?.get('page') || '1', 10);

  useEffect(() => {
    fetch('/api/summaries')
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched data:", data);
        setSummaries(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = currentPage * ITEMS_PER_PAGE;
  const paginatedSummaries = summaries.slice(startIndex, endIndex);

  const hasPrevious = currentPage > 1;
  const hasNext = endIndex < summaries.length;

  return (
    <main className="main-container">
      <header className="header">
        <div className="logo">AIR PAPERS</div>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/papers">Papers</Link>
          <Link href="/about">About</Link> {/* ✅ Added About link */}
        </nav>
      </header>

      <section className="main">
        <div className="accordion-wrapper">
          {loading ? (
            <p>Loading summaries...</p>
          ) : paginatedSummaries.length === 0 ? (
            <p>No summaries found.</p>
          ) : (
            <>
              {paginatedSummaries.map((summary, idx) => (
                <Accordion
                  key={idx}
                  title={summary.title}
                  content={
                    summary.summaryText ?? 
                    `Failed to load summary: ${summary.error ?? 'Unknown error'}`
                  }
                />
              ))}

              <div className="pagination">
                {hasPrevious && (
                  <button onClick={() => router.push(`/papers?page=${currentPage - 1}`)}>
                    Previous Page
                  </button>
                )}
                {hasNext && (
                  <button onClick={() => router.push(`/papers?page=${currentPage + 1}`)}>
                    Next Page
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default function PapersPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PapersContent />
    </Suspense>
  );
}
