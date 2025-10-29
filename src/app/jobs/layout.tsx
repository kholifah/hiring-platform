// /components/layout/PublicLayout.js

import React from 'react';
import Navbar from '@/components/layout/Navbar'; 

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar/>
      
      <main className="pt-16 max-w-7xl mx-auto">{children}</main>
      
    </div>
  );
}