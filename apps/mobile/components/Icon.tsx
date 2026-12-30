import { Image, type ImageSourcePropType } from 'react-native';
import { colors } from '@connectlene/ui-tokens';

/** Icônes Figma (section « Icônes » : 24 px, trait 2 px), exportées en image et teintées ici. */
const ICONS = {
  accueil: require('../assets/icons/accueil.png'),
  alerte: require('../assets/icons/alerte.png'),
  calendrier: require('../assets/icons/calendrier.png'),
  cercles: require('../assets/icons/cercles.png'),
  chevron: require('../assets/icons/chevron.png'),
  envoyer: require('../assets/icons/envoyer.png'),
  fermer: require('../assets/icons/fermer.png'),
  'fleche-droite': require('../assets/icons/fleche-droite.png'),
  globe: require('../assets/icons/globe.png'),
  messages: require('../assets/icons/messages.png'),
  notification: require('../assets/icons/notification.png'),
  partager: require('../assets/icons/partager.png'),
  plus: require('../assets/icons/plus.png'),
  profil: require('../assets/icons/profil.png'),
  recherche: require('../assets/icons/recherche.png'),
  retour: require('../assets/icons/retour.png'),
  verifie: require('../assets/icons/verifie.png'),
} satisfies Record<string, ImageSourcePropType>;

export type IconName = keyof typeof ICONS;

/** Décorative : le mot à côté, ou le libellé du bouton, porte le sens. */
export function Icon({ name, size = 24, color = colors.textePrincipal }: { name: IconName; size?: number; color?: string }) {
  return <Image source={ICONS[name] as ImageSourcePropType} accessible={false} tintColor={color} style={{ width: size, height: size }} />;
}
