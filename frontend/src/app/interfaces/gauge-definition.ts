import { IconName } from './icon-name';
import { Gauges } from './simulation';

export interface GaugeDefinition {
  key: keyof Gauges;
  label: string;
  icon: IconName;
}
