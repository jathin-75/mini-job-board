'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deleteJobAction } from '@/app/actions';
export default function DeleteJobButton({ id }: { id: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isDeleted, setIsDeleted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  function handleDelete() {
    if (!confirm('Delete this listing? This cannot be undone.')) return;
    setIsDeleted(true);
    setError(null);
    startTransition(async () => {
      try {
        await deleteJobAction(id);
        router.push('/jobs');
      } catch (err) {
        setIsDeleted(false);
        setError('Could not delete this job. Please try again.');
      }
    });
  }
  if (isDeleted) {
    return <p className="text-sm text-gray-400 italic">Deleting...</p>;
  }
  return (
    <div className="text-right">
      <button
        onClick={handleDelete}
        disabled={isPending}
        className="text-sm text-red-600 hover:underline disabled:opacity-50"
      >
        {isPending ? 'Deleting...' : 'Delete listing'}
      </button>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
