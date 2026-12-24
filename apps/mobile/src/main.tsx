import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { installHaptics } from '@hemmia/ui';
import './index.css';
import { App } from './shell/App.tsx';
import { runDiagnostics } from './diag.ts';

// iOS WebKit applies :active (the press feedback in theme.css) only with a touch listener.
document.addEventListener('touchstart', () => {}, { passive: true });

if (Capacitor.isNativePlatform()) {
  installHaptics(() => {
    void Haptics.impact({ style: ImpactStyle.Light }).catch(() => undefined);
  });
}

if (__DIAG__) {
  void runDiagnostics(__DIAG__);
} else {
  const root = document.getElementById('root');
  if (root) {
    createRoot(root).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  }
}
