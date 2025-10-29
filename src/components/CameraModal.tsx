'use client';
import React, { useRef, useEffect, useState } from 'react';
import * as handpose from '@tensorflow-models/handpose';
import '@tensorflow/tfjs';
import { Camera, X, Hand } from 'lucide-react';

export interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (imageUri: string) => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({
  isOpen,
  onClose,
  onCapture,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [model, setModel] = useState<handpose.HandPose | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [capturedImg, setCapturedImg] = useState<string | null>(null);

  // load model
  useEffect(() => {
    if (isOpen) {
      handpose
        .load()
        .then(setModel)
        .catch(() => setError('Failed to load hand gesture model.'));
    }
  }, [isOpen]);

  // start camera
  useEffect(() => {
    if (!isOpen) {
      stream?.getTracks().forEach((t) => t.stop());
      return;
    }
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'user' } })
      .then((mediaStream) => {
        setStream(mediaStream);
        if (videoRef.current) videoRef.current.srcObject = mediaStream;
      })
      .catch(() => setError('Unable to access camera'));
  }, [isOpen]);

  // gesture loop
  useEffect(() => {
    if (!model || !videoRef.current) return;
    let interval: NodeJS.Timeout;
    const detect = async () => {
      if (!videoRef.current || videoRef.current.readyState < 2) return;
      const predictions = await model.estimateHands(videoRef.current);
      if (predictions.length > 0) {
        const landmarks = predictions[0].landmarks;
        const raised = countRaisedFingers(landmarks);
        if (raised === 3) triggerCountdown();
      }
    };
    interval = setInterval(detect, 300);
    return () => clearInterval(interval);
  }, [model]);

  const countRaisedFingers = (lm: number[][]): number => {
    const tips = [8, 12, 16, 20];
    const bases = [6, 10, 14, 18];
    let count = 0;
    for (let i = 0; i < 4; i++) {
      if (lm[tips[i]][1] < lm[bases[i]][1]) count++;
    }
    return count;
  };

  const triggerCountdown = () => {
    if (countdown !== null || capturedImg) return;
    setCountdown(3);
    let time = 3;
    const timer = setInterval(() => {
      time--;
      setCountdown(time);
      if (time === 0) {
        clearInterval(timer);
        setCountdown(null);
        capture();
      }
    }, 800);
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
            <Camera className="w-4 h-4" />
            Manual Capture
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
