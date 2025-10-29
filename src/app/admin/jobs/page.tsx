'use client';
import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { useMockDB } from '@/lib/localDB/useMockDB';
import { Job } from '@/lib/localDB/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AdminJobCard } from '@/components/AdminJobCard';
import { CreateJobModal } from '../../../components/CreateJobModal';
import { Search, CheckCircle2, X, Loader2 } from 'lucide-react';

// --- Recruit Card Component ---
function RecruitCard({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <div
      className="rounded-lg shadow-lg p-6 text-white relative overflow-hidden"
      style={{ backgroundColor: '#1f2937' }} // Dark Gray/Blue for sidebar card
    >
      <div className="relative z-10">
        <h3 className="text-lg font-semibold">Recruit the best candidates</h3>
        <p className="text-sm text-gray-200 mt-1 mb-5">
          Create jobs, invite, and hire with ease
        </p>
        <Button
          onClick={onOpenModal}
          className="w-full bg-teal-600 text-white hover:bg-teal-700 font-semibold"
        >
          Create a new job
        </Button>
      </div>
    </div>
  );
}

// --- Main Page Component ---
export default function AdminJobListPage() {
  const { jobs, addJob, loading } = useMockDB();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const filteredJobs = useMemo(() => {
    if (!query.trim()) return jobs;
    return jobs.filter((j) =>
      j.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [jobs, query]);

  async function handleCreateJob(jobData: Omit<Job, 'id' | 'created_at'>) {
    try {
      const jobDataWithDate = { ...jobData, created_at: new Date().toISOString() };

      const newJob: Job = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        ...jobDataWithDate,
      };

      await addJob(newJob);
      
      setOpen(false);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
    } catch (err) {
      console.error('Failed to create job:', err);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
        <span className="ml-3 text-lg text-gray-700">Loading job data...</span>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto -mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search by job details"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="bg-white p-3 pl-4 pr-10 w-full rounded-lg shadow-sm border-gray-200 h-12"
                />
                <Search className="absolute h-5 w-5 text-gray-400 right-4 top-1/2 -translate-y-1/2" />
              </div>

              {!filteredJobs.length ? (
                <div className="text-center text-gray-500 py-20 bg-white rounded-lg shadow-sm">
                  <Image
                    src="/empty-jobs.svg"
                    alt="Empty"
                    width={192}
                    height={192}
                    className="mx-auto mb-4"
                  />
                  <h3 className="text-lg font-semibold">
                    No job postings yet.
                  </h3>
                  <p className="text-sm mt-1">
                    Click "Create a new job" to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredJobs.map((job) => (
                    <AdminJobCard key={job.id} job={job} />
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <RecruitCard onOpenModal={() => setOpen(true)} />
            </div>
          </div>
        </main>
      </div>

      {showSuccessToast && (
        <div className="fixed bottom-6 left-6 bg-white p-4 rounded-lg shadow-lg flex items-center border-l-4 border-green-500 z-50">
          <CheckCircle2 className="h-5 w-5 text-green-500 mr-3" />
          <p className="text-sm font-medium text-gray-800">
            Job vacancy successfully created
          </p>
          <button
            onClick={() => setShowSuccessToast(false)}
            className="ml-5 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <CreateJobModal
        open={open}
        onClose={() => setOpen(false)}
        onCreate={handleCreateJob}
      />
    </>
  );
}
