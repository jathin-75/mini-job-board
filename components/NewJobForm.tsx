'use client';
import { useFormStatus } from 'react-dom';
import { useActionState, useState } from 'react';
import { createJobAction, type CreateJobState } from '@/app/actions';
const initialState: CreateJobState = null;
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-accent text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
    >
      {pending ? 'Posting...' : 'Post job'}
    </button>
  );
}
function Field({
  name,
  label,
  type = 'text',
  errors,
  clientError,
  textarea,
}: {
  name: string;
  label: string;
  type?: string;
  errors?: string[];
  clientError?: string;
  textarea?: boolean;
}) {
  const InputTag = textarea ? 'textarea' : 'input';
  return (
    <div>
      <label className="block text-sm font-medium text-ink mb-1">{label}</label>
      <InputTag
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? 5 : undefined}
        className="w-full border rounded-md px-3 py-2 text-sm"
      />
      {clientError && <p className="text-xs text-red-500 mt-1">{clientError}</p>}
      {errors?.map((e) => (
        <p key={e} className="text-xs text-red-500 mt-1">
          {e}
        </p>
      ))}
    </div>
  );
}
export default function NewJobForm() {
  const [state, formAction] = useActionState(createJobAction, initialState);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const title = (form.elements.namedItem('title') as HTMLInputElement).value.trim();
    const salary = (form.elements.namedItem('salary') as HTMLInputElement).value;
    const next: Record<string, string> = {};
    if (!title) next.title = 'Title is required';
    if (!salary || Number(salary) <= 0) next.salary = 'Salary must be a positive number';
    setClientErrors(next);
    if (Object.keys(next).length > 0) {
      e.preventDefault();
    }
  }
  return (
    <form action={formAction} onSubmit={handleSubmit} className="space-y-4">
      <Field name="title" label="Job title" errors={state?.errors?.title} clientError={clientErrors.title} />
      <Field name="company" label="Company" errors={state?.errors?.company} />
      <Field name="location" label="Location" errors={state?.errors?.location} />
      <Field
        name="salary"
        label="Salary (USD/year)"
        type="number"
        errors={state?.errors?.salary}
        clientError={clientErrors.salary}
      />
      <Field name="description" label="Description" textarea errors={state?.errors?.description} />
      {state?.message && !state.errors && (
        <p className="text-sm text-red-500">{state.message}</p>
      )}
      <SubmitButton />
    </form>
  );
}
