import { Lock, Clock, Shield } from 'lucide-react';

interface LandingPageProps {
  onPaymentSuccess: (token: string) => void;
}

export default function LandingPage({ onPaymentSuccess }: LandingPageProps) {
  const handlePayPalPayment = () => {
    window.location.href = 'https://ecu-off.net/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block p-3 bg-blue-500/10 rounded-2xl mb-4">
              <Lock className="w-12 h-12 text-blue-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Nissan Hitachi ECU Access
            </h1>
            <p className="text-xl text-slate-300">
              Premium ECU diagnostics and programming tools
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="text-center">
                  <div className="inline-block p-3 bg-green-500/10 rounded-xl mb-3">
                    <Clock className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">30 Minutes Access</h3>
                  <p className="text-sm text-slate-400">Full access to all ECU tools</p>
                </div>
                <div className="text-center">
                  <div className="inline-block p-3 bg-blue-500/10 rounded-xl mb-3">
                    <Shield className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">Secure Payment</h3>
                  <p className="text-sm text-slate-400">Protected by PayPal</p>
                </div>
                <div className="text-center">
                  <div className="inline-block p-3 bg-purple-500/10 rounded-xl mb-3">
                    <Lock className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">Instant Access</h3>
                  <p className="text-sm text-slate-400">Get your link immediately</p>
                </div>
              </div>

              <div className="text-center mb-8">
                <div className="inline-block mb-4">
                  <span className="text-5xl font-bold text-white">$20</span>
                  <span className="text-slate-400 ml-2">USD</span>
                </div>
                <p className="text-slate-400">One-time payment for 30-minute access</p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handlePayPalPayment}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                >
                  Pay with PayPal
                </button>
                <p className="text-center text-sm text-slate-500">
                  Secure payment processed by PayPal
                </p>
              </div>
            </div>

            <div className="bg-slate-900/50 px-8 py-6 border-t border-slate-700">
              <h4 className="font-semibold text-white mb-3">What's Included:</h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Full access to Nissan Hitachi ECU tools</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>30 minutes of uninterrupted access</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Instant link delivery after payment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span>Secure and encrypted connection</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
