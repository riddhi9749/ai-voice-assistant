import { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { LoadingScreen } from '@/components/Loading/LoadingScreen';
import { useAuth } from '@/hooks/useAuth';
import { PATHS } from '@/routes/paths';

export function GuestRoute() {
  const { status } = useAuth();
  const { state } = useLocation();
  const [destination] = useState(state?.from ?? PATHS.dashboard);

  if (status === 'authenticated') return <Navigate to={destination} replace />;
  if (status === 'loading') return <LoadingScreen />;
  return <Outlet />;
}
