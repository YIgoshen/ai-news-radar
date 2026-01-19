'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import type { ResearchResponse } from '@/types'

interface ResultDisplayProps {
  data: ResearchResponse
}

export function ResultDisplay({ data }: ResultDisplayProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(data.report)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Результаты исследования</h2>
        <p className="text-sm text-slate-500">
          Запрос: <span className="font-medium text-slate-700">{data.query}</span>
        </p>
      </div>

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors duration-200 font-medium text-sm"
      >
        {copied ? (
          <>
            <span>✓</span>
            Скопировано!
          </>
        ) : (
          <>
            <span>📋</span>
            Копировать отчёт
          </>
        )}
      </button>

      {/* Report */}
      <div className="p-6 bg-white rounded-lg border border-slate-200 shadow-md">
        <div className="prose prose-sm max-w-none prose-headings:text-slate-900 prose-headings:font-bold prose-p:text-slate-700 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-code:text-slate-700 prose-code:bg-slate-100 prose-code:px-2 prose-code:py-1 prose-code:rounded">
          <ReactMarkdown>{data.report}</ReactMarkdown>
        </div>
      </div>

      {/* Sources */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-slate-900">Источники</h3>
        <div className="grid gap-3">
          {data.sources.map((source, idx) => (
            <a
              key={idx}
              href={source.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 bg-white rounded-lg border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {source.title}
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                    {source.snippet}
                  </p>
                </div>
                <span className="text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0 mt-1 text-xl">
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Timestamp */}
      <p className="text-xs text-slate-400 text-center">
        Исследование выполнено: {new Date(data.timestamp).toLocaleString('ru-RU')}
      </p>
    </div>
  )
}
