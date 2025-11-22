'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import RightBar from '@/components/RightBar';
import { useAuth } from '@/context/AuthContext';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-teal-500 border-t-transparent"></div>
          <p className="text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-5%] top-24 h-80 w-80 rounded-full bg-teal-500/15 blur-[140px] animate-float" />
        <div className="absolute right-[-15%] bottom-10 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-[160px] animate-float animation-delay-700" />
      </div>

      {/* Sidebar - Fixed Left */}
      <Sidebar />
      
      {/* Main Content Area */}
      <main className="min-h-screen ml-20 lg:ml-72 lg:mr-80 py-4 sm:py-6">
        <div className="h-full px-3 sm:px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-[32px] border border-white/10 bg-black/40 backdrop-blur-2xl shadow-[0_25px_120px_rgba(8,20,40,0.65)]">
              <div className="p-4 sm:p-6 md:p-8">
                {children}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* RightBar - Fixed Right */}
      <RightBar />
    </div>
  );
}
