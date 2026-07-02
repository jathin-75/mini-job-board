import Link from 'next/link';
import { listJobs } from '@/lib/jobs';
import JobFilters from '@/components/JobFilters';

export const dynamic = 'force-dynamic';

interface PageProps {
  searchParams: Promise<{ search?: string; location?: string; page?: string }>;
}

export default async function JobsPage({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;
  const search = resolvedSearchParams.search ?? '';
  const location = resolvedSearchParams.location ?? '';
  const page = Number(resolvedSearchParams.page ?? '1');
  const { jobs, total, totalPages } = await listJobs({ search, location, page });

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-ink">Job Board</h1>
        <Link
          href="/jobs/new"
          className="bg-accent text-white px-4 py-2 rounded-md text-sm font-medium hover:opacity-90"
        >
          Post a job
        </Link>
      </div>
      <JobFilters defaultSearch={search} defaultLocation={location} />
      <p className="text-sm text-gray-500 my-4">
        {total} job{total === 1 ? '' : 's'} found
      </p>
      {jobs.length === 0 ? (
        <div className="border border-dashed rounded-lg p-10 text-center text-gray-500">
          No jobs match your filters. Try broadening your search.
        </div>
      ) : (
        <ul className="space-y-3">
          {jobs.map((job) => (
            <li key={job.id}>
              <Link
                href={`/jobs/${job.id}`}
                className="block border rounded-lg p-4 hover:border-accent transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-semibold text-ink">{job.title}</h2>
                    <p className="text-sm text-gray-500">
                      {job.company} - {job.location}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-accent">
                    ${job.salary.toLocaleString()}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const params = new URLSearchParams();
            if (search) params.set('search', search);
            if (location) params.set('location', location);
            params.set('page', String(p));
            return (
              <Link
                key={p}
                href={`/jobs?${params.toString()}`}
                className={`px-3 py-1 rounded-md text-sm border ${
                  p === page ? 'bg-accent text-white border-accent' : 'hover:bg-gray-50'
                }`}
              >
                {p}
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}