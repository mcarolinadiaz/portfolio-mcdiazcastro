import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { Projects } from './projects';
import { LANGUAGE, LanguageService } from '../shared/services/language-service';
import { UserInformationService } from '../shared/services/user-information-service';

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
      PROJECTS_PAGE: { PUBLIC_CODE: 'Public code · {{license}} license' },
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

  function projectTags(): string[] {
    return Array.from(element().querySelectorAll('.project-main > .tag-list:first-child li')).map(
      (tag) => tag.textContent!.trim(),
    );
  }

  it('should render one h1 and one article per project', () => {
    const projects = TestBed.inject(UserInformationService).getProjects();

    expect(element().querySelectorAll('h1').length).toBe(1);
    expect(element().querySelectorAll('article.project').length).toBe(projects.length);
  });

  it('should show when the project started, without dashes, and its license', () => {
    expect(projectTags()).toContain('Nov 2026 to Present');
    expect(projectTags()).toContain('Public code · MIT license');
  });

  it('should format the start date in the active language', async () => {
    TestBed.inject(LanguageService).setLanguage(LANGUAGE.SPANISH);
    await fixture.whenStable();

    expect(component.entries()[0].period).toBe('Nov 2026 al Presente');
    expect(projectTags()).toContain('Nov 2026 al Presente');
  });

  it('should link to the repository in a new tab', () => {
    const [{ project }] = component.entries();
    const link = element().querySelector('.project-actions a') as HTMLAnchorElement;

    expect(link.getAttribute('href')).toBe(project.repositoryUrl);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener');
  });

  it('should list every design decision in order', () => {
    const [{ project }] = component.entries();

    expect(element().querySelectorAll('.decision').length).toBe(project.designDecisions.length);
    expect(element().querySelector('.decision-number')?.textContent).toBe('1');
  });
});
