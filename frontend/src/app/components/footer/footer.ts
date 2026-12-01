import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavigationLink } from '../../interfaces/navigation-link';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  private readonly viewportScroller: ViewportScroller = inject(ViewportScroller);

  protected readonly year: number = new Date().getFullYear();
  protected readonly links: readonly NavigationLink[] = [
    { label: 'Accueil', path: '/' },
    { label: 'Offres', path: '/offers' },
    { label: 'Favoris', path: '/favorites' },
    { label: 'Profil', path: '/profile' },
  ];
  protected readonly popularJobs: readonly string[] = ['infirmier', 'cuisinier', 'développeur', 'vendeur', 'chef de chantier'];

  /** Remonte en haut de la page, avec l'outil d'Angular plutôt qu'en touchant au document. */
  protected scrollToTop(): void {
    this.viewportScroller.scrollToPosition([0, 0]);
  }
}
