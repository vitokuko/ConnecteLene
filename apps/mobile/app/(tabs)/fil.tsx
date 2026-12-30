import { useRouter, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { firstName, startChecklist } from '@connectlene/core';
import { colors, space, target } from '@connectlene/ui-tokens';
import { AccessGate } from '@/components/AccessGate';
import { LogoTile } from '@/components/Brand';
import { Icon, type IconName } from '@/components/Icon';
import { TAB_BAR_SPACE } from '@/components/TabBar';
import { Body, Button, EmptyState, fonts, Heading, Label, Screen, Title } from '@/components/ui';
import type { Member } from '@/lib/session';

const TASKS = {
  profile: { href: null, icon: 'verifie', hint: null },
  circles: { href: '/cercles', icon: 'cercles', hint: 'member.checklist.circlesHint' },
  invite: { href: '/inviter', icon: 'partager', hint: 'member.checklist.inviteHint' },
} as const satisfies Record<string, { href: string | null; icon: IconName; hint: string | null }>;

/** Accueil d'un nouveau membre (écran 51, E01-REQ-26). */
export default function HomeScreen() {
  return <AccessGate kind="feed">{(member) => <Home member={member} />}</AccessGate>;
}

const initials = (name: string | null) =>
  (name ?? '')
    .trim()
    .split(/\s+/)
    .filter((_, index, words) => index === 0 || index === words.length - 1)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');

function Home({ member }: { member: Member }) {
  const t = useTranslations();
  const router = useRouter();
  const go = (href: string) => router.push(href as Href);
  const name = firstName(member.fullName);
  const tasks = startChecklist({ circles: member.circles.length });
  const done = tasks.filter((task) => task.done).length;
  const progress = t('member.checklistProgress', { done, total: tasks.length });

  return (
    <Screen bottomSpace={TAB_BAR_SPACE}>
      <View style={styles.top}>
        <LogoTile />
        <View style={styles.fill}>
          <Label>{name ? t('member.greeting', { name }) : t('member.greetingNoName')}</Label>
          <Heading>{t('nav.home')}</Heading>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={t('nav.notifications')} onPress={() => go('/notifications')} style={styles.iconButton}>
          <Icon name="notification" />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t('a11y.accountMenu')} onPress={() => go('/profil')} style={styles.avatar}>
          {member.fullName ? <Text style={styles.initials} maxFontSizeMultiplier={1.3}>{initials(member.fullName)}</Text> : <Icon name="profil" color={colors.texteSurNuit} />}
        </Pressable>
      </View>

      <View style={styles.ask}>
        <Title>{t('home.title')}</Title>
        <Button label={t('post.create')} icon="plus" onPress={() => go('/publier')} />
        <Pressable accessibilityRole="button" accessibilityLabel={t('search.labelHome')} onPress={() => go('/annuaire')} style={styles.search}>
          <Icon name="recherche" color={colors.texteSecondaire} />
          <Text numberOfLines={1} style={styles.searchText}>
            {t('search.placeholderHome')}
          </Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Label header>{t('onboarding.checklist')}</Label>
        <View style={styles.list}>
          <View style={styles.progress}>
            <Body tone="strong">{progress}</Body>
            <View
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel={t('onboarding.checklist')}
              accessibilityValue={{ min: 0, max: tasks.length, now: done, text: progress }}
              style={styles.bar}
            >
              <View style={[styles.barFill, { width: `${(done / tasks.length) * 100}%` }]} />
            </View>
          </View>
          {tasks.map((task) => {
            const { href, icon, hint } = TASKS[task.id];
            const label = t(`member.checklist.${task.id}`);
            const status = t(task.done ? 'member.checklist.done' : 'member.checklist.todo');
            const content = (
              <>
                <View style={[styles.disc, task.done && styles.discDone]}>
                  <Icon name={task.done ? 'verifie' : icon} />
                </View>
                <View style={styles.fill}>
                  <Body tone={task.done ? 'soft' : 'strong'}>{label}</Body>
                  {task.done ? <Text style={styles.done}>{status}</Text> : hint ? <Text style={styles.hint}>{t(hint)}</Text> : null}
                </View>
              </>
            );
            return task.done || !href ? (
              <View key={task.id} accessible style={styles.task}>
                {content}
              </View>
            ) : (
              <Pressable
                key={task.id}
                accessibilityRole="button"
                accessibilityLabel={`${label} · ${status}`}
                accessibilityHint={hint ? t(hint) : undefined}
                onPress={() => go(href)}
                style={styles.task}
              >
                {content}
                <Icon name="chevron" />
              </Pressable>
            );
          })}
        </View>
      </View>

      <EmptyState icon="accueil" title={t('state.emptyFeed')} body={t('member.emptyFeedBody')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', gap: space[12] },
  iconButton: { width: target.confort, height: target.confort, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: target.confort, height: target.confort, alignItems: 'center', justifyContent: 'center', borderRadius: 28, backgroundColor: colors.fondNuit },
  initials: { fontFamily: fonts.strong, fontSize: 16, lineHeight: 24, color: colors.texteSurNuit },
  ask: { gap: 14 },
  search: {
    flexDirection: 'row',
    minHeight: target.confort,
    alignItems: 'center',
    gap: space[12],
    paddingHorizontal: space[20],
    borderWidth: 1,
    borderColor: colors.bordureForte,
    borderRadius: 28,
  },
  searchText: { flex: 1, fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.texteSecondaire },
  section: { gap: space[12] },
  list: { gap: 4, paddingTop: space[20], paddingBottom: space[8], paddingHorizontal: space[16], borderWidth: 1, borderColor: colors.bordureDouce, borderRadius: 20 },
  progress: { gap: space[8], paddingHorizontal: 4, paddingBottom: space[8] },
  bar: { height: 8, overflow: 'hidden', borderRadius: 4, backgroundColor: colors.fondSable },
  barFill: { height: 8, borderRadius: 4, backgroundColor: colors.actionPrincipale },
  task: { flexDirection: 'row', minHeight: 64, alignItems: 'center', gap: space[12], paddingVertical: space[8], paddingHorizontal: 4 },
  disc: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20, backgroundColor: colors.fondOrDoux },
  discDone: { backgroundColor: colors.fondSable },
  done: { fontFamily: fonts.strong, fontSize: 14, lineHeight: 20, color: colors.retourSucces },
  hint: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.texteSecondaire },
});
