'use client';

import { useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-hot-toast';

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleAuthCallback = useCallback(async () => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if (error) {
      toast.error('Google authentication failed');
      router.push('/login');
      return;
    }

    if (!token) {
      router.push('/login');
      return;
    }

    try {
      // Save token
      localStorage.setItem('token', token);
      
      // Fetch user data
      const response = await fetch('http://localhost:5000/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch user data');
      }

      const data = await response.json();
      localStorage.setItem('user', JSON.stringify(data));
      toast.success(`Welcome, ${data.username}!`);
      
      // Redirect to saved location or home
      const redirect = localStorage.getItem('auth_redirect') || '/';
      localStorage.removeItem('auth_redirect');
      router.push(redirect);
    } catch (error) {
      console.error('Auth callback error:', error);
      toast.error('Failed to fetch user data');
      router.push('/login');
    }
  }, [searchParams, router]);

  useEffect(() => {
    handleAuthCallback();
  }, [handleAuthCallback]);

  return (
    <div className="flex h-screen items-center justify-center bg-black text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-teal-500 border-t-transparent"></div>
        <p className="text-lg">Completing authentication...</p>
      </div>
    </div>
  );
}

