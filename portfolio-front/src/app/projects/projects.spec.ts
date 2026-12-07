import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { Projects } from './projects';
import { LANGUAGE, LanguageService } from '../shared/services/language-service';
import { UserInformationService } from '../shared/services/user-information-service';
import { PROJECT_STATUS, ProjectStatus } from '../core/constants/project-status';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [
        provideTranslateService({ lang: LANGUAGE.ENGLISH, fallbackLang: LANGUAGE.ENGLISH }),
      ],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation(LANGUAGE.ENGLISH, {
      COMMON: { RANGE_TO: 'to', TO_PRESENT: 'to Present' },
      PROJECTS_PAGE: { PUBLIC_CODE: 'Public code', STATUS: { FINISHED: 'Finished' } },
    });
    translate.setTranslation(LANGUAGE.SPANISH, {
      COMMON: { RANGE_TO: 'a', TO_PRESENT: 'al Presente' },
    });

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function element(): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  function projectIndex(status: ProjectStatus): number {
    return component.entries().findIndex((entry) => entry.project.status === status);
  }

  function projectArticle(status: ProjectStatus): HTMLElement {
    return element().querySelectorAll<HTMLElement>('article.project')[projectIndex(status)];
  }

  function projectTags(status: ProjectStatus): string[] {
    return Array.from(
      projectArticle(status).querySelectorAll('.project-main > .tag-list:first-child li'),
    ).map((tag) => tag.textContent!.trim());
  }

  it('should render one h1 and one article per project', () => {
    const projects = TestBed.inject(UserInformationService).getProjects();

    expect(element().querySelectorAll('h1').length).toBe(1);
    expect(element().querySelectorAll('article.project').length).toBe(projects.length);
  });

  it('should show when the project started, without dashes, and that its code is public', () => {
    expect(projectTags(PROJECT_STATUS.IN_DEVELOPMENT)).toContain('Nov 2026 to Present');
    expect(projectTags(PROJECT_STATUS.IN_DEVELOPMENT)).toContain('Public code');
  });

  it('should show a finished project with its end date and a link to its demo', () => {
    const { project } = component.entries()[projectIndex(PROJECT_STATUS.FINISHED)];
    const links = Array.from(
      projectArticle(PROJECT_STATUS.FINISHED).querySelectorAll('.project-actions a'),
    ).map((link) => link.getAttribute('href'));

    expect(projectTags(PROJECT_STATUS.FINISHED)).toContain('Finished');
    expect(projectTags(PROJECT_STATUS.FINISHED)).toContain('Dec 2026');
    expect(links).toEqual([project.demoUrl, project.repositoryUrl]);
  });

  it('should color the status badge by status', () => {
    const badgeClasses = (status: ProjectStatus) =>
      projectArticle(status).querySelector('.status-badge')!.classList;

    expect(badgeClasses(PROJECT_STATUS.FINISHED)).toContain('status-finished');
    expect(badgeClasses(PROJECT_STATUS.IN_DEVELOPMENT)).toContain('status-in-development');
  });

  it('should format the start date in the active language', async () => {
    TestBed.inject(LanguageService).setLanguage(LANGUAGE.SPANISH);
    await fixture.whenStable();

    const inDevelopment = projectIndex(PROJECT_STATUS.IN_DEVELOPMENT);

    expect(component.entries()[inDevelopment].period).toBe('Nov 2026 al Presente');
    expect(projectTags(PROJECT_STATUS.IN_DEVELOPMENT)).toContain('Nov 2026 al Presente');
  });

  it('should link to the repository in a new tab', () => {
    const { project } = component.entries()[projectIndex(PROJECT_STATUS.IN_DEVELOPMENT)];
    const link = projectArticle(PROJECT_STATUS.IN_DEVELOPMENT).querySelector(
      '.project-actions a',
    ) as HTMLAnchorElement;

    expect(link.getAttribute('href')).toBe(project.repositoryUrl);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener');
  });

  it('should list every design decision in order', () => {
    const { project } = component.entries()[projectIndex(PROJECT_STATUS.FINISHED)];
    const article = projectArticle(PROJECT_STATUS.FINISHED);

    expect(article.querySelectorAll('.decision').length).toBe(project.designDecisions.length);
    expect(article.querySelector('.decision-number')?.textContent).toBe('1');
  });
});
