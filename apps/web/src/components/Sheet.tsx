import { useEffect, type ReactNode } from 'react';
import { Backdrop, CloseIcon, IconButton, Motion } from '@hemmia/ui';
import { useT } from '../i18n/index.tsx';

/** Bottom sheet on phones, centered dialog on wide screens. Put a `Presence` around it. */
export function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const t = useT();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <Backdrop label={t('image.close')} onClose={onClose} />
      <Motion
        move="sheet"
        onSwipeAway={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative flex max-h-[85dvh] w-full max-w-lg flex-col gap-4 overflow-y-auto rounded-t-3xl border border-line bg-paper px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-6"
      >
        <div className="mx-auto h-1 w-10 rounded-full bg-line sm:hidden" />
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">{title}</h2>
          <IconButton aria-label={t('image.close')} onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </div>
        {children}
      </Motion>
    </div>
  );
}
