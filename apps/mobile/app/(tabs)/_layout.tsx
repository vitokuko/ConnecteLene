import { Tabs } from 'expo-router/js-tabs';
import { useTranslations } from 'use-intl';
import { TabBar, TABS } from '@/components/TabBar';
import { useSession } from '@/lib/session';

export default function TabsLayout() {
  const t = useTranslations();
  const session = useSession();
  // La barre appartient à l'espace membre : un visiteur ne voit que la page d'accès.
  const isMember = session.status === 'member' && session.member.onboardingStep === null;
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => (isMember ? <TabBar {...props} /> : null)}>
      {TABS.map(({ name, label }) => (
        <Tabs.Screen key={name} name={name} options={{ title: t(label) }} />
      ))}
    </Tabs>
  );
}
