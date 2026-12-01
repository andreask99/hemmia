/**
 * The one-time "add Hemmia to your home screen" hint for the web app in a phone's browser.
 * On Android, Chrome offers its own install prompt (`beforeinstallprompt`), caught here so the
 * hint can show an Install button; iPhone has no such event, so the hint shows the steps.
 */
import { useCallback, useSyncExternalStore } from 'react';
import { native } from '../native/bridge.ts';

export type InstallPlatform = 'ios' | 'android';

export interface InstallEnv {
  userAgent: string;
  platform: string;
  maxTouchPoints: number;
  standalone: boolean;
  native: boolean;
  demo: boolean;
}

/** Which phone the hint is for, or null when it isn't needed (app, home screen, computer, demo). */
export function installPlatform(env: InstallEnv): InstallPlatform | null {
  if (env.native || env.demo || env.standalone) return null;
  if (
    /iPhone|iPad|iPod/.test(env.userAgent) ||
    (env.platform === 'MacIntel' && env.maxTouchPoints > 1)
  )
    return 'ios';
  if (/Android/.test(env.userAgent)) return 'android';
  return null;
}

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISSED = 'hemmia.installHint';
let deferred: InstallPromptEvent | null = null;
let dismissed = readDismissed();
const listeners = new Set<() => void>();

function readDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISSED) === '1';
  } catch {
    return false;
  }
}

function notify(): void {
  for (const l of listeners) l();
}

function setDismissed(): void {
  dismissed = true;
  try {
    localStorage.setItem(DISMISSED, '1');
  } catch {
    // private mode: the hint comes back next time
  }
  notify();
}

/** Called once at start-up: Chrome may fire the event before React renders. */
export function captureInstallPrompt(win: Window): void {
  win.addEventListener('beforeinstallprompt', (e) => {
    // Our hint replaces Chrome's own mini bar.
    e.preventDefault();
    deferred = e as InstallPromptEvent;
    notify();
  });
  win.addEventListener('appinstalled', () => {
    deferred = null;
    setDismissed();
  });
}

function subscribe(l: () => void): () => void {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

interface Snapshot {
  dismissed: boolean;
  canPrompt: boolean;
}
let snapshot: Snapshot = { dismissed, canPrompt: false };
function getSnapshot(): Snapshot {
  const canPrompt = deferred !== null;
  if (snapshot.dismissed !== dismissed || snapshot.canPrompt !== canPrompt)
    snapshot = { dismissed, canPrompt };
  return snapshot;
}

const isStandalone = (): boolean =>
  (typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches) ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

export interface InstallHint {
  platform: InstallPlatform;
  /** Android with Chrome's prompt ready: the Install button can open it. */
  canPrompt: boolean;
  install: () => void;
  dismiss: () => void;
}

/** The hint to show, or null. */
export function useInstallHint(): InstallHint | null {
  const state = useSyncExternalStore(subscribe, getSnapshot);
  const install = useCallback(() => {
    const e = deferred;
    if (!e) return;
    deferred = null;
    notify();
    void e.prompt().then(() =>
      e.userChoice.then((c) => {
        if (c.outcome === 'accepted') setDismissed();
      }),
    );
  }, []);
  if (state.dismissed) return null;
  const platform = installPlatform({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    maxTouchPoints: navigator.maxTouchPoints,
    standalone: isStandalone(),
    native: native !== null,
    demo: import.meta.env.MODE === 'demo',
  });
  if (!platform) return null;
  return { platform, canPrompt: state.canPrompt, install, dismiss: setDismissed };
}
