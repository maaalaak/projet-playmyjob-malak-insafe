/** Un métier qui défile dans le haut de la page d'accueil. */
export interface FeaturedJob {
  icon: string;
  name: string;
}

/** Une étape de « Comment ça marche ». */
export interface HomeStep {
  icon: string;
  title: string;
  text: string;
}

/** Une petite fenêtre du défilement « Des métiers à essayer ». */
export interface JobCategory {
  icon: string;
  domain: string;
  job: string;
  line: string;
  color: string;
}
