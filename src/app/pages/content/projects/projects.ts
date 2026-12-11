import { Component, viewChild, inject } from '@angular/core';
import { ProjectInterface } from '../../../shared/interfaces/project-interface';
import { ProjectDialog } from './project-dialog/project-dialog';
import {
  TranslateService,
  TranslatePipe
} from "@ngx-translate/core";

@Component({
  selector: 'app-projects',
  imports: [ProjectDialog, TranslatePipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})

/**
 * Component for displaying the portfolio projects.
 */
export class Projects {
  private translate = inject(TranslateService);

  /** List of available projects shown in the portfolio. */
  projects: ProjectInterface[] = [
    {
      name: "Coderr",
      number: 1,
      skills: [
        {
          src: "/assets/icons/pages/skills/Angular-g.png",
          name: "Angular"
        },
        {
          src: "/assets/icons/pages/skills/TypeScript-g.png",
          name: "TypeScript"
        },
        {
          src: "/assets/icons/pages/skills/CSS-g.png",
          name: "SCSS"
        },
        {
          src: "/assets/icons/pages/skills/Python.png",
          name: "Python"
        },
        {
          src: "/assets/icons/pages/skills/Django.png",
          name: "Django"
        },
        {
          src: "/assets/icons/pages/skills/Rest-Api.png",
          name: "REST API"
        }
      ],
      src: "assets/img/coderr.png",
      about: "PROJECTS.DIALOG.CODERR",
      github: "https://github.com/AnneManthey/Coderr",
      link: "",
      inProgress: true
    },
    {
      name: "Join Issue Collector",
      number: 2,
      skills: [
        {
          src: "/assets/icons/pages/skills/HTML-g.png",
          name: "HTML"
        },
        {
          src: "/assets/icons/pages/skills/CSS-g.png",
          name: "CSS"
        },
        {
          src: "/assets/icons/pages/skills/Angular-g.png",
          name: "Angular"
        },
        {
          src: "/assets/icons/pages/skills/TypeScript-g.png",
          name: "TypeScript"
        },
        {
          src: "/assets/icons/pages/skills/Supabase.png",
          name: "Supabase"
        },
        {
          src: "/assets/icons/pages/skills/n8n.png",
          name: "n8n"
        }
      ],
      src: "assets/img/join.png",
      about: "PROJECTS.DIALOG.JOIN",
      github: "https://github.com/AnneManthey/Join",
      link: "https://join.anne-manthey.de/",
    },
    {
      name: "DA Bubble",
      number: 3,
      skills: [
        {
          src: "/assets/icons/pages/skills/HTML-g.png",
          name: "HTML"
        },
        {
          src: "/assets/icons/pages/skills/CSS-g.png",
          name: "CSS"
        },
        {
          src: "/assets/icons/pages/skills/Angular-g.png",
          name: "Angular"
        },
        {
          src: "/assets/icons/pages/skills/TypeScript-g.png",
          name: "TypeScript"
        },
        {
          src: "/assets/icons/pages/skills/Firebase.png",
          name: "Firebase"
        },
        
      ],
      src: "assets/img/DABubble.png",
      about: "PROJECTS.DIALOG.DABUBBLE",
      github: "https://github.com/AnneManthey/DABubble",
      link: "https://dabubble.anne-manthey.de/",
    },
    {
      name: "El Pollo Loco",
      number: 4,
      skills: [
        {
          src: "/assets/icons/pages/skills/HTML-g.png",
          name: "HTML"
        },
        {
          src: "/assets/icons/pages/skills/CSS-g.png",
          name: "CSS"
        },
        {
          src: "/assets/icons/pages/skills/JavaScript-g.png",
          name: "JavaScript"
        }
      ],
      src: "assets/img/pollo-loco.png",
      about: "PROJECTS.DIALOG.POLLO",
      github: "https://github.com/AnneManthey/Pollo-Loco",
      link: "https://pollo-loco.anne-manthey.de/"
    }
  ]

  /** Currently selected project for the detail dialog. */
  selectedProject: ProjectInterface | null = null;

  /** Reference to the project dialog component. */
  private readonly projectDialog = viewChild.required(ProjectDialog);

  /**
   * Opens the project dialog for the selected project.
   * @param project The project to display.
   */
  openNewProjectDialog(project: ProjectInterface): void {
    this.selectedProject = project;
    this.projectDialog().open();
  }

  /**
   * Handles the dialog close event.
   * @param confirmed Indicates whether the user confirmed the action.
   */
  onDialogClosed(confirmed: boolean): void {
    this.selectedProject = null;
    if (confirmed) {
      console.log('User hat auf Speichern geklickt!');
    } else {
      console.log('Dialog wurde abgebrochen.');
    }
  }

  /**
   * Switches to the next project in the list.
   */
  showNextProject(): void {
    if (!this.selectedProject || this.projects.length === 0) {
      return;
    }
    const currentIndex = this.projects.indexOf(this.selectedProject);
    const nextIndex = currentIndex === -1
      ? 0
      : (currentIndex + 1) % this.projects.length;
    this.selectedProject = this.projects[nextIndex];
  }
}
