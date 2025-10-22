"use client"

import { useState } from "react"
import { Search, Link as LinkIcon, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Article, ArticleAnalysis } from "@/types/article"

type SearchMode = "prompt" | "url"

interface SearchResults {
  query: string
  total: number
  count: number
  offset: number
  results: Article[]
}

export function SearchInterface() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchMode, setSearchMode] = useState<SearchMode>("prompt")
  const [isLoading, setIsLoading] = useState(false)
  const [searchResults, setSearchResults] = useState<Article[] | null>(null)
  const [analysisResult, setAnalysisResult] = useState<ArticleAnalysis | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    
    setIsLoading(true)
    setError(null)
    
    try {
      if (searchMode === 'prompt') {
        const response = await fetch('/api/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query: searchQuery }),
        })
        
        if (!response.ok) {
          throw new Error('Failed to fetch search results')
        }
        
        const data: SearchResults = await response.json()
        setSearchResults(data.results)
        setAnalysisResult(null)
      } else {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ url: searchQuery }),
        })
        
        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || 'Failed to analyze the article')
        }
        
        const data: ArticleAnalysis = await response.json()
        setAnalysisResult(data)
        setSearchResults(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred')
      console.error('Search error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <Tabs 
        defaultValue="prompt" 
        className="w-full"
        onValueChange={(value: string) => setSearchMode(value as SearchMode)}
      >
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="prompt">Search by Topic</TabsTrigger>
          <TabsTrigger value="url">Analyze Article URL</TabsTrigger>
        </TabsList>
        
        <TabsContent value="prompt">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for articles (e.g., 'Impact of AI in healthcare 2020-2024')"
                className="pl-10 h-14 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 text-base"
              disabled={isLoading || !searchQuery.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : 'Search Articles'}
            </Button>
          </form>
        </TabsContent>
        
        <TabsContent value="url">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="url"
                placeholder="Paste article URL (e.g., from PubMed, Sci-Hub, Springer, etc.)"
                className="pl-10 h-14 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 text-base"
              disabled={isLoading || !searchQuery.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : 'Analyze Article'}
            </Button>
          </form>
        </TabsContent>
      </Tabs>
      
      {error && (
        <div className="mt-4 p-4 bg-destructive/10 text-destructive rounded-md">
          <p className="text-sm">{error}</p>
        </div>
      )}
      
      {/* Search Results */}
      {searchResults && (
        <div className="mt-8 space-y-4">
          <h3 className="text-lg font-semibold">Search Results ({searchResults.length})</h3>
          <div className="space-y-4">
            {searchResults.map((article) => (
              <div key={article.id} className="p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                <h4 className="font-medium text-lg">{article.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {article.authors.map(a => a.name).join(', ')} • {article.publicationYear}
                  {article.source && ` • ${article.source}`}
                </p>
                <p className="mt-2 text-sm">{article.abstract}</p>
                <div className="mt-2">
                  <a 
                    href={article.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    View Article
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Analysis Results */}
      {analysisResult && (
        <div className="mt-8 space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">{analysisResult.title}</h3>
            <a 
              href={analysisResult.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline inline-block"
            >
              View Original
            </a>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Abstract</h4>
              <p className="text-sm">{analysisResult.abstract}</p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-semibold">Key Findings</h4>
                <ul className="text-sm space-y-2 list-disc pl-5">
                  {Object.entries(analysisResult.sections).map(([section, content]) => (
                    <li key={section}>
                      <span className="capitalize font-medium">{section}:</span> {content}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold">Keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.keywords.map(keyword => (
                    <span key={keyword} className="px-2 py-1 bg-accent text-accent-foreground rounded-full text-xs">
                      {keyword}
                    </span>
                  ))}
                </div>
                
                <div className="pt-4">
                  <h4 className="font-semibold mb-2">Summary</h4>
                  <p className="text-sm">{analysisResult.summary}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {!searchResults && !analysisResult && !error && (
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Search across millions of academic papers or analyze specific articles with AI</p>
        </div>
      )}
    </div>
  )
}
