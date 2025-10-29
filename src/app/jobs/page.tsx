'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Briefcase, MapPin, DollarSign } from 'lucide-react';
import { useMockDB } from '@/lib/localDB/useMockDB';
import type { Job } from '@/lib/localDB/types';

export default function JobsPage() {
  const { jobs, loading } = useMockDB();
  const [activeJob, setActiveJob] = useState<Job | null>(null);

  // Auto-select first job after loading
  useEffect(() => {
    if (jobs.length && !activeJob) setActiveJob(jobs[0]);
  }, [jobs, activeJob]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <svg
          className="animate-spin h-8 w-8 text-teal-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4zm2 5.29A7.96 7.96 0 014 12H0c0 3.04 1.13 5.82 3 7.94l3-2.65z"
          ></path>
        </svg>
        <p className="ml-3 text-gray-600">Loading job postings...</p>
      </div>
    );
  }

  if (!jobs.length) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
        <img
          src="/emptystate/jobs-empty.svg"
          alt="No jobs"
          className="w-64 mb-6"
        />
        <p className="text-gray-500">No available jobs yet.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10">
      <div className="w-full max-w-6xl flex space-x-6">
        {/* Left Column: Job List */}
        <div className="w-1/3 space-y-4">
          <h1 className="text-xl font-semibold text-gray-700 mb-2">Available Jobs</h1>

          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => setActiveJob(job)}
              className={`bg-white rounded-xl border p-4 space-y-3 cursor-pointer transition ${
                activeJob?.id === job.id
                  ? 'border-teal-500 shadow-lg'
                  : 'border-gray-200 hover:border-teal-200'
              }`}
            >
              <h2 className="text-lg font-bold text-gray-800">{job.title}</h2>
              <div className="text-gray-500 text-sm space-y-1">
                <p className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" /> Jakarta
                </p>
                <p className="flex items-center">
                  <DollarSign className="w-4 h-4 mr-2" /> {job.salary_range.display_text}
                </p>
                <p className="flex items-center">
                  <Briefcase className="w-4 h-4 mr-2" /> Full-Time
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Job Detail */}
        <div className="w-2/3">
          {activeJob && (
            <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
              {/* Header */}
              <div className="flex justify-between items-start border-b pb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{activeJob.title}</h1>
                  <p className="text-lg text-teal-600 font-medium">hiring Platform</p>
                </div>
                <Link
                  href={`/jobs/apply/${activeJob.id}`}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-150 shadow-md"
                >
                  Apply
                </Link>
              </div>

              {/* Details */}
              <div className="flex space-x-8 text-sm text-gray-600">
                <div className="flex items-center">
                  <Briefcase className="w-4 h-4 mr-2 text-teal-500" /> Full-Time
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-teal-500" /> Jakarta
                </div>
                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 mr-2 text-teal-500" /> {activeJob.salary_range.display_text}
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Job Description</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Develop, test, and maintain responsive web applications using modern front-end technologies.</li>
                  <li>Collaborate with UI/UX designers to translate wireframes and prototypes into functional code.</li>
                  <li>Integrate front-end components with APIs and backend services.</li>
                  <li>Ensure cross-browser compatibility and optimize performance.</li>
                  <li>Write clean, reusable, and maintainable code.</li>
                  <li>Participate in Agile/Scrum ceremonies and contribute to planning and retrospectives.</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
