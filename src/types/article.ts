export interface Author {
  name: string;
  affiliation?: string;
}

export interface Article {
  id: string;
  title: string;
  authors: Author[];
  abstract: string;
  publicationYear: number;
  url: string;
  source?: string;
  doi?: string;
}

export interface ArticleAnalysis {
  id: string;
  title: string;
  abstract: string;
  sections: {
    introduction: string;
    methodology: string;
    results: string;
    conclusions: string;
  };
  keywords: string[];
  summary: string;
  url: string;
}

export interface SearchQuery {
  query: string;
  limit?: number;
  offset?: number;
}

export interface AnalyzeRequest {
  url: string;
}
