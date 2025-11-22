'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';
import api from '@/lib/api';

export default function ServerStatus() {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    checkServerStatus();
  }, []);

  const checkServerStatus = async () => {
    try {
      // Try to ping the server
      await api.get('/health'); // or any endpoint
      setStatus('online');
    } catch (error: any) {
      setStatus('offline');
      if (!error.response) {
        setError('Server çalışmıyor (localhost:5000)');
      } else {
        setError(`Server hatası: ${error.response.status}`);
      }
    }
  };

  if (status === 'checking') {
    return (
      <div className="fixed bottom-4 right-4 z-50 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <Loader className="h-4 w-4 animate-spin text-yellow-500" />
          <span className="text-sm text-yellow-200">Server kontrol ediliyor...</span>
        </div>
      </div>
    );
  }

  if (status === 'offline') {
    return (
      <div className="fixed bottom-4 right-4 z-50 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 backdrop-blur-xl">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-red-500" />
            <span className="text-sm font-semibold text-red-200">Server Offline</span>
          </div>
          <p className="text-xs text-red-300">{error}</p>
          <button
            onClick={checkServerStatus}
            className="mt-2 rounded bg-red-500/20 px-3 py-1 text-xs text-red-200 hover:bg-red-500/30"
          >
            Tekrar Dene
          </button>
          <div className="mt-2 rounded bg-black/30 p-2 text-xs text-gray-300">
            <p className="font-semibold">Çözüm:</p>
            <code className="text-xs">cd server && npm run dev</code>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <CheckCircle className="h-4 w-4 text-green-500" />
        <span className="text-sm text-green-200">Server Online</span>
      </div>
    </div>
  );
}

