import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <h1 className="text-4xl font-extrabold text-ink tracking-tight sm:text-5xl">
        Welcome to the <span className="text-blue-600">Mini Job Board</span>
      </h1>
      <p className="mt-4 max-w-md text-base text-gray-500 sm:text-lg">
        Find your next tech role or post openings to source incredible talent instantly.
      </p>
      <div className="mt-8 flex gap-4 justify-center">
        <Link
          href="/login"
          className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Sign In
        </Link>
        <Link
          href="/jobs"
          className="rounded-md bg-white border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
        >
          Browse Jobs
        </Link>
      </div>
    </main>
  );
}
