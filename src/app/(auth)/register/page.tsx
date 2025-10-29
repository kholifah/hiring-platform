'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthAPI } from '@/lib/localDB/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, KeyRound, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  
  const [authMode, setAuthMode] = useState<'magiclink' | 'password'>('magiclink');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(''); 
  const router = useRouter();

  
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');

    if (authMode === 'password') {
      
      try {
        await AuthAPI.register(email, password);
        
        const user = await AuthAPI.login(email, password);
        router.push(user.role === 'admin' ? '/admin/jobs' : '/jobs');
      } catch (err: any) {
        setError(err.message || 'Registration failed. Please try again.');
      }
    } else {
      
      
      if (!email) {
        setError('Please enter your email address.');
        return;
      }
      try {
        console.log('Simulating magic registration link sent to:', email);
        setMessage('Registration link sent! Please check your email.');
        setEmail(''); 
      } catch (err: any) {
        setError(err.message || 'Failed to send registration link.');
      }
    }
  }

  
  const renderSeparator = () => (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-white px-2 text-gray-500">OR</span>
      </div>
    </div>
  );

  return (
    
    <>
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">
          Bergabung dengan Hiring Platform
        </h2>
        <p className="text-sm text-gray-600">
          Sudah punya akun?{' '}
          <Link href="/login" className="font-medium text-blue-600 hover:underline">
            Masuk
          </Link>
        </p>
      </div>

      {error && <p className="text-red-500 mb-4 text-sm text-center">{error}</p>}
      {message && <p className="text-green-600 mb-4 text-sm text-center">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {authMode === 'magiclink' ? (
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email-magic" className="text-sm font-medium">
                Alamat email
              </Label>
              <Input
                id="email-magic"
                placeholder="contoh@email.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full bg-yellow-500 text-black hover:bg-yellow-600 font-semibold">
              Daftar dengan email
            </Button>
          </div>
        ) : (
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email-pass" className="text-sm font-medium">
                Alamat email
              </Label>
              <Input
                id="email-pass"
                placeholder="contoh@email.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-medium">
                Kata sandi
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  placeholder="Kata sandi"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute top-0 right-0 h-full px-3 text-gray-500 hover:text-gray-900"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <Button type="submit" className="w-full bg-yellow-500 text-black hover:bg-yellow-600 font-semibold">
              Daftar
            </Button>
          </div>
        )}
      </form>

      {renderSeparator()}

      
      <div className="space-y-3">
        {authMode === 'magiclink' ? (
          
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              setAuthMode('password');
              setError('');
              setMessage('');
            }}
            className="w-full"
          >
            <KeyRound className="mr-2 h-4 w-4" />
            Daftar dengan kata sandi
          </Button>
        ) : (
          
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              setAuthMode('magiclink');
              setError('');
              setMessage('');
            }}
            className="w-full"
          >
            <Mail className="mr-2 h-4 w-4" />
            Kirim link melalui email
          </Button>
        )}

        <Button variant="outline" type="button" className="w-full">
          <Image
            src="/icons/icon-google.svg"
            alt="Google icon"
            width={16}
            height={16}
            className="mr-2"
          />
          Daftar dengan Google
        </Button>
      </div>
    </>
  );
}