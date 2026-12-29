import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild
} from '@angular/core';

export type ArrowDirection = 'down-left' | 'down-right';

@Component({
  selector: 'app-section-transition-component',
  templateUrl: './sectionTransitionComponent.component.html',
  styleUrl: './sectionTransitionComponent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SectionTransitionComponent {
  readonly direction = input<ArrowDirection>('down-left');
  readonly targetId = input.required<string>();
  readonly nudged = signal(false);

  private readonly arrow = viewChild<ElementRef<HTMLImageElement>>('arrow');
  private readonly destroyRef = inject(DestroyRef);

  /**
   * Sets up the arrow intersection observer after the first render.
   */
  constructor() {
    afterNextRender(() => this.initArrowObserver());
  }

  /**
   * Observes the arrow element and cleans up on destroy.
   */
  private initArrowObserver(): void {
    const element = this.arrow()?.nativeElement;
    if (!element) {
      return;
    }

    const observer = this.createObserver();
    observer.observe(element);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  /**
   * Creates the intersection observer for the transition arrow.
   * @returns IntersectionObserver watching full visibility of the arrow
   */
  private createObserver(): IntersectionObserver {
    return new IntersectionObserver(
      ([entry]) => this.onArrowIntersect(entry),
      { threshold: [0, 1] }
    );
  }

  /**
   * Updates the nudge state when the arrow enters or leaves full view.
   * @param entry - The latest intersection observer entry
   */
  private onArrowIntersect(entry: IntersectionObserverEntry): void {
    if (entry.intersectionRatio >= 1) {
      this.nudged.set(true);
    } else if (entry.intersectionRatio === 0) {
      this.nudged.set(false);
    }
  }

  /**
   * Smoothly scrolls to the section linked by the arrow.
   * @param event - The arrow link click event
   */
  onArrowClick(event: Event): void {
    event.preventDefault();
    document.getElementById(this.targetId())?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}
