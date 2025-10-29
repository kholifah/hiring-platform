// app/page.tsx
import Link from 'next/link';
import { JobAPI } from '@/lib/dataService';
import { useAuth } from './providers';

export default function Home() {
  const jobs = JobAPI.list();
  // This is a server component normally; using client link for brevity in this mock.
  return (
    <main className="p-8 max-w-4xl mx-auto">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Job List</h1>
        <div className="flex gap-2">
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>
      </header>

      {jobs.length === 0 ? (
        <div className="text-center p-12 border rounded">
          <img src="/images/empty-state-illustration.svg" alt="empty" className="mx-auto w-48" />
          <h3 className="mt-6 font-medium">No job openings available</h3>
          <p className="text-sm text-gray-500">Please check back later or create a new job.</p>
          <div className="mt-4"><Link href="/admin/create-job" className="px-4 py-2 bg-primary text-white rounded">Create Job</Link></div>
        </div>
      ) : (
        <ul className="space-y-4">
          {jobs.map(j => (
            <li key={j.id} className="border p-4 rounded flex justify-between items-center">
              <div>
                <h3 className="font-medium">{j.title}</h3>
                <p className="text-sm text-gray-600">{j.salary_range?.display_text}</p>
              </div>
              <div className="flex gap-2">
                <Link href={`/jobs/${j.id}`} className="text-primary">Apply</Link>
                <Link href={`/admin/create-job?edit=${j.id}`} className="text-gray-600">Manage</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
