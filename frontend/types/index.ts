export interface Source {
  title: string
  link: string
  snippet: string
}

export interface ResearchResponse {
  query: string
  report: string
  sources: Source[]
  timestamp: string
}

export interface ResearchError {
  detail: string
}
