'use client'

import { FormEvent, useState } from 'react'

interface ResearchFormProps {
  onSubmit: (query: string) => Promise<void>
  isLoading: boolean
}

export function ResearchForm({ onSubmit, isLoading }: ResearchFormProps) {
  const [query, setQuery] = useState('Самые важные новости в AI за последнюю неделю')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (query.trim()) {
      await onSubmit(query)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex gap-2 p-1 bg-white rounded-lg border border-slate-200 shadow-md hover:shadow-lg transition-shadow duration-300">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isLoading}
          placeholder="Введите ваш запрос..."
          className="flex-1 px-4 py-3 bg-transparent text-slate-900 placeholder-slate-400 outline-none text-base font-medium disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
        >
          <span>🔍</span>
          <span className="hidden sm:inline">Исследовать</span>
        </button>
      </div>
    </form>
  )
}
