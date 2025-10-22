import { NextResponse } from 'next/server';
import { SearchQuery, Article } from '@/types/article';

// Mock data for demonstration
const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Recent Advances in Artificial Intelligence for Healthcare',
    authors: [
      { name: 'John Smith', affiliation: 'Stanford University' },
      { name: 'Jane Doe', affiliation: 'MIT' },
    ],
    abstract: 'This paper explores the latest developments in AI applications for healthcare, focusing on deep learning approaches for medical imaging and diagnosis.',
    publicationYear: 2023,
    url: 'https://example.com/paper1',
    source: 'Nature Medicine',
    doi: '10.1038/s41591-023-02345-1',
  },
  {
    id: '2',
    title: 'Transformers in Natural Language Processing: A Survey',
    authors: [
      { name: 'Alex Johnson', affiliation: 'Google Research' },
      { name: 'Sarah Williams', affiliation: 'OpenAI' },
    ],
    abstract: 'A comprehensive survey of transformer models in NLP, covering architectures, training techniques, and applications across various domains.',
    publicationYear: 2024,
    url: 'https://example.com/paper2',
    source: 'Journal of Machine Learning Research',
    doi: '10.5555/12345678',
  },
];

/**
 * Simulates fetching articles from academic databases
 */
async function fetchAcademicArticles(query: string): Promise<Article[]> {
  // In a real implementation, this would call external APIs like:
  // - Semantic Scholar API
  // - CrossRef API
  // - PubMed API
  // - Google Scholar (via SerpAPI or similar)
  
  // For now, return filtered mock data based on the query
  const searchTerm = query.toLowerCase();
  return MOCK_ARTICLES.filter(article => 
    article.title.toLowerCase().includes(searchTerm) ||
    article.abstract.toLowerCase().includes(searchTerm)
  );
}

export async function POST(request: Request) {
  try {
    const { query, limit = 10, offset = 0 }: Partial<SearchQuery> = await request.json();
    
    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      );
    }

    // Simulate API call with a small delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const results = await fetchAcademicArticles(query);
    const paginatedResults = results.slice(offset, offset + limit);
    
    return NextResponse.json({
      query,
      total: results.length,
      count: paginatedResults.length,
      offset,
      results: paginatedResults,
    });
    
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
