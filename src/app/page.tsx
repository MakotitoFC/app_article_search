import Image from "next/image";

import { SearchInterface } from "@/components/search-interface"
import { BookOpen, Brain, FileText, Search as SearchIcon } from "lucide-react"

export default function Home() {
  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6 text-center">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                AI-Powered Research Assistant
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Search, analyze, and understand scientific literature with the help of AI. 
                Get instant insights from millions of academic papers or analyze specific articles.
              </p>
            </div>
            
            <div className="w-full max-w-4xl px-4">
              <SearchInterface />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <SearchIcon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Smart Search</h3>
              <p className="text-gray-500 dark:text-gray-400">
                Find relevant academic papers using natural language queries or specific search terms.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Article Analysis</h3>
              <p className="text-gray-500 dark:text-gray-400">
                Upload or link to any paper and get a detailed summary, key points, and analysis.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">AI-Powered Insights</h3>
              <p className="text-gray-500 dark:text-gray-400">
                Get answers to specific questions about the paper or generate a summary in plain language.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t py-6">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {new Date().getFullYear()} ArticleSearch. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
