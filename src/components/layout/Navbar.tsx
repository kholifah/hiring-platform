'use client';
import React from 'react';
import { Menu } from '@headlessui/react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { User, LogOut, Settings } from 'lucide-react';
import { AuthAPI } from '@/lib/localDB/auth';

export default function AdminNavbar() {
  const handleLogout = () => {
    
    if (typeof window !== 'undefined') {
      AuthAPI.logout();
      window.location.href = '/';
    }
  };

  return (
    <nav className="bg-white text-gray-900 border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-xl font-semibold">Job List</h1>
        
        
        <Menu as="div" className="relative z-20">
          <Menu.Button className="block rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-white transition duration-150 ease-in-out">
            
            <Avatar className="h-9 w-9 border-2 border-teal-500 cursor-pointer">
              <AvatarImage src="/images/admin-avatar.png" alt="Admin" />
              <AvatarFallback className="bg-gray-100">
                <User className="h-5 w-5 text-teal-600" />
              </AvatarFallback>
            </Avatar>
          </Menu.Button>

          <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-lg shadow-xl overflow-hidden focus:outline-none">
            
            <div className="p-2">
              <Menu.Item>
                {({ active }) => (
                  <a
                    href="/admin/profile"
                    className={`flex items-center w-full px-3 py-2 text-sm text-gray-700 rounded-md ${
                      active ? 'bg-gray-100' : ''
                    }`}
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    Profile Settings
                  </a>
                )}
              </Menu.Item>
            </div>

            <div className="p-2">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={handleLogout}
                    className={`flex items-center w-full px-3 py-2 text-sm text-red-600 rounded-md ${
                      active ? 'bg-red-50' : ''
                    }`}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </button>
                )}
              </Menu.Item>
            </div>

          </Menu.Items>
        </Menu>
      </div>
    </nav>
  );
}
