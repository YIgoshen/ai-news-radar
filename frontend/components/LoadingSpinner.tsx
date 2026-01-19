'use client'

export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-slate-200"></div>
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-600 border-r-blue-600 animate-spin"></div>
      </div>
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-slate-600">Исследуем новости AI...</p>
        <div className="w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 animate-pulse-soft"></div>
        </div>
      </div>
    </div>
  )
}
