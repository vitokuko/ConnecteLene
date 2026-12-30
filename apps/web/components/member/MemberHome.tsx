import { useTranslations } from 'next-intl';
import { firstName, startChecklist } from '@connectlene/core';
import { Link } from '@/i18n/navigation';
import { routes } from '@/lib/site';
import { Icon } from '../Icon';
import { ManjakFrieze } from '../ManjakFrieze';
import styles from './Member.module.css';

const TASKS = {
  profile: { href: null, icon: 'profil' },
  circles: { href: routes.circles, icon: 'cercles' },
  invite: { href: routes.invite, icon: 'partager' },
} as const;

/** Accueil d'un nouveau membre : « Pour bien démarrer » et le fil encore vide (écran 51). */
export function MemberHome({ fullName, circles }: { fullName: string | null; circles: number }) {
  const t = useTranslations();
  const name = firstName(fullName);
  const tasks = startChecklist({ circles });
  const done = tasks.filter((task) => task.done).length;
  const initials = (fullName ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <div className={styles.home}>
      <aside className={styles.profile}>
        <div className={styles.profileTop}>
          <ManjakFrieze />
        </div>
        <span aria-hidden="true" className={styles.avatar}>
          {initials || <Icon name="profil" />}
        </span>
        <p className={styles.profileName}>{fullName}</p>
      </aside>
      <div className={styles.column}>
        <div>
          <h1 className={`texte-libelle ${styles.greeting}`}>{name ? t('member.greeting', { name }) : t('member.greetingNoName')}</h1>
          <p className={styles.title}>{t('home.title')}</p>
        </div>
        <section className={styles.card} aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={styles.cardTitle}>
            {t('onboarding.checklist')}
          </h2>
          <p className={styles.progressText}>{t('member.checklistProgress', { done, total: tasks.length })}</p>
          <div aria-hidden="true" className={styles.progress}>
            <div style={{ width: `${(done / tasks.length) * 100}%` }} />
          </div>
          <ul className={styles.tasks}>
            {tasks.map((task) => {
              const label = t(`member.checklist.${task.id}`);
              const { href, icon } = TASKS[task.id];
              return (
                <li key={task.id} className={styles.task}>
                  <span className={styles.taskIcon}>
                    <Icon name={task.done ? 'verifie' : icon} />
                  </span>
                  <div>
                    {href ? (
                      <Link href={href} className={styles.taskLink}>
                        {label}
                      </Link>
                    ) : (
                      <span className={styles.taskLink}>{label}</span>
                    )}
                    {task.id === 'profile' ? null : <p className={styles.hint}>{t(`member.checklist.${task.id}Hint`)}</p>}
                  </div>
                  <span className={styles.state} data-done={task.done}>
                    {t(task.done ? 'member.checklist.done' : 'member.checklist.todo')}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
        <section className={styles.empty} aria-labelledby="feed-title">
          <span className={styles.medallion}>
            <Icon name="messages" size={32} />
          </span>
          <h2 id="feed-title" className={styles.cardTitle}>
            {t('state.emptyFeed')}
          </h2>
          <p className={styles.hint}>{t('member.emptyFeedBody')}</p>
        </section>
      </div>
    </div>
  );
}
