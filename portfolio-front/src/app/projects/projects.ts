import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { APP_PAGE_PATHS } from '../core/constants/app-page-routes';
import { PROJECT_STATUS, ProjectStatus } from '../core/constants/project-status';
import { Project } from '../shared/models/project';
import { Icon } from '../shared/icon/icon';
import { DateRangeFormatter } from '../shared/services/date-range-formatter';
import { UserInformationService } from '../shared/services/user-information-service';
import { getNavTranslationKey } from '../shared/utils/nav-translation-key';

const PROJECT_HEADING_ID_PREFIX = 'project-';
const DECISIONS_HEADING_ID_PREFIX = 'project-decisions-';

const STATUS_BADGE_CLASS: Readonly<Record<ProjectStatus, string>> = {
  [PROJECT_STATUS.IN_DEVELOPMENT]: 'status-in-development',
  [PROJECT_STATUS.FINISHED]: 'status-finished',
};

export interface ProjectEntry {
  readonly project: Project;
  readonly period: string;
  readonly statusClass: string;
  readonly headingId: string;
  readonly decisionsHeadingId: string;
}

@Component({
  selector: 'app-projects',
  imports: [Icon, TranslatePipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly dateRangeFormatter = inject(DateRangeFormatter);
  private readonly projects = inject(UserInformationService).getProjects();

  protected readonly titleKey = getNavTranslationKey(APP_PAGE_PATHS.PROJECTS);

  readonly entries = computed<ProjectEntry[]>(() => {
    const format = this.dateRangeFormatter.format();
    return this.projects.map((project, index) => ({
      project,
      period: format({ startDate: project.startDate, endDate: project.endDate }),
      statusClass: STATUS_BADGE_CLASS[project.status],
      headingId: `${PROJECT_HEADING_ID_PREFIX}${index}`,
      decisionsHeadingId: `${DECISIONS_HEADING_ID_PREFIX}${index}`,
    }));
  });
}
