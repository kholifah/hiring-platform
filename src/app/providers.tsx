'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { AuthAPI } from '@/lib/localDB/auth';
import { seedDefaultUsers, seedDefaultJobs } from '@/lib/localDB/seed';
import type { User } from '@/lib/localDB/types';

type AuthContextType = {
  user: User | null;
  refresh: () => void;
  login: (email: string, pw?: string) => Promise<void>;
  register: (email: string, pw: string, role?: 'admin' | 'candidate') => Promise<void>;
  logout: () => void;
};

const AuthCtx = createContext<AuthContextType | undefined>(undefined);
export function useAuth() {
  const c = useContext(AuthCtx);
  if (!c) throw new Error('useAuth must be used inside provider');
  return c;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  async function refresh() {
    const current = AuthAPI.current();
    setUser(current);
  }

  async function login(email: string, pw?: string) {
    await AuthAPI.login(email, pw);
    refresh();
  }

  async function register(email: string, pw: string, role: 'admin' | 'candidate' = 'candidate') {
    await AuthAPI.register(email, pw, role);
    refresh();
  }

  function logout() {
    AuthAPI.logout();
    refresh();
  }

  useEffect(() => {
    seedDefaultUsers();
    seedDefaultJobs();
    refresh(); 
  }, []);

  return (
    <Provider store={store}>
      <AuthCtx.Provider value={{ user, refresh, login, register, logout }}>
        {children}
      </AuthCtx.Provider>
    </Provider>
  );
}
