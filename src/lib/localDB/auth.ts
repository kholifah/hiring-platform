// src/lib/localDB/auth.ts
'use client';
import { User } from './types';

const LS_KEYS = {
  users: 'mock_users',
  currentUser: 'mock_current_user',
  magicLinkUser: 'mock_magic_link_user',
};

function getData<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : [];
}

function setData<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

export const AuthAPI = {
  register(email: string, password: string, role: 'admin' | 'candidate' = 'candidate') {
    const users = getData<User>(LS_KEYS.users);
    if (users.find((u) => u.email === email)) throw new Error('Email already registered');

    const newUser: User = {
      id: `user_${Date.now()}`,
      email,
      password,
      role,
    };
    users.push(newUser);
    setData(LS_KEYS.users, users);
    localStorage.setItem(LS_KEYS.currentUser, JSON.stringify(newUser));
    return newUser;
  },

  async login(email: string, password?: string) {
    const users = getData<User>(LS_KEYS.users);
    const user = users.find((u) => u.email === email && (!u.password || u.password === password));
    if (!user) throw new Error('Invalid credentials');
    localStorage.setItem(LS_KEYS.currentUser, JSON.stringify(user));
    return user;
  },

  magicLink(email: string) {
    const users = getData<User>(LS_KEYS.users);
    const user = users.find((u) => u.email === email);
    if (!user) throw new Error('Email not found');
    localStorage.setItem(LS_KEYS.magicLinkUser, JSON.stringify(user));
    return true;
  },

  logout() {
    localStorage.removeItem(LS_KEYS.currentUser);
  },

  current(): User | null {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(LS_KEYS.currentUser);
    return raw ? (JSON.parse(raw) as User) : null;
  },
};
