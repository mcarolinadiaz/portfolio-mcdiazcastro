import { ProjectStatus } from '../../core/constants/project-status';

export interface ProjectDesignDecision {
  readonly title: string;
  readonly text: string;
}

export interface Project {
  readonly name: string;
  readonly status: ProjectStatus;
  readonly startDate: Date;
  readonly description: string;
  readonly repositoryUrl: string;
  readonly license: string;
  readonly stack: readonly string[];
  readonly designDecisions: readonly ProjectDesignDecision[];
}
