export const PROJECT_STATUS = {
  IN_DEVELOPMENT: 'IN_DEVELOPMENT',
} as const;

export type ProjectStatus = (typeof PROJECT_STATUS)[keyof typeof PROJECT_STATUS];
