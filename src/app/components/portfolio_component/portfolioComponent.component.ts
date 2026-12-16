import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/language/language.service';
import { Lang } from '../../core/language/translations';
import { RevealOnScrollDirective } from '../../core/reveal-on-scroll.directive';

interface Project {
  name: string;
  skills: string;
  description: Record<Lang, string>;
  image: string;
  link: string;
  github: string;
}

@Component({
  selector: 'app-portfolio-component',
  imports: [RevealOnScrollDirective],
  templateUrl: './portfolioComponent.component.html',
  styleUrl: './portfolioComponent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'portfolio' }
})
export class PortfolioComponent {
  readonly lang = inject(LanguageService);

  private readonly projectData: Project[] = [
    {
      name: 'Poll-App',
      skills: 'Figma | Angular | TypeScript | HTML | CSS | Supabase',
      description: {
        en: 'Survey app for creating and taking polls. Browse surveys, \nadd questions with answer options and store responses \nin a Supabase database.',
        de: 'Umfrage-App zum Erstellen und Ausfüllen von Polls. Umfragen durchstöbern, \nFragen mit Antwortoptionen hinzufügen und Antworten \nin einer Supabase-Datenbank speichern.'
      },
      image: '/assets/images/pollApp.webp',
      link: 'https://pollapp.michel-korfmacher.de',
      github: 'https://github.com/t4nell/pollapp'
    },
    {
      name: 'Succublood',
      skills: 'Figma | JavaScript | HTML | CSS | OOP | Canvas',
      description: {
        en: 'Jump-and-run browser game built with the Canvas API. \nFight demons, collect items and defeat the end boss \nusing melee and ranged attacks.',
        de: 'Jump-and-Run-Browserspiel mit der Canvas API. \nBekämpfe Dämonen, sammle Items und besiege den Endboss \nmit Nah- und Fernkampf.'
      },
      image: '/assets/images/succblood.webp',
      link: 'https://succublood.michel-korfmacher.de',
      github: 'https://github.com/t4nell/Succublood'
    },
    {
      name: 'Join',
      skills: 'Figma | TypeScript | HTML | CSS | Firebase',
      description: {
        en: 'Task manager inspired by the Kanban System. \nCreate and organize tasks using drag and drop functions, \nassign users and categories.',
        de: 'Task-Manager inspiriert vom Kanban-System. \nErstelle und organisiere Aufgaben per Drag and Drop, \nweise Nutzer und Kategorien zu.'
      },
      image: '/assets/images/join.webp',
      link: 'https://join.michel-korfmacher.de',
      github: 'https://github.com/t4nell/Join-455'
    },
    {
      name: 'Memory',
      skills: 'Figma | TypeScript | HTML | CSS | Vite',
      description: {
        en: 'Two-player memory game in the browser. \nChoose a theme, starting player and board size, \nthen flip cards to find matching pairs.',
        de: 'Zweispieler-Memory im Browser. \nWähle Theme, Startspieler und Spielfeldgröße, \ndecke Karten auf und finde passende Paare.'
      },
      image: '/assets/images/memory.webp',
      link: 'https://memory.michel-korfmacher.de',
      github: 'https://github.com/t4nell/Memory-app'
    }
  ];

  readonly projects = computed(() => {
    const current = this.lang.lang();
    return this.projectData.map((project) => ({
      ...project,
      description: project.description[current]
    }));
  });
}
