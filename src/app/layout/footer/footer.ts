import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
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
  readonly lang = inject(LanguageService);
  readonly socials = socials;

  private readonly router = inject(Router);

  /**
   * Opens the legal notice route from the footer link.
   * @param event - The click event from the legal notice link
   * @returns Promise that resolves after navigation finished
   */
  async onLegalClick(event: Event): Promise<void> {
    event.preventDefault();
    await this.router.navigate(['/legal-notice']);
  }
}
