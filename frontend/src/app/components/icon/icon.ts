import { Component, input, InputSignal } from '@angular/core';
import { IconName } from '../../interfaces/icon-name';

/** Une icône fine au trait, qui prend la couleur et la taille du texte autour d'elle. */
@Component({
  selector: 'app-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
  host: { 'aria-hidden': 'true' },
})
export class Icon {
  public readonly name: InputSignal<IconName> = input.required<IconName>();
  /** Remplit l'icône (par exemple le cœur d'une offre en favori). */
  public readonly filled: InputSignal<boolean> = input<boolean>(false);
}
