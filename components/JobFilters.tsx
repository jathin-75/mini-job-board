'use client';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useState, useTransition, useEffect, useRef } from 'react';
export default function JobFilters({
  defaultSearch,
  defaultLocation,
}: {
  defaultSearch: string;
  defaultLocation: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(defaultSearch);
  const [location, setLocation] = useState(defaultLocation);
  const [isPending, startTransition] = useTransition();
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  function updateUrl(nextSearch: string, nextLocation: string) {
    const params = new URLSearchParams(searchParams.toString());
    nextSearch ? params.set('search', nextSearch) : params.delete('search');
    nextLocation ? params.set('location', nextLocation) : params.delete('location');
    params.delete('page');
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
  }
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => updateUrl(search, location), 300);
    return () => clearTimeout(debounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, location]);
  return (
    <div className="flex gap-3">
      <input
        type="text"
        placeholder="Search title, company, description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 border rounded-md px-3 py-2 text-sm"
      />
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="w-48 border rounded-md px-3 py-2 text-sm"
      />
      {isPending && <span className="text-xs text-gray-400 self-center">Searching...</span>}
    </div>
  );
}
