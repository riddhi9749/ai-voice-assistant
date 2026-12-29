import { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { LoadingScreen } from '@/components/Loading/LoadingScreen';
import { useAuth } from '@/hooks/useAuth';
import { PATHS } from '@/routes/paths';

export function PrivateRoute() {
  const { status } = useAuth();
  const location = useLocation();
  const [loginState] = useState(() => ({ from: location }));

  if (status === 'guest') return <Navigate to={PATHS.login} state={loginState} replace />;
  if (status === 'authenticated') return <Outlet />;
  return <LoadingScreen />;
}
