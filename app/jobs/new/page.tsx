import NewJobForm from '@/components/NewJobForm';
export default function NewJobPage() {
  return (
    <main className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-ink mb-6">Post a job</h1>
      <NewJobForm />
    </main>
  );
}
