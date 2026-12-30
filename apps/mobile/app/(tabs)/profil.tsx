import { useTranslations } from 'use-intl';
import { ReservedScreen } from '@/components/AccessGate';
import { Button } from '@/components/ui';
import { useGo } from '@/lib/navigation';
import { useSession } from '@/lib/session';

export default function ProfileScreen() {
  const t = useTranslations('auth');
  const { logOut } = useSession();
  const go = useGo();
  return (
    <ReservedScreen kind="myProfile">
      <Button label={t('logout')} variant="secondary" onPress={() => void logOut().then(() => go('/'))} />
    </ReservedScreen>
  );
}
