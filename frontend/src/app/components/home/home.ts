import { Component, computed, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { interval } from 'rxjs';
import { HomeStep } from '../../interfaces/home-content';
import { FeatureShowcase } from '../feature-showcase/feature-showcase';
import { Icon } from '../icon/icon';
import { JobCarousel } from '../job-carousel/job-carousel';
import { SimulationPreview } from '../simulation-preview/simulation-preview';

const JOB_CHANGE_MS: number = 2500;

@Component({
  imports: [MatButtonModule, RouterLink, FeatureShowcase, Icon, JobCarousel, SimulationPreview],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly jobs: readonly string[] = ['infirmier·e', 'cuisinier·e', 'commercial·e', 'développeur·se', 'chef de chantier'];

  protected readonly steps: readonly HomeStep[] = [
    { icon: 'search', title: 'Choisis une vraie offre', text: "Cherche parmi les offres d'emploi réelles, dans le métier et la ville de ton choix." },
    { icon: 'play', title: 'Vis ta journée', text: "L'IA crée ton équipe et tes situations. Réponds par écrit ou à voix haute, même dans l'urgence." },
    { icon: 'trophy', title: 'Découvre ton verdict', text: 'Score de compatibilité, points forts, conseil… et la décision du manager : embauché·e ?' },
  ];

  /** Un compteur qui avance toutes les 2,5 secondes : il choisit le métier affiché. */
  private readonly tick: Signal<number> = toSignal(interval(JOB_CHANGE_MS), { initialValue: 0 });
  protected readonly currentJob: Signal<string> = computed(() => this.jobs[this.tick() % this.jobs.length]);
}
