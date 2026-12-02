import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { LanguageService } from '../../core/language/language.service';
import { socials } from '../../core/socials';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Menu {
  readonly navigate = output<string>();
  readonly lang = inject(LanguageService);
  readonly socials = socials;

  /**
   * Emits a section navigation request from the overlay menu.
   * @param event - The click event from a menu link
   * @param sectionId - The target section id to navigate to
   */
  onNavigate(event: Event, sectionId: string): void {
    event.preventDefault();
    this.navigate.emit(sectionId);
  }
}
