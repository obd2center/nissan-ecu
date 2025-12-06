import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Loader, Clock, AlertTriangle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AccessPageProps {
  token: string;
}

export default function AccessPage({ token }: AccessPageProps) {
  const [status, setStatus] = useState<'loading' | 'valid' | 'expired' | 'invalid'>('loading');
  const [timeRemaining, setTimeRemaining] = useState('');
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);

  useEffect(() => {
    validateToken();
  }, [token]);

  useEffect(() => {
    if (!expiresAt) return;

    const updateTimer = () => {
      const now = new Date().getTime();
      const expiry = new Date(expiresAt).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeRemaining('Expired');
        setStatus('expired');
        return;
      }

      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setTimeRemaining(`${minutes}m ${seconds}s`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  const validateToken = async () => {
    try {
      const { data, error } = await supabase
        .from('access_tokens')
        .select('*')
        .eq('token', token)
        .maybeSingle();

      if (error || !data) {
        setStatus('invalid');
        return;
      }

      const now = new Date();
      const expiry = new Date(data.expires_at);

      if (expiry < now || !data.is_active) {
        setStatus('expired');
        return;
      }

      setExpiresAt(expiry);
      setStatus('valid');

      if (!data.used_at) {
        await supabase
          .from('access_tokens')
          .update({ used_at: new Date().toISOString() })
          .eq('token', token);
      }
    } catch (err) {
      setStatus('invalid');
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-300 text-lg">Validating access...</p>
        </div>
      </div>
    );
  }

  if (status === 'invalid') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-red-500/30 p-8 text-center">
          <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Invalid Access Link</h2>
          <p className="text-slate-300 mb-6">
            This access link is not valid. Please make a new payment to get access.
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  if (status === 'expired') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-amber-500/30 p-8 text-center">
          <AlertTriangle className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Access Expired</h2>
          <p className="text-slate-300 mb-6">
            Your 30-minute access period has ended. Please make a new payment to continue.
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Get New Access
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="bg-slate-800/80 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <h1 className="text-xl font-bold text-white">Nissan Hitachi ECU Tools</h1>
            </div>
            <div className="flex items-center gap-3 bg-slate-900/50 px-4 py-2 rounded-lg">
              <Clock className="w-5 h-5 text-blue-400" />
              <span className="text-white font-semibold">{timeRemaining}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">ECU Diagnostics & Programming</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-900/50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Read ECU Data</h3>
                <p className="text-slate-400 mb-4">Extract and analyze ECU parameters and configurations</p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors w-full">
                  Start Reading
                </button>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Write ECU Data</h3>
                <p className="text-slate-400 mb-4">Program and modify ECU settings safely</p>
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors w-full">
                  Start Writing
                </button>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Diagnostic Tools</h3>
                <p className="text-slate-400 mb-4">Run comprehensive diagnostics and tests</p>
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors w-full">
                  Run Diagnostics
                </button>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Backup & Restore</h3>
                <p className="text-slate-400 mb-4">Create backups and restore ECU configurations</p>
                <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors w-full">
                  Manage Backups
                </button>
              </div>
            </div>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
            <p className="text-blue-200 text-sm text-center">
              <strong>Note:</strong> This is a placeholder interface. Replace this content with your actual ECU tools and functionality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
