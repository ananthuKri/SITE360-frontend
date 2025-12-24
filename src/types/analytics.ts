export interface MetricData {
  title: string;
  score: number | null;
  displayValue: string | null;
  numericValue: number | null;
}

export interface PageAnalytics {
  page_id: string;
  page_name: string;
  url: string;
  timestamp: string;
  performance_score: number;
  metrics: {
    [key: string]: MetricData;
  };
  screenshots: {
    screenshot: string;
    full_screenshot: string;
    thumbnails: string[];
  };
}

export interface AnalyticsData {
  domain: string;
  total_pages: number;
  pages: PageAnalytics[];
}
