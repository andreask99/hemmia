import type { ReactNode } from 'react';
import { useMe } from './hooks.ts';
import { Navigate } from 'react-router';
import { useT } from '../i18n/index.tsx';
import { errorMessage } from './errorMessage.ts';
import { ApiError } from '../api/client.ts';
import { Presence } from '@hemmia/ui';
import { Splash } from '../components/Splash.tsx';
import { useAppReady } from '../native/hooks.ts';

/** The length of the splash's closing animation in index.css. */
const SPLASH_EXIT_MS = 380;

export function RequireAuth({ children }: { children: ReactNode }) {
  const { data, isLoading, error } = useMe();
  useAppReady(!isLoading);

  if (error instanceof ApiError && error.status === 401) return <Navigate to="/login" replace />;
  if (!isLoading && !error && !data) return <Navigate to="/login" replace />;
  return (
    <>
      {error ? <LoadError error={error} /> : data && children}
      <Presence open={isLoading} exitMs={SPLASH_EXIT_MS}>
        <Splash />
      </Presence>
    </>
  );
}

function LoadError({ error }: { error: Error }) {
  const t = useT();
  return <div className="flex min-h-dvh items-center justify-center">{errorMessage(error, t)}</div>;
}
