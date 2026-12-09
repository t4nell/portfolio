import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AboutMeComponent } from '../../components/about_me_component/aboutMeComponent.component';
import { HeroComponent } from '../../components/hero_component/heroComponent.component';
import { PortfolioComponent } from '../../components/portfolio_component/portfolioComponent.component';
import { ReferencesComponent } from '../../components/references_component/referencesComponent.component';
import { SayHiComponent } from '../../components/say_hi_component/sayHiComponent.component';
import { SectionTransitionComponent } from '../../components/section_transition_component/sectionTransitionComponent.component';
import { SkillsComponent } from '../../components/skills_component/skillsComponent.component';

@Component({
  selector: 'app-home',
  imports: [
    HeroComponent,
    AboutMeComponent,
    SectionTransitionComponent,
    SkillsComponent,
    PortfolioComponent,
    ReferencesComponent,
    SayHiComponent
  ],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home {}
