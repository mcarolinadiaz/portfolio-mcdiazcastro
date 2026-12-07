import { Service, signal } from '@angular/core';
import { UserInformation } from '../models/user-information';
import { Language } from '../models/language';
import { ProfessionalExperience } from '../models/professional-experience';
import { ProfessionalNetwork } from '../models/professional-network';
import { COMPANY } from '../../core/constants/companies';
import {
  SKILL_CATEGORIES,
  SKILL_CATEGORY,
  SKILL_CATEGORY_ORDER,
} from '../../core/constants/skill-categories';
import { SkillGroup } from '../models/skill-group';
import { Project } from '../models/project';
import { PROJECT_STATUS } from '../../core/constants/project-status';

const GENERAL_SKILLS: readonly string[] = [
  'SQL',
  'Redux',
  'Git',
  'Claude',
  'GitHub Copilot',
  'Opencode',
];

@Service()
export class UserInformationService {
  readonly languages: Language[] = [
    { idiom: 'LANGUAGES_INFO.SPANISH', level: 'LANGUAGES_INFO.NATIVE' },
    { idiom: 'LANGUAGES_INFO.ENGLISH', level: 'LANGUAGES_INFO.B2' },
  ];

  readonly professionalExperiences: ProfessionalExperience[] = [
    {
      company: 'Freelance',
      position: 'EXPERIENCE.FREELANCE_SWE.POSITION',
      startDate: new Date('2026-09-01'),
      endDate: null,
      description: 'EXPERIENCE.FREELANCE_SWE.DESCRIPTION',
      stack: ['PHP', 'Laravel', 'MariaDB', 'HTML', 'JavaScript', 'CSS'],
    },
    {
      company: COMPANY.UNICEN,
      position: 'EXPERIENCE.UNICEN_TA.POSITION',
      dates: [
        { startDate: new Date('2026-08-01'), endDate: null },
        { startDate: new Date('2024-10-01'), endDate: new Date('2026-05-31') },
        { startDate: new Date('2020-05-01'), endDate: new Date('2021-09-30') },
        { startDate: new Date('2019-04-01'), endDate: new Date('2019-09-30') },
      ],
      description: 'EXPERIENCE.UNICEN_TA.DESCRIPTION',
      stack: [],
    },
    {
      company: 'LIESA',
      position: 'EXPERIENCE.LIESA.POSITION',
      startDate: new Date('2024-09-01'),
      endDate: new Date('2026-05-31'),
      description: 'EXPERIENCE.LIESA.DESCRIPTION',
      stack: [
        'Angular',
        'TypeScript',
        'SCSS',
        '.NET',
        'C#',
        'Odoo',
        'Magento 2',
        'PHP',
        'JavaScript',
        'LESS',
        'Bootstrap',
      ],
    },
    {
      company: 'HMS',
      position: 'EXPERIENCE.HMS.POSITION',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-09-30'),
      description: 'EXPERIENCE.HMS.DESCRIPTION',
      stack: ['Angular', 'TypeScript', 'SCSS', 'JavaScript'],
    },
    {
      company: 'Freelance',
      position: 'EXPERIENCE.FREELANCE_FRONTEND.POSITION',
      startDate: new Date('2022-03-01'),
      endDate: new Date('2023-01-31'),
      description: 'EXPERIENCE.FREELANCE_FRONTEND.DESCRIPTION',
      stack: ['Angular', 'WordPress', 'PHP', 'JavaScript', 'SCSS', 'AWS'],
    },
    {
      company: 'EDSA',
      position: 'EXPERIENCE.EDSA.POSITION',
      startDate: new Date('2021-05-01'),
      endDate: new Date('2021-12-31'),
      description: 'EXPERIENCE.EDSA.DESCRIPTION',
      stack: ['PL/SQL', 'JavaScript', 'JSP', 'Angular', 'Azure'],
    },
    {
      company: 'Pladema',
      position: 'EXPERIENCE.PLADEMA_FRONTEND.POSITION',
      startDate: new Date('2020-08-01'),
      endDate: new Date('2021-05-31'),
      description: 'EXPERIENCE.PLADEMA_FRONTEND.DESCRIPTION',
      stack: ['Angular', 'HTML', 'SCSS', 'TypeScript'],
    },
    {
      company: 'Pladema',
      position: 'EXPERIENCE.PLADEMA_INTERN.POSITION',
      startDate: new Date('2019-08-01'),
      endDate: new Date('2020-08-31'),
      description: 'EXPERIENCE.PLADEMA_INTERN.DESCRIPTION',
      stack: ['Python', 'YOLOv3', 'TensorFlow', 'JavaScript'],
    },
  ];

