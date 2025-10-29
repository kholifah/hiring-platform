import React from 'react';
import { Button } from '@/components/ui/button';
import { Job } from '@/lib/localDB/types';

interface AdminJobCardProps {
  job: Job;
}

export function AdminJobCard({ job }: AdminJobCardProps) {
  const statusConfig: Record<Job['status'], string> = {
    active: 'bg-green-50 text-green-700', 
    inactive: 'bg-red-50 text-red-700', 
    draft: 'bg-yellow-50 text-yellow-700', 
  };

  const statusText = job.status.charAt(0).toUpperCase() + job.status.slice(1);
  const statusColor = statusConfig[job.status] || 'bg-gray-50 text-gray-700';

  const startDate = job.created_at
    ? new Date(job.created_at).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Unknown date';

  return (
    <div 
      className="
        bg-white 
        rounded-xl
        shadow-lg shadow-gray-100
        p-6
        flex flex-col sm:flex-row 
        justify-between 
        sm:items-center 
        space-y-4 sm:space-y-0
        border border-gray-100
      "
    >
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <div
            className={`
              inline-block 
              text-xs 
              font-semibold 
              px-3 py-1 
              rounded-lg
              ${statusColor}
            `}
          >
            {statusText}
          </div>
          <span className="text-sm text-gray-500">started on {startDate}</span>
        </div>
        
    
        <h2 className="font-semibold text-lg text-gray-900">
            {job.title}
        </h2>
        
    
        <p className="text-gray-600 text-base mt-1">
          {job.salary_range.display_text}
        </p>
      </div>
      
  
      <Button
        asChild
        className="
          bg-teal-500 text-white 
          hover:bg-teal-600 
          font-medium 
          px-5 py-2.5 
          rounded-lg
          shadow-md
        "
      >
        <a href={`/admin/jobs/${job.id}`}>Manage Job</a>
      </Button>
    </div>
  );
}