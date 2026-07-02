import { prisma } from './prisma';
import type { JobInput } from './validation';
const PAGE_SIZE = 10;
export interface ListJobsParams {
  search?: string;
  location?: string;
  page?: number;
}
export async function listJobs({ search, location, page = 1 }: ListJobsParams) {
  const where = {
    AND: [
      search
        ? {
            OR: [
              { title: { contains: search } },
              { company: { contains: search } },
              { description: { contains: search } },
            ],
          }
        : {},
      location ? { location: { contains: location } } : {},
    ],
  };
  const safePage = Math.max(1, page);
  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (safePage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.job.count({ where }),
  ]);
  return {
    jobs,
    total,
    page: safePage,
    pageSize: PAGE_SIZE,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
  };
}
export async function getJob(id: string) {
  return prisma.job.findUnique({ where: { id } });
}
export async function createJob(data: JobInput) {
  return prisma.job.create({ data });
}
export async function deleteJob(id: string) {
  return prisma.job.delete({ where: { id } });
}
