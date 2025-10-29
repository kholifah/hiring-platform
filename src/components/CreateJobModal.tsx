'use client';
import React, { useState, useMemo } from 'react';
import { Dialog } from '@headlessui/react';
import { Button } from '@/components/ui/button';
import { Job, JobRequirement } from '@/lib/localDB/types';
import { X } from 'lucide-react';

type RequirementMode = 'Mandatory' | 'Optional' | 'Off';

const initialRequirements = {
  fullName: 'Mandatory' as RequirementMode,
  photoProfile: 'Mandatory' as RequirementMode,
  gender: 'Mandatory' as RequirementMode,
  domicile: 'Optional' as RequirementMode,
  email: 'Mandatory' as RequirementMode,
  phoneNumber: 'Mandatory' as RequirementMode,
  linkedinLink: 'Mandatory' as RequirementMode,
  dateOfBirth: 'Off' as RequirementMode,
};

export function CreateJobModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (jobData: Omit<Job, 'id' | 'created_at'>) => void;
}) {
  const [form, setForm] = useState({
    title: '',
    jobType: 'Full-time',
    description: '',
    candidateNeeded: '1',
    salaryMin: '',
    salaryMax: '',
  });

  const [requirements, setRequirements] = useState(initialRequirements);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  }

  
  const validate = () => {
    const newErrors: Partial<Record<keyof typeof form, string>> = {};
    if (!form.title.trim()) newErrors.title = 'Job title is required.';
    if (!form.jobType.trim()) newErrors.jobType = 'Job type is required.';
    if (!form.description.trim()) newErrors.description = 'Job description is required.';
    if (!form.salaryMin) newErrors.salaryMin = 'Minimum salary is required.';
    if (!form.salaryMax) newErrors.salaryMax = 'Maximum salary is required.';
    if (Number(form.salaryMax) < Number(form.salaryMin)) newErrors.salaryMax = 'Maximum salary must be higher than minimum.';
    if (!form.candidateNeeded || Number(form.candidateNeeded) < 1) newErrors.candidateNeeded = 'At least 1 candidate required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const RequirementSelector = ({ label, field }: { label: string; field: keyof typeof initialRequirements }) => {
    const modes: RequirementMode[] = ['Mandatory', 'Optional', 'Off'];
    return (
      <div className="flex justify-between items-center py-2 border-b border-gray-100">
        <span className="text-sm text-gray-700">{label}</span>
        <div className="flex space-x-1 p-0.5 rounded-lg bg-gray-100">
          {modes.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setRequirements({ ...requirements, [field]: mode })}
              className={`text-xs font-medium px-3 py-1 rounded-md transition-colors duration-100 ease-in-out ${
                requirements[field] === mode
                  ? 'bg-white shadow-sm text-teal-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
    );
  };

  
  const jobRequirements: JobRequirement[] = useMemo(() => {
    return (Object.keys(requirements) as Array<keyof typeof initialRequirements>)
      .map(key => ({
        field: key,
        mode: requirements[key],
      }))
      .filter(req => req.mode !== 'Off');
  }, [requirements]);

  function handleSubmit() {
    if (!validate()) {
      document.querySelector('.border-red-500')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setIsSubmitting(true);

    const jobDataToCreate: Omit<Job, 'id' | 'created_at'> = {
      slug: form.title.toLowerCase().replace(/\s+/g, '-'),
      title: form.title,
      status: 'active',
      job_type: form.jobType,
      description: form.description,
      candidate_needed: Number(form.candidateNeeded),
      salary_range: {
        min: Number(form.salaryMin),
        max: Number(form.salaryMax),
        currency: 'Rp',
        display_text: `Rp${Number(form.salaryMin).toLocaleString('id-ID')} - Rp${Number(form.salaryMax).toLocaleString('id-ID')}`,
      },
      requirements: jobRequirements,
    };

    onCreate(jobDataToCreate);
    setIsSubmitting(false);
    setForm({
      title: '',
      jobType: 'Full-time',
      description: '',
      candidateNeeded: '1',
      salaryMin: '',
      salaryMax: '',
    });
    setRequirements(initialRequirements);
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/40 transition-opacity" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl bg-white shadow-2xl overflow-hidden">
          
          
          <div className="flex justify-between items-center p-6 border-b">
            <Dialog.Title className="text-xl font-semibold text-gray-900">Job Opening</Dialog.Title>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="h-6 w-6" />
            </button>
          </div>

          
          <div className="p-6 space-y-6 flex-grow overflow-y-auto">
            
            <div className="space-y-4">
              {/* Job Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Front End Developer"
                  className={`w-full border p-2.5 rounded-lg focus:ring-teal-500 focus:border-teal-500 ${
                    errors.title ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
              </div>

              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                  className={`w-full border p-2.5 rounded-lg focus:ring-teal-500 focus:border-teal-500 ${
                    errors.jobType ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
                {errors.jobType && <p className="text-red-500 text-sm mt-1">{errors.jobType}</p>}
              </div>

              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the job responsibilities..."
                  className={`w-full border p-2.5 h-36 rounded-lg resize-none focus:ring-teal-500 focus:border-teal-500 ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
              </div>

              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Number of Candidates <span className="text-red-500">*</span>
                </label>
                <input
                  name="candidateNeeded"
                  type="number"
                  value={form.candidateNeeded}
                  onChange={handleChange}
                  min="1"
                  className={`w-full border p-2.5 rounded-lg focus:ring-teal-500 focus:border-teal-500 ${
                    errors.candidateNeeded ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.candidateNeeded && <p className="text-red-500 text-sm mt-1">{errors.candidateNeeded}</p>}
              </div>
            </div>

            
            <div className="pt-2 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Job Salary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Minimum Salary</label>
                  <input
                    name="salaryMin"
                    type="number"
                    value={form.salaryMin}
                    onChange={handleChange}
                    className={`w-full border p-2.5 rounded-lg focus:ring-teal-500 focus:border-teal-500 ${
                      errors.salaryMin ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.salaryMin && <p className="text-red-500 text-sm mt-1">{errors.salaryMin}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Maximum Salary</label>
                  <input
                    name="salaryMax"
                    type="number"
                    value={form.salaryMax}
                    onChange={handleChange}
                    className={`w-full border p-2.5 rounded-lg focus:ring-teal-500 focus:border-teal-500 ${
                      errors.salaryMax ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.salaryMax && <p className="text-red-500 text-sm mt-1">{errors.salaryMax}</p>}
                </div>
              </div>
            </div>

            
            <div className="p-4 border border-gray-200 space-y-2 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Profile Information Required</h3>
              <div className="space-y-1">
                <RequirementSelector label="Full Name" field="fullName" />
                <RequirementSelector label="Photo Profile" field="photoProfile" />
                <RequirementSelector label="Gender" field="gender" />
                <RequirementSelector label="Domicile" field="domicile" />
                <RequirementSelector label="Email" field="email" />
                <RequirementSelector label="Phone Number" field="phoneNumber" />
                <RequirementSelector label="LinkedIn Link" field="linkedinLink" />
                <RequirementSelector label="Date of Birth" field="dateOfBirth" />
              </div>
            </div>
          </div>

          
          <div className="flex justify-end p-4 border-t bg-gray-50">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-md px-6 py-2.5 ${
                isSubmitting ? 'opacity-60 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? 'Publishing...' : 'Publish Job'}
            </Button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
