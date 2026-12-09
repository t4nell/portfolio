import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Menu } from './layout/menu/menu';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Menu],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  private readonly router = inject(Router);

  readonly menuOpen = signal(false);

  /**
   * Toggles the overlay menu and syncs body scroll locking.
   */
  toggleMenu(): void {
    this.menuOpen.update((isOpen) => !isOpen);
    this.syncBodyScroll();
  }

  /**
   * Closes the menu, goes home and scrolls to the hero.
   * @returns Promise that resolves after navigation finished
   */
  async goToHero(): Promise<void> {
    this.menuOpen.set(false);
    this.syncBodyScroll();
    await this.router.navigate(['/']);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Closes the menu, goes home and scrolls to a section.
   * @param sectionId - The DOM id of the target section
   * @returns Promise that resolves after navigation finished
   */
  async goToSection(sectionId: string): Promise<void> {
    this.menuOpen.set(false);
    this.syncBodyScroll();
    await this.router.navigate(['/']);
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  /**
   * Locks or unlocks body scrolling based on the menu state.
   */
  private syncBodyScroll(): void {
    document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }
}
