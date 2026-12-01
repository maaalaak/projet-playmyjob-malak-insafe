import { Component, computed, signal, Signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { interval } from 'rxjs';
import { JobCategory } from '../../interfaces/home-content';

const PAGE_SIZE: number = 3;
const AUTO_PLAY_MS: number = 5000;

@Component({
  imports: [RouterLink],
  selector: 'app-job-carousel',
  styleUrl: './job-carousel.scss',
  templateUrl: './job-carousel.html',
})
export class JobCarousel {
  protected readonly categories: readonly JobCategory[] = [
    { domain: 'Santé', job: 'infirmier', line: '« La chambre 12 sonne, tu y vas ? »', color: '#3a5bff' },
    { domain: 'Restauration', job: 'cuisinier', line: '« Trois tables d’un coup, chef ! »', color: '#7b5cff' },
    { domain: 'Tech', job: 'développeur', line: '« Le site est en panne, on fait quoi ? »', color: '#ff6b4a' },
    { domain: 'BTP', job: 'chef de chantier', line: '« La livraison de béton a du retard. »', color: '#3a5bff' },
    { domain: 'Commerce', job: 'vendeur', line: '« Une cliente veut un remboursement. »', color: '#7b5cff' },
    { domain: 'Éducation', job: 'professeur', line: '« Un élève n’a pas rendu son devoir. »', color: '#ff6b4a' },
    { domain: 'Logistique', job: 'chauffeur livreur', line: '« Le colis 42 n’est pas dans le camion ! »', color: '#3a5bff' },
    { domain: 'Hôtellerie', job: 'réceptionniste', line: '« Le client de la 305 est en colère. »', color: '#7b5cff' },
    { domain: 'Banque', job: 'conseiller bancaire', line: '« Un client veut un prêt pour demain. »', color: '#ff6b4a' },
  ];

  /** Les fenêtres rangées par groupes de 3 : un groupe par page. */
  protected readonly pages: Signal<JobCategory[][]> = computed(() =>
    Array.from({ length: Math.ceil(this.categories.length / PAGE_SIZE) }, (_: unknown, page: number) =>
      this.categories.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
    ),
  );
  protected readonly page: WritableSignal<number> = signal<number>(0);
  /** Le défilement automatique s'arrête quand la souris ou le clavier est sur le carrousel. */
  protected readonly paused: WritableSignal<boolean> = signal<boolean>(false);

  constructor() {
    interval(AUTO_PLAY_MS)
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (!this.paused()) {
          this.next();
        }
      });
  }

  protected next(): void {
    this.page.update((page: number) => (page + 1) % this.pages().length);
  }

  protected previous(): void {
    this.page.update((page: number) => (page - 1 + this.pages().length) % this.pages().length);
  }

  protected goTo(page: number): void {
    this.page.set(page);
  }
}
