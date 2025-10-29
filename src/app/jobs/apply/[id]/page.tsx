'use client';
import React, { useState, useRef, useEffect } from 'react';
import * as handpose from '@tensorflow-models/handpose';
import '@tensorflow/tfjs';
import { ArrowLeft, Camera, X, Hand } from 'lucide-react';
import { useMockDB } from '@/lib/localDB/useMockDB';
import { Candidate } from '@/lib/localDB/types';

const useMockRouter = () => ({
  push: (path: string) => console.log(`[Router Mock] Navigating to: ${path}`),
  back: () => console.log('[Router Mock] Navigating back.'),
});

const useMockParams = () => ({ jobId: 'job-1' });

const CameraModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onCapture: (imageUri: string) => void;
}> = ({ isOpen, onClose, onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [model, setModel] = useState<handpose.HandPose | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [capturedImg, setCapturedImg] = useState<string | null>(null);


  useEffect(() => {
    if (isOpen) handpose.load().then(setModel).catch(() => setError('Failed to load model.'));
  }, [isOpen]);


  useEffect(() => {
    if (!isOpen) {
      stream?.getTracks().forEach((t) => t.stop());
      return;
    }
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'user' } })
      .then((s) => {
        setStream(s);
        if (videoRef.current) videoRef.current.srcObject = s;
      })
      .catch(() => setError('Camera permission denied.'));
  }, [isOpen]);


  useEffect(() => {
    if (!model || !videoRef.current) return;
    const interval = setInterval(async () => {
      if (!videoRef.current || videoRef.current.readyState < 2) return;
      const predictions = await model.estimateHands(videoRef.current);
      if (predictions.length > 0) {
        const lm = predictions[0].landmarks;
        const raised = countFingers(lm);
        if (raised === 3) startCountdown();
      }
    }, 300);
    return () => clearInterval(interval);
  }, [model]);

  const countFingers = (lm: number[][]): number => {
    const tips = [8, 12, 16, 20];
    const bases = [6, 10, 14, 18];
    return tips.filter((t, i) => lm[t][1] < lm[bases[i]][1]).length;
  };

  const startCountdown = () => {
    if (countdown !== null || capturedImg) return;
    setCountdown(3);
    let t = 3;
    const timer = setInterval(() => {
      t--;
      setCountdown(t);
      if (t === 0) {
        clearInterval(timer);
        setCountdown(null);
        capture();
      }
    }, 700);
  };

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const v = videoRef.current;
    const c = canvasRef.current;
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.scale(-1, 1);
    ctx.drawImage(v, -c.width, 0, c.width, c.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const uri = c.toDataURL('image/png');
    setCapturedImg(uri);
  };

  const handleSave = () => {
    if (capturedImg) {
      onCapture(capturedImg);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-xl p-6 w-11/12 max-w-lg shadow-2xl relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Hand className="w-5 h-5 text-teal-600" />
            Take Profile Photo
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 rounded-full p-1 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!capturedImg ? (
          <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-4 aspect-video">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover transform scale-x-[-1]"
            />
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            {countdown !== null && (
              <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold">
                {countdown}
              </div>
            )}
            <div className="absolute bottom-2 w-full text-center text-white text-xs">
              ✋ Show 3 fingers to capture automatically
            </div>
          </div>
        ) : (
          <div className="relative mb-4">
            <img
              src={capturedImg}
              alt="Captured"
              className="rounded-lg w-full object-cover"
            />
            <button
              onClick={() => setCapturedImg(null)}
              className="absolute top-2 right-2 bg-white px-3 py-1 rounded text-sm shadow"
            >
              Retake
            </button>
          </div>
        )}

        {!capturedImg && (
          <button
            onClick={capture}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition"
          >
            <Camera className="w-4 h-4" /> Manual Capture
          </button>
        )}
        {capturedImg && (
          <button
            onClick={handleSave}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg mt-2"
          >
            Save Photo
          </button>
        )}

        {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
      </div>
    </div>
  );
};

