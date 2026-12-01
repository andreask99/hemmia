import { Button, CloseIcon, IconButton, Logo } from '@hemmia/ui';
import { useI18n } from '../i18n/index.tsx';
import { useInstallHint } from '../push/install.ts';

/** Once, in a phone's browser: how to keep Hemmia on the home screen (with Install on Android). */
export function InstallHint() {
  const { t, language } = useI18n();
  const hint = useInstallHint();
  if (!hint) return null;
  const site = language === 'en' ? 'https://hemmia.app' : `https://hemmia.app/${language}`;
  const text =
    hint.platform === 'ios'
      ? t('install.ios')
      : hint.canPrompt
        ? t('install.androidPrompt')
        : t('install.android');
  return (
    <section
      aria-label={t('install.title')}
      className="mx-3 mt-3 flex items-start gap-3 rounded-2xl border border-line bg-card p-3"
    >
      <Logo size={32} />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-semibold">{t('install.title')}</p>
        <p className="mt-0.5 text-muted">{text}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          {hint.canPrompt && <Button onClick={hint.install}>{t('install.install')}</Button>}
          <a
            href={`${site}/guides/browser/`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-forest underline"
          >
            {t('install.how')}
          </a>
        </div>
      </div>
      <IconButton aria-label={t('install.dismiss')} onClick={hint.dismiss}>
        <CloseIcon />
      </IconButton>
    </section>
  );
}
