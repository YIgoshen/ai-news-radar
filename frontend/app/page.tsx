'use client'

import { useState, useEffect } from 'react'
import { ResearchForm } from '@/components/ResearchForm'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ResultDisplay } from '@/components/ResultDisplay'
import type { ResearchResponse, ResearchError } from '@/types'

export default function Home() {
  const [result, setResult] = useState<ResearchResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load cached result on mount
  useEffect(() => {
    const loadCachedResult = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/health')
        if (!response.ok) {
          setError('Backend недоступен. Убедитесь, что сервер запущен на http://localhost:8000')
        }
      } catch {
        setError('Не удалось подключиться к backend. Запустите: uvicorn main:app --reload')
      }
    }
    loadCachedResult()
  }, [])

  const handleResearch = async (query: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('http://localhost:8000/api/research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      })

      if (!response.ok) {
        const errorData: ResearchError = await response.json()
        throw new Error(errorData.detail || 'Ошибка при исследовании')
      }

      const data: ResearchResponse = await response.json()
      setResult(data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Неизвестная ошибка'
      setError(message)
      console.error('Research error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="pt-12 pb-8 px-4 border-b border-slate-200">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-4xl">⚡</span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
              AI News Radar
            </h1>
          </div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Deep research агент для анализа самых свежих новостей и инноваций в мире искусственного интеллекта
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Search Form */}
          <ResearchForm onSubmit={handleResearch} isLoading={isLoading} />

          {/* Error Message */}
          {error && (
            <div className="animate-fade-in p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              <p className="font-medium">Ошибка:</p>
              <p>{error}</p>
            </div>
          )}

          {/* Loading State */}
          {isLoading && <LoadingSpinner />}

          {/* Results */}
          {result && !isLoading && <ResultDisplay data={result} />}

          {/* Empty State */}
          {!result && !isLoading && !error && (
            <div className="text-center py-12 text-slate-500">
              <p className="text-lg">Введите запрос и нажмите "Исследовать"</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="py-6 px-4 text-center text-sm text-slate-500 border-t border-slate-200">
        <p>AI News Radar © 2025 • Powered by GPT-4o-mini, SerpAPI & Jina.ai</p>
      </footer>
    </main>
  )
}
