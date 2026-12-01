import { Component } from '@angular/core';
import { Icon } from '../icon/icon';

/** Des fenêtres animées qui montrent, en boucle, ce que le joueur vit pendant une simulation. */
@Component({
  imports: [Icon],
  selector: 'app-feature-showcase',
  styleUrl: './feature-showcase.scss',
  templateUrl: './feature-showcase.html',
})
export class FeatureShowcase {}
