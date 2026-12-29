import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { authService } from '@/services/authService';
import { tokenService } from '@/services/tokenService';

const profileKey = (token) => ['auth', 'profile', token];

function getStatus(token, profile) {
  if (!token) return 'guest';
  if (profile.data) return 'authenticated';
  return profile.isError ? 'error' : 'loading';
}

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const token = useSyncExternalStore(tokenService.subscribe, tokenService.get);
  const profile = useQuery({
    queryKey: profileKey(token),
    queryFn: authService.getProfile,
    enabled: Boolean(token),
  });

  const startSession = useCallback(
    ({ accessToken, user }) => {
      queryClient.removeQueries();
      queryClient.setQueryData(profileKey(accessToken), user);
      tokenService.set(accessToken);
    },
    [queryClient],
  );

  const login = useCallback(async (values) => startSession(await authService.login(values)), [startSession]);

  const register = useCallback(async (values) => startSession(await authService.register(values)), [startSession]);

  const logout = useCallback(() => {
    tokenService.clear();
    queryClient.removeQueries();
  }, [queryClient]);

  const status = getStatus(token, profile);
  const user = status === 'authenticated' ? profile.data : null;
  const retry = profile.refetch;

  const value = useMemo(
    () => ({ status, user, login, register, logout, retry }),
    [status, user, login, register, logout, retry],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
