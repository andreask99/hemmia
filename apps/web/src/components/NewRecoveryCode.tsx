import { useState, type SubmitEvent } from 'react';
import { Alert, Button, Field } from '@hemmia/ui';
import { errorMessage } from '../auth/errorMessage.ts';
import { useT } from '../i18n/index.tsx';
import { useNewRecoveryCode } from '../settings/hooks.ts';
import { RecoveryCodeContent } from './RecoveryCodePanel.tsx';

/** Settings: a new recovery code for someone who lost theirs but knows the passphrase. */
export function NewRecoveryCode() {
  const t = useT();
  const create = useNewRecoveryCode();
  const [password, setPassword] = useState('');
  const [done, setDone] = useState(false);

  if (create.isSuccess) {
    return (
      <div className="flex flex-col gap-4">
        <p role="status" className="text-[15px] leading-relaxed">
          {t('recover.newCodeNote')}
        </p>
        <RecoveryCodeContent
          code={create.data.recoveryCode}
          onDone={() => {
            create.reset();
            setDone(true);
          }}
        />
      </div>
    );
  }

  const submit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(false);
    create.mutate(
      { password },
      {
        onSettled: () => {
          setPassword('');
        },
      },
    );
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-muted">{t('recovery.newIntro')}</p>
      <Field
        id="recovery-password"
        label={t('recovery.newPassword')}
        name="recoveryPassword"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />
      {create.isError && <Alert>{errorMessage(create.error, t)}</Alert>}
      {done && (
        <p role="status" className="text-sm text-ok">
          {t('recovery.newDone')}
        </p>
      )}
      <Button type="submit" disabled={create.isPending || password === ''}>
        {t('recovery.newButton')}
      </Button>
    </form>
  );
}
