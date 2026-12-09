import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  inject
} from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from '../../core/language/language.service';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-privacy-policy',
  imports: [Footer],
  templateUrl: './privacyPolicy.html',
  styleUrl: './privacyPolicy.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrivacyPolicy {
  private readonly router = inject(Router);
  readonly lang = inject(LanguageService);

  /**
   * Scrolls to the top after the privacy policy page rendered.
   */
  constructor() {
    afterNextRender(() => window.scrollTo({ top: 0 }));
  }

  /**
   * Navigates back to the homepage from the privacy policy.
   * @returns Promise that resolves after navigation finished
   */
  async goHome(): Promise<void> {
    await this.router.navigate(['/']);
    window.scrollTo({ top: 0 });
  }
}
