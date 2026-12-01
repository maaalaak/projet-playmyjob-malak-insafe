import { GaugeDefinition } from '../interfaces/gauge-definition';

/** Les quatre jauges de la journée, dans l'ordre d'affichage. */
export const GAUGE_DEFINITIONS: readonly GaugeDefinition[] = [
  { key: 'team', label: "Moral de l'équipe", icon: 'users' },
  { key: 'client', label: 'Personnes servies', icon: 'smile' },
  { key: 'time', label: 'Temps', icon: 'clock' },
  { key: 'quality', label: 'Qualité', icon: 'star' },
];