  readonly professionalNetworks: ProfessionalNetwork[] = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mariacarolinadiaz/',
      icon: 'linkedin',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/mcarolinadiaz',
      icon: 'github',
    },
    {
      name: 'Email',
      url: 'mailto:diazmariacarolina6@gmail.com',
      icon: 'email',
    },
  ];

  readonly projects: Project[] = [
    {
      name: 'Multi-Company Room',
      status: PROJECT_STATUS.FINISHED,
      startDate: new Date('2026-12-01'),
      endDate: new Date('2026-12-07'),
      description: 'PROJECTS.ROOMS.DESCRIPTION',
      repositoryUrl: 'https://github.com/mcarolinadiaz/multi-company-room',
      demoUrl: 'https://multi-company-room.vercel.app',
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Tailwind CSS',
        'Zod',
        'Vitest',
      ],
      designDecisions: ['ISOLATION', 'OVERLAPS', 'CSV_IMPORT', 'REPORT'].map((decision) => ({
        title: `PROJECTS.ROOMS.DECISIONS.${decision}.TITLE`,
        text: `PROJECTS.ROOMS.DECISIONS.${decision}.TEXT`,
      })),
    },
    {
      name: 'Expense Tracker',
      status: PROJECT_STATUS.IN_DEVELOPMENT,
      startDate: new Date('2026-11-01'),
      endDate: null,
      description: 'PROJECTS.EXPENSE_TRACKER.DESCRIPTION',
      repositoryUrl: 'https://github.com/mcarolinadiaz/expense-tracker',
      demoUrl: null,
      stack: [
        'Angular',
        'TypeScript',
        'Tailwind CSS',
        'IndexedDB',
        'Laravel',
        'PHP',
        'Vitest',
        'Pest',
        'GitHub Actions',
      ],
      designDecisions: ['PRIVACY', 'MONEY', 'PROJECTIONS', 'CURRENCIES'].map((decision) => ({
        title: `PROJECTS.EXPENSE_TRACKER.DECISIONS.${decision}.TITLE`,
        text: `PROJECTS.EXPENSE_TRACKER.DECISIONS.${decision}.TEXT`,
      })),
    },
  ];

  readonly user = signal<UserInformation>({
    fullname: 'María Carolina Díaz Castro',
    name: 'Carolina',
    nickname: 'Caro',
    degree: 'ABOUT.DEGREE',
    about: 'ABOUT.BIO',
    location: 'Tandil, Buenos Aires, Argentina',
    workAuthorization: 'EU / Argentina',
    email: 'diazmariacarolina6@gmail.com',
    languages: this.languages,
    professionalExperiences: this.professionalExperiences,
    professionalNetworks: this.professionalNetworks,
  });

  readonly education = signal<ProfessionalExperience>({
    company: COMPANY.UNICEN,
    position: 'EDUCATION_DEGREE.POSITION',
    startDate: new Date('2015-03-01'),
    endDate: new Date('2026-07-01'),
    description: 'EDUCATION_DEGREE.DESCRIPTION',
    stack: ['Java', 'Maven', 'Spring Boot', 'Docker'],
  });

  readonly certifications = signal<ProfessionalExperience[]>([
    {
      company: 'Solvd',
      position: 'CERTIFICATIONS_INFO.SOLVD.POSITION',
      startDate: new Date('2022-12-01'),
      endDate: new Date('2023-02-28'),
      description: 'CERTIFICATIONS_INFO.SOLVD.DESCRIPTION',
      stack: ['Java', 'TestNG', 'MySQL'],
    },
    {
      company: 'JAIIO 49 (EST Contest)',
      position: 'CERTIFICATIONS_INFO.JAIIO.POSITION',
      startDate: new Date('2021-10-01'),
      endDate: new Date('2021-10-31'),
      description: 'CERTIFICATIONS_INFO.JAIIO.DESCRIPTION',
      stack: [],
    },
    {
      company: 'CACIC',
      position: 'CERTIFICATIONS_INFO.CACIC.POSITION',
      startDate: new Date('2018-10-01'),
      endDate: new Date('2018-10-31'),
      description: 'CERTIFICATIONS_INFO.CACIC.DESCRIPTION',
      stack: [],
    },
    {
      company: 'IBM Program',
      position: 'CERTIFICATIONS_INFO.IBM.POSITION',
      startDate: new Date('2017-10-01'),
      endDate: new Date('2017-10-31'),
      description: 'CERTIFICATIONS_INFO.IBM.DESCRIPTION',
      stack: [],
    },
  ]);

  getLanguages(): Language[] {
    return this.languages;
  }

  getProfessionalExperiences(): ProfessionalExperience[] {
    return this.professionalExperiences;
  }

  getProjects(): Project[] {
    return this.projects;
  }

  getProfessionalNetworks(): ProfessionalNetwork[] {
    return this.professionalNetworks;
  }

  getTechnicalSkills(): string[] {
    const stacks = [
      ...this.professionalExperiences,
      ...this.projects,
      this.education(),
      ...this.certifications(),
    ].map((item) => item.stack);
    return [...new Set([...stacks.flat(), ...GENERAL_SKILLS])];
  }

  getTechnicalSkillGroups(): SkillGroup[] {
    const skills = this.getTechnicalSkills();
    return SKILL_CATEGORY_ORDER.map((category) => ({
      category,
      skills: skills.filter(
        (skill) => (SKILL_CATEGORIES[skill] ?? SKILL_CATEGORY.OTHER) === category,
      ),
    })).filter((group) => group.skills.length > 0);
  }

  getEducation(): ProfessionalExperience {
    return this.education();
  }

  getCertifications(): ProfessionalExperience[] {
    return this.certifications();
  }
}
