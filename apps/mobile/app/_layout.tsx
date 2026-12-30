import '@/lib/polyfills';
import { Fraunces_400Regular } from '@expo-google-fonts/fraunces/400Regular';
import { Fraunces_600SemiBold } from '@expo-google-fonts/fraunces/600SemiBold';
import { Manrope_400Regular } from '@expo-google-fonts/manrope/400Regular';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { I18nProvider } from '@/lib/i18n';
import { SessionProvider } from '@/lib/session';

export default function RootLayout() {
  const [loaded, failed] = useFonts({ Fraunces_400Regular, Fraunces_600SemiBold, Manrope_400Regular, Manrope_700Bold });
  // Sans les polices, l'app s'ouvre quand même avec celles du téléphone.
  if (!loaded && !failed) return null;
  return (
    <I18nProvider>
      <SessionProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }} />
      </SessionProvider>
    </I18nProvider>
  );
}
