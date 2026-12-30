/**
 * Pages réservées aux membres : titres de la page d'accès (visiteur, E01-REQ-12, 13) et de
 * la page de l'espace membre. Aucun titre ne dépend du contenu demandé (INV-1).
 */
export const reserved = {
  directory: { access: 'directoryMembersOnly', body: 'body', header: 'directoryHeader', title: 'nav.directory' },
  profile: { access: 'profileMembersOnly', body: 'body', header: 'membersHeader', title: 'member.pages.memberProfile' },
  company: { access: 'companyMembersOnly', body: 'body', header: 'membersHeader', title: 'member.pages.company' },
  opportunity: { access: 'opportunityMembersOnly', body: 'body', header: 'membersHeader', title: 'member.pages.opportunity' },
  circles: { access: 'circleMembersOnly', body: 'body', header: 'membersHeader', title: 'nav.circles' },
  circle: { access: 'circleMembersOnly', body: 'body', header: 'membersHeader', title: 'member.pages.circle' },
  feed: { access: 'feedMembersOnly', body: 'postsBody', header: 'postsHeader', title: 'nav.feed' },
  post: { access: 'postsMembersOnly', body: 'postsBody', header: 'postsHeader', title: 'member.pages.post' },
  messages: { access: 'membersOnly', body: 'body', header: 'membersHeader', title: 'nav.messages' },
  invite: { access: 'membersOnly', body: 'body', header: 'membersHeader', title: 'member.checklist.invite' },
} as const;

export type ReservedKind = keyof typeof reserved;
