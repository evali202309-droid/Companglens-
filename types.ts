
export interface CompanyAnalysis {
  company: string;
  thesis: string;
  revenue: string;
  growth: string;
  profit: string;
  cost: string;
  industry: string;
  risk: string;
  gap_report: string[];
}

export interface RecentReport {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: string;
}
