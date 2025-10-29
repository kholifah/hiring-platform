import React from "react";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm p-8">
        <div className="flex justify-center mb-6">
          <Image src="/images/logo/hiring-platform-logo.svg" alt="company-logo" width={130} height={40} />
        </div>
        {children}
      </div>
    </div>
  );
}
