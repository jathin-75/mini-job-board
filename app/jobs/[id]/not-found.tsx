import Link from 'next/link';
export default function JobNotFound() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-20 text-center">
      <h1 className="text-xl font-semibold text-ink">Job not found</h1>
      <p className="text-gray-500 mt-2">
        This listing may have been removed or the link is incorrect.
      </p>
      <Link href="/jobs" className="text-accent hover:underline mt-4 inline-block">
        Browse all jobs
      </Link>
    </main>
  );
}
