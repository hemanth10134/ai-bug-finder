
export enum Severity {
  Critical = 'Critical',
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
  Informational = 'Informational'
}

export interface Bug {
  title: string;
  description: string;
  severity: Severity;
  recommendation: string;
}

export interface BugReportData {
  ui_ux_bugs: Bug[];
  functional_bugs: Bug[];
  performance_issues: Bug[];
  security_vulnerabilities: Bug[];
  usability_bugs: Bug[];
  compatibility_bugs: Bug[];
  content_bugs: Bug[];
}
