import { Component, computed, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { interval } from 'rxjs';
import { FeaturedJob, HomeStep } from '../../interfaces/home-content';
import { FeatureShowcase } from '../feature-showcase/feature-showcase';
import { JobCarousel } from '../job-carousel/job-carousel';
import { SimulationPreview } from '../simulation-preview/simulation-preview';

const JOB_CHANGE_MS: number = 2500;

@Component({
  imports: [MatButtonModule, RouterLink, FeatureShowcase, JobCarousel, SimulationPreview],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly jobs: readonly FeaturedJob[] = [
    { icon: '🩺', name: 'infirmier·e' },
    { icon: '🍳', name: 'cuisinier·e' },
    { icon: '💼', name: 'commercial·e' },
    { icon: '💻', name: 'développeur·se' },
    { icon: '🦺', name: 'chef de chantier' },
  ];

  protected readonly steps: readonly HomeStep[] = [
    { icon: '🔎', title: 'Choisis une vraie offre', text: "Cherche parmi les offres d'emploi réelles, dans le métier et la ville de ton choix." },
    { icon: '🎭', title: 'Vis ta journée', text: "L'IA crée ton équipe et tes situations. Réponds par écrit ou à voix haute, même dans l'urgence." },
    { icon: '🏆', title: 'Découvre ton verdict', text: 'Score de compatibilité, points forts, conseil… et la décision du manager : embauché·e ?' },
  ];

  /** Un compteur qui avance toutes les 2,5 secondes : il choisit le métier affiché. */
  private readonly tick: Signal<number> = toSignal(interval(JOB_CHANGE_MS), { initialValue: 0 });
  protected readonly currentJob: Signal<FeaturedJob> = computed(() => this.jobs[this.tick() % this.jobs.length]);
}
