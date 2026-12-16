import {
  Directive,
  ElementRef,
  OnDestroy,
  afterNextRender,
  inject,
  signal
} from '@angular/core';

@Directive({
  selector: '[appRevealOnScroll]',
  host: {
    class: 'reveal-on-scroll',
    '[class.reveal-on-scroll--visible]': 'isVisible()'
  }
})
export class RevealOnScrollDirective implements OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  readonly isVisible = signal(false);

  constructor() {
    afterNextRender(() => this.startObserving());
  }

  /**
   * Starts watching the host element for viewport entry.
   */
  private startObserving(): void {
    this.observer = new IntersectionObserver(
      (entries) => this.onIntersect(entries),
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );
    this.observer.observe(this.el.nativeElement);
  }

  /**
   * Reveals the element once it intersects and stops observing.
   * @param entries - Intersection observer entries
   */
  private onIntersect(entries: IntersectionObserverEntry[]): void {
    if (!entries.some((entry) => entry.isIntersecting)) {
      return;
    }
    this.isVisible.set(true);
    this.observer?.disconnect();
  }

  /**
   * Disconnects the intersection observer when the directive is destroyed.
   */
  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
