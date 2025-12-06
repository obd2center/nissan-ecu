import { CheckCircle, Copy, Clock, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SuccessPageProps {
  token: string;
  expiresAt: Date;
}

export default function SuccessPage({ token, expiresAt }: SuccessPageProps) {
  const [copied, setCopied] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('');

  const accessLink = `${window.location.origin}/access/${token}`;

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const expiry = new Date(expiresAt).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeRemaining('Expired');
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

  const handleCopy = () => {
    navigator.clipboard.writeText(accessLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenLink = () => {
    window.open(accessLink, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-green-500/10 rounded-full mb-4">
                <CheckCircle className="w-16 h-16 text-green-400" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Payment Successful!
              </h1>
              <p className="text-slate-300 text-lg">
                Your access link is ready
              </p>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-medium text-slate-300">Time Remaining</span>
                </div>
                <span className="text-2xl font-bold text-white">{timeRemaining}</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-1000"
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Your Access Link
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={accessLink}
                    readOnly
                    className="flex-1 bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white font-mono text-sm"
                  />
                  <button
                    onClick={handleCopy}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <button
                onClick={handleOpenLink}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <span>Open ECU Access</span>
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
              <p className="text-amber-200 text-sm text-center">
                <strong>Important:</strong> Save this link! You have 30 minutes of access starting now.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
