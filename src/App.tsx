import { useEffect, useState } from 'react';
import LandingPage from './components/LandingPage';
import SuccessPage from './components/SuccessPage';
import AccessPage from './components/AccessPage';

type View = 'landing' | 'success' | 'access';

interface AppState {
  view: View;
  token?: string;
  expiresAt?: Date;
}

function App() {
  const [state, setState] = useState<AppState>({ view: 'landing' });

  useEffect(() => {
    const path = window.location.pathname;
    const params = new URLSearchParams(window.location.search);

    if (path.startsWith('/access/')) {
      const token = path.split('/access/')[1];
      if (token) {
        setState({ view: 'access', token });
      }
    } else if (path.startsWith('/success/')) {
      const token = path.split('/success/')[1];
      if (token) {
        const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
        setState({ view: 'success', token, expiresAt });
      }
    } else if (params.get('payment') === 'complete') {
      handlePaymentReturn();
    }
  }, []);

  const handlePaymentReturn = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-access-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          email: 'customer@paypal.com',
          payment_id: `paypal_${Date.now()}`,
          amount: 20,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create access token');
      }

      const data = await response.json();
      handlePaymentSuccess(data.token);
    } catch (error) {
      console.error('Error creating access token:', error);
      alert('Failed to generate access link. Please contact support.');
    }
  };

  const handlePaymentSuccess = (token: string) => {
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
    window.history.pushState({}, '', `/success/${token}`);
    setState({ view: 'success', token, expiresAt });
  };

  if (state.view === 'success' && state.token && state.expiresAt) {
    return <SuccessPage token={state.token} expiresAt={state.expiresAt} />;
  }

  if (state.view === 'access' && state.token) {
    return <AccessPage token={state.token} />;
  }

  return <LandingPage onPaymentSuccess={handlePaymentSuccess} />;
}

export default App;
