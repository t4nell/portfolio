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
  selector: 'app-legal-notice',
  imports: [Footer],
  templateUrl: './legalNotice.html',
  styleUrl: './legalNotice.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LegalNotice {
  private readonly router = inject(Router);
  readonly lang = inject(LanguageService);

  /**
   * Scrolls to the top after the legal notice page rendered.
   */
  constructor() {
    afterNextRender(() => window.scrollTo({ top: 0 }));
  }

  /**
   * Navigates back to the homepage from the legal notice.
   * @returns Promise that resolves after navigation finished
   */
  async goHome(): Promise<void> {
    await this.router.navigate(['/']);
    window.scrollTo({ top: 0 });
  }
}
