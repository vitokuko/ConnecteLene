/** Pages réservées de l'app : mêmes titres d'accès que le web, jamais tirés du contenu (INV-1). */
export const reserved = {
  directory: { access: 'directoryMembersOnly', body: 'body', title: 'nav.directory', icon: 'recherche' },
  profile: { access: 'profileMembersOnly', body: 'body', title: 'member.pages.memberProfile', icon: 'profil' },
  company: { access: 'companyMembersOnly', body: 'body', title: 'member.pages.company', icon: 'cercles' },
  opportunity: { access: 'opportunityMembersOnly', body: 'body', title: 'member.pages.opportunity', icon: 'recherche' },
  circles: { access: 'circleMembersOnly', body: 'body', title: 'nav.circles', icon: 'cercles' },
  circle: { access: 'circleMembersOnly', body: 'body', title: 'member.pages.circle', icon: 'cercles' },
  feed: { access: 'feedMembersOnly', body: 'postsBody', title: 'nav.home', icon: 'accueil' },
  post: { access: 'postsMembersOnly', body: 'postsBody', title: 'member.pages.post', icon: 'messages' },
  events: { access: 'membersOnly', body: 'body', title: 'nav.events', icon: 'calendrier' },
  messages: { access: 'membersOnly', body: 'body', title: 'nav.messages', icon: 'messages' },
  invite: { access: 'membersOnly', body: 'body', title: 'member.checklist.invite', icon: 'partager' },
  myProfile: { access: 'membersOnly', body: 'body', title: 'nav.profile', icon: 'profil' },
  compose: { access: 'membersOnly', body: 'body', title: 'post.create', icon: 'plus' },
  notifications: { access: 'membersOnly', body: 'body', title: 'nav.notifications', icon: 'notification' },
} as const;

export type ReservedKind = keyof typeof reserved;
