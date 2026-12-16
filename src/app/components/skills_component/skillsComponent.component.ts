import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../core/language/language.service';
import { StaggerOnScrollDirective } from '../../core/stagger-on-scroll.directive';

@Component({
  selector: 'app-skills-component',
  imports: [StaggerOnScrollDirective],
  templateUrl: './skillsComponent.component.html',
  styleUrl: './skillsComponent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'skills' }
})
export class SkillsComponent {
  readonly lang = inject(LanguageService);
}
