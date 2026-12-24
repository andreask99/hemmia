import { Motion } from '@hemmia/ui';
import { useT } from '../i18n/index.tsx';
import { native } from '../native/bridge.ts';

/**
 * The ghost while the app opens, at the size and place it has on the iPhone's launch picture
 * (scripts/make-icons.ts: the phone app and the home-screen web app use different pictures).
 * Goes inside a `Presence` with SPLASH_EXIT_MS; the styles are in index.css.
 */
export function Splash() {
  const t = useT();
  return (
    <Motion
      move="splash"
      role="status"
      aria-label={t('common.loading')}
      className={`fixed inset-0 z-50 overflow-hidden bg-paper ${native ? 'splash-app' : ''}`}
    >
      <svg viewBox="16 16 40 48" aria-hidden="true" className="splash-ghost">
        <ellipse className="splash-shadow" cx="36" cy="61" rx="11" ry="2" />
        <g className="splash-body">
          <path
            d="M20 55V34a16 16 0 0 1 32 0v21l-5.33-4-5.34 4-5.33-4-5.33 4-5.34-4z"
            fill="#fffdf8"
            stroke="#1f4d3f"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <g className="splash-eyes" fill="#17231f">
            <circle cx="30" cy="34" r="2.9" />
            <circle cx="42" cy="34" r="2.9" />
          </g>
          <path
            d="M32.6 40q3.4 2.8 6.8 0"
            fill="none"
            stroke="#17231f"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="26" cy="39" r="2" fill="#e9b7a3" />
          <circle cx="46" cy="39" r="2" fill="#e9b7a3" />
        </g>
      </svg>
    </Motion>
  );
}
