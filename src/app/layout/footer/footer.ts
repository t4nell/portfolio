import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { LanguageService } from '../../core/language/language.service';
import { socials } from '../../core/socials';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Footer {
  readonly showArrow = input(true);
  readonly legalClick = output<void>();
  readonly lang = inject(LanguageService);
  readonly socials = socials;

  /**
   * Opens the legal notice view from the footer link.
   * @param event - The click event from the legal notice link
   */
  onLegalClick(event: Event): void {
    event.preventDefault();
    this.legalClick.emit();
  }
}
