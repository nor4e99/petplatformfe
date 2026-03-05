'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { authApi } from '@/lib/api';

export default function VerifyEmailPage() {
  const params = useSearchParams();
  const token  = params?.get('token');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token found in the URL.');
      return;
    }
    authApi.verifyEmail(token)
      .then(() => setStatus('success'))
      .catch((err: any) => {
        setStatus('error');
        setMessage(err.response?.data?.error || 'Verification failed. The link may have expired.');
      });
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50 p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="zoaria-card max-w-md w-full text-center py-12"
      >
        {status === 'loading' && (
          <>
            <Loader2 className="w-12 h-12 text-brand-500 mx-auto mb-4 animate-spin" />
            <h2 className="font-display text-xl font-bold text-obsidian-900">Verifying your email...</h2>
          </>
        )}
        {status === 'success' && (
          <>
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h2 className="font-display text-2xl font-bold text-obsidian-900 mb-2">Email verified!</h2>
            <p className="text-obsidian-500 mb-6">Your account is now active. You can sign in.</p>
            <Link href="/login" className="btn-primary inline-flex items-center gap-2">
              Sign In →
            </Link>
          </>
        )}
        {status === 'error' && (
          <>
            <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="font-display text-2xl font-bold text-obsidian-900 mb-2">Verification failed</h2>
            <p className="text-obsidian-500 mb-6">{message}</p>
            <Link href="/login" className="btn-secondary inline-flex items-center gap-2">
              Back to Login
            </Link>
          </>
        )}
      </motion.div>
    </div>
  );
}
