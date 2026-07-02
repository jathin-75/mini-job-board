import { NextRequest, NextResponse } from 'next/server';
import { listJobs, createJob } from '@/lib/jobs';
import { jobInputSchema } from '@/lib/validation';
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') ?? undefined;
  const location = searchParams.get('location') ?? undefined;
  const page = Number(searchParams.get('page') ?? '1');
  const result = await listJobs({ search, location, page });
  return NextResponse.json(result);
}
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = jobInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const job = await createJob(parsed.data);
  return NextResponse.json(job, { status: 201 });
}
