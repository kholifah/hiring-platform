'use client';
import React from 'react';
import { useParams } from 'next/navigation';
import { useMockDB } from '@/lib/localDB/useMockDB';
import CandidateTable from '@/components/CandidateTable';
import { ChevronRight, Settings, Loader2 } from 'lucide-react';

export default function JobDetailPage() {
  const { id } = useParams();
  const jobId = id as string;

  const { loading, getJobById, getCandidatesByJob } = useMockDB();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
        <span className="ml-3 text-lg text-gray-700">Loading job data...</span>
      </div>
    );
  }

  const job = getJobById(jobId);
  const candidates = getCandidatesByJob(jobId);
  console.log('candidates list : ', candidates)

  if (!job) {
    return (
      <div className="max-w-5xl mx-auto p-6 bg-gray-50 min-h-screen">
        <div className="text-center py-12 text-gray-500 bg-white rounded-lg shadow-sm mt-12">
          Job with ID "{jobId}" not found. Ensure the ID in the URL matches a seeded job (e.g., /admin/jobs/job-1).
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-12">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm mb-6" aria-label="Breadcrumb">
          <a href="/admin/jobs" className="text-gray-500 hover:text-gray-700">Job List</a>
          <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />
          <span className="font-medium text-gray-800">Manage Candidate</span>
        </nav>

        <div className="flex justify-between items-start mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Manage Job</h1>
          <Settings className="w-6 h-6 text-gray-400 hover:text-gray-600 cursor-pointer" />
        </div>

        <div className="bg-white rounded-t-xl border-b border-gray-200">
          <div className="flex text-sm font-medium text-center text-gray-500">
            <div className="py-3 px-6 text-teal-600 border-b-2 border-teal-600 font-semibold">
              Manage Candidate
            </div>
            <div className="py-3 px-6 border-b-2 border-transparent text-gray-400">
              Job Details
            </div>
          </div>
        </div>

        <div className="py-4 px-2 text-lg font-semibold text-gray-800">
          {job.title}
        </div>

        <CandidateTable jobId={job.id} candidates={candidates} />
      </div>
    </div>
  );
}
