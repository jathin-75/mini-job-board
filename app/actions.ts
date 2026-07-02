'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { jobInputSchema } from '@/lib/validation';
import { createJob, deleteJob } from '@/lib/jobs';
export type CreateJobState = {
  errors?: Record<string, string[]>;
  message?: string;
} | null;
export async function createJobAction(
  _prevState: CreateJobState,
  formData: FormData
): Promise<CreateJobState> {
  const raw = {
    title: formData.get('title'),
    company: formData.get('company'),
    location: formData.get('location'),
    salary: formData.get('salary'),
    description: formData.get('description'),
  };
  const parsed = jobInputSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      message: 'Please fix the errors below.',
    };
  }
  let job;
  try {
    job = await createJob(parsed.data);
  } catch (err) {
    return { message: 'Something went wrong saving the job. Please try again.' };
  }
  revalidatePath('/jobs');
  redirect(`/jobs/${job.id}`);
}
export async function deleteJobAction(id: string) {
  await deleteJob(id);
  revalidatePath('/jobs');
}
