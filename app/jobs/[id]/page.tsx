import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getJob } from '@/lib/jobs';
import DeleteJobButton from '@/components/DeleteJobButton';

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getJob(id);

  if (!job) {
    notFound();
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <Link href="/jobs" className="text-sm text-accent hover:underline">
        ← Back to all jobs
      </Link>

      <div className="mt-4 border rounded-lg p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-ink">{job.title}</h1>
            <p className="text-gray-500 mt-1">
              {job.company} - {job.location}
            </p>
          </div>
          <span className="text-lg font-semibold text-accent">
            ${job.salary.toLocaleString()}
          </span>
        </div>

        <p className="mt-6 whitespace-pre-wrap text-gray-700">{job.description}</p>

        <div className="mt-8 pt-4 border-t flex justify-between items-center">
          <span className="text-xs text-gray-400">
            Posted {new Date(job.createdAt).toLocaleDateString()}
          </span>
          <DeleteJobButton id={job.id} />
        </div>
      </div>
    </main>
  );
}