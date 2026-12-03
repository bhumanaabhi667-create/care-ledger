import { useEffect } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { SessionProvider, useSession } from '@/contexts/SessionContext';
import Index from './pages/Index';
import StaffSignIn from './pages/StaffSignIn';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

function AuthCallback() {
  const { loading } = useSession();
  const navigate = useNavigate();
  useEffect(() => { if (!loading) navigate('/', { replace: true }); }, [loading, navigate]);
  return <div className="auth-callback">Finishing secure sign-in…</div>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SessionProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/staff-sign-in" element={<StaffSignIn />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </SessionProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
