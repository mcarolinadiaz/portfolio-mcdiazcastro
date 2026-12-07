import { ProjectStatus } from '../../core/constants/project-status';

export interface ProjectDesignDecision {
  readonly title: string;
  readonly text: string;
}

export interface Project {
  readonly name: string;
  readonly status: ProjectStatus;
  readonly startDate: Date;
  readonly endDate: Date | null;
  readonly description: string;
  readonly repositoryUrl: string;
  readonly demoUrl: string | null;
  readonly stack: readonly string[];
  readonly designDecisions: readonly ProjectDesignDecision[];
}
