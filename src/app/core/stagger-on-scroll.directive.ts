import {
  Directive,
  ElementRef,
  OnDestroy,
  afterNextRender,
  inject,
  signal
} from '@angular/core';

@Directive({
  selector: '[appStaggerOnScroll]',
  host: {
    class: 'stagger-on-scroll',
    '[class.stagger-on-scroll--visible]': 'isVisible()'
  }
})
export class StaggerOnScrollDirective implements OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  readonly isVisible = signal(false);

  constructor() {
    afterNextRender(() => this.startObserving());
  }

  /**
   * Starts watching the host list for viewport entry.
   */
  private startObserving(): void {
    this.observer = new IntersectionObserver(
      (entries) => this.onIntersect(entries),
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
    );
    this.observer.observe(this.el.nativeElement);
  }

  /**
   * Reveals staggered children once the list intersects.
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