export default function ApplyJobPage() {
  const params = useMockParams();
  const router = useMockRouter();
  const { getJobById, addCandidate } = useMockDB();

  const job = getJobById(params.jobId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    full_name: '',
    date_of_birth: '',
    gender: '',
    domicile: '',
    phone: '',
    email: '',
    linkedin_link: '',
    profile_picture_uri: null as string | null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: any) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleGenderChange = (v: 'Male' | 'Female') => setForm({ ...form, gender: v });
  const handlePhotoCapture = (uri: string) => setForm({ ...form, profile_picture_uri: uri });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.full_name) e.full_name = 'Full name is required.';
    if (!form.date_of_birth) e.date_of_birth = 'Date of birth is required.';
    if (!form.gender) e.gender = 'Gender is required.';
    if (!form.domicile) e.domicile = 'Domicile is required.';
    if (!form.phone) e.phone = 'Phone number is required.';
    if (!form.profile_picture_uri) e.profile_picture_uri = 'Profile picture required.';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const newCandidate: Candidate = {
      id: `cand-${Date.now()}`,
      jobId: params.jobId,
      full_name: form.full_name,
      email: form.email,
      phone: form.phone,
      date_of_birth: form.date_of_birth,
      domicile: form.domicile,
      gender: form.gender as 'Male' | 'Female',
      linkedin_link: form.linkedin_link || '',
      photo_url: form.profile_picture_uri!,
    };
    addCandidate(newCandidate);
    setIsSubmitted(true);
  };

  if (isSubmitted)
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="bg-white p-10 rounded-xl shadow-lg text-center">
          <h2 className="text-3xl font-bold text-teal-600 mb-4">Application Submitted!</h2>
          <p className="text-gray-600">
            Thank you, <b>{form.full_name}</b>. Your application for{' '}
            <b>{job?.title}</b> has been successfully received.
          </p>
          <button
            onClick={() => router.push('/jobs')}
            className="mt-6 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Back to Job List
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center text-gray-700">
          <button
            onClick={() => router.back()}
            className="text-teal-600 hover:text-teal-800 transition mr-4 p-1 rounded-full hover:bg-gray-50"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            Apply for {job?.title || 'Job'} at Hiring Platform
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
        
          <div className="space-y-3 pt-2">
            <label className="text-gray-700 font-semibold flex items-center">
              Photo Profile<span className="text-red-500 ml-1">*</span>
            </label>
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border">
                {form.profile_picture_uri ? (
                  <img
                    src={form.profile_picture_uri}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    style={{ transform: 'scaleX(-1)' }}
                  />
                ) : (
                  <div className="text-gray-400 text-xs">No Photo</div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center transition shadow-md"
              >
                <Camera className="w-5 h-5 mr-2" />
                Take a Photo
              </button>
            </div>
            {errors.profile_picture_uri && (
              <p className="text-red-500 text-sm">{errors.profile_picture_uri}</p>
            )}
          </div>

        
          {['full_name', 'email', 'date_of_birth', 'domicile', 'phone'].map((f) => (
            <div key={f}>
              <label className="text-gray-700 font-semibold capitalize mb-1 flex items-center">
                {f.replace('_', ' ')}
                <span className="text-red-500 ml-1">*</span>
              </label>
              <input
                type={f === 'date_of_birth' ? 'date' : 'text'}
                name={f}
                value={(form as any)[f]}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg ${
                  errors[f] ? 'border-red-500' : 'border-gray-300'
                } focus:ring-teal-500 focus:border-teal-500`}
              />
              {errors[f] && <p className="text-red-500 text-sm">{errors[f]}</p>}
            </div>
          ))}

        
          <div>
            <label className="text-gray-700 font-semibold flex items-center mb-2">
              Gender<span className="text-red-500 ml-1">*</span>
            </label>
            <div className="flex space-x-6">
              {['Male', 'Female'].map((g) => (
                <label key={g} className="flex items-center text-gray-700">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={() => handleGenderChange(g as 'Male' | 'Female')}
                    className="h-4 w-4 text-teal-600 border-gray-300 focus:ring-teal-500"
                  />
                  <span className="ml-2">{g}</span>
                </label>
              ))}
            </div>
            {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}
          </div>

        
          <div>
            <label className="text-gray-700 font-semibold mb-1">LinkedIn Link (optional)</label>
            <input
              type="url"
              name="linkedin_link"
              value={form.linkedin_link}
              onChange={handleChange}
              placeholder="https://www.linkedin.com/in/..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
            />
          </div>

          <div className="pt-4 border-t border-gray-100">
            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-lg transition shadow-xl shadow-teal-200"
            >
              Submit Application
            </button>
          </div>
        </form>

    
        <CameraModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCapture={handlePhotoCapture}
        />
      </div>
    </div>
  );
}
