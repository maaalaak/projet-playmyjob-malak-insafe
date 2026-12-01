import { IconName } from './icon-name';

/** Une étape de « Comment ça marche ». */
export interface HomeStep {
  icon: IconName;
  title: string;
  text: string;
}

/** Une petite fenêtre du défilement « Des métiers à essayer ». */
export interface JobCategory {
  domain: string;
  job: string;
  line: string;
  color: string;
}
