/**
 * Variables Figma pour l'application (React Native ne lit pas le CSS). Mêmes valeurs que
 * `tokens.css` : un test de `apps/mobile` échoue si les deux fichiers divergent.
 */
export const colors = {
  fondPage: '#ffffff',
  fondSurface: '#ffffff',
  fondSable: '#f3e6d3',
  fondNuit: '#0e1320',
  fondOr: '#d9a441',
  fondOrDoux: '#f7ebcf',
  textePrincipal: '#1a1410',
  texteSecondaire: '#6e5a48',
  texteSurAction: '#ffffff',
  texteSurNuit: '#f3e6d3',
  texteSurNuitSecondaire: '#d9c7ae',
  texteDesactive: '#b5a48c',
  actionPrincipale: '#a84a23',
  actionPrincipalePressee: '#8a3b1b',
  actionDesactivee: '#e6d9c6',
  bordureDouce: '#e6d9c6',
  bordureForte: '#1a1410',
  bordureFocus: '#0e1320',
  retourErreur: '#9b2c2c',
  retourSucces: '#3f6b3a',
} as const;

export const space = { 8: 8, 12: 12, 16: 16, 20: 20, 24: 24, 32: 32, 48: 48 } as const;
export const radius = { s: 8, m: 12, l: 16, pilule: 999 } as const;
/** Cibles tactiles (dossier §8). */
export const target = { min: 44, confort: 56 } as const;
