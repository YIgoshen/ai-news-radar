# AI News Radar 🚀

Deep research агент для анализа самых свежих новостей и инноваций в мире искусственного интеллекта.

## Архитектура

```
Frontend (Next.js 15)
    ↓
Backend (FastAPI)
    ↓
SerpAPI (поиск новостей)
    ↓
Jina.ai Reader (парсинг контента)
    ↓
GPT-4o-mini (анализ и синтез)
```

## Требования

- Python 3.11+
- Node.js 18+
- API ключи:
  - `SERPAPI_API_KEY` — [serpapi.com](https://serpapi.com)
  - `OPENAI_API_KEY` — [openai.com](https://openai.com)

## Установка

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # или `venv\Scripts\activate` на Windows
pip install -r requirements.txt
cp .env.example .env
# Добавьте ваши API ключи в .env
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
```

## Запуск

### Backend (терминал 1)

```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
```

Backend будет доступен на `http://localhost:8000`

### Frontend (терминал 2)

```bash
cd frontend
npm run dev
```

Frontend будет доступен на `http://localhost:3000`

## Использование

1. Откройте `http://localhost:3000`
2. Введите ваш запрос (по умолчанию: "Самые важные новости в AI за последнюю неделю")
3. Нажмите "Исследовать"
4. Дождитесь анализа (обычно 30-60 секунд)
5. Получите структурированный отчёт с источниками

## Процесс Deep Research

1. **Поиск** — SerpAPI ищет 10 релевантных статей
2. **Отбор** — Выбираются топ-5 по релевантности
3. **Парсинг** — Jina.ai Reader извлекает чистый Markdown из каждой статьи
4. **Анализ** — GPT-4o-mini анализирует контент и создаёт отчёт:
   - Executive Summary
   - Ключевые события (дата, описание, компания)
   - Тренды
   - Выводы
5. **Кэш** — Результат сохраняется в `backend/data/last_research.json`

## Особенности

✨ **Современный дизайн**
- Glassmorphism эффекты
- Soft shadows и градиенты
- Отличная типографика
- Полностью responsive

⚡ **Производительность**
- Асинхронные запросы
- Параллельная загрузка источников
- Кэширование результатов

🔒**Надёжность**
- Обработка ошибок и таймаутов
- Валидация типов (TypeScript + Pydantic)
- CORS настройки

## Структура проекта

```
ai-news-radar/
├── backend/
│   ├── main.py              # FastAPI приложение
│   ├── requirements.txt      # Python зависимости
│   ├── .env.example         # Пример переменных окружения
│   └── data/
│       └── last_research.json # Кэш результатов
├── frontend/
│   ├── app/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Главная страница
│   │   └── globals.css      # Глобальные стили
│   ├── components/
│   │   ├── ResearchForm.tsx     # Форма поиска
│   │   ├── LoadingSpinner.tsx   # Анимация загрузки
│   │   └── ResultDisplay.tsx    # Отображение результатов
│   ├── types/
│   │   └── index.ts         # TypeScript типы
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── .env.example
└── README.md
```

## API Endpoints

### POST /api/research

Запрос:
```json
{
  "query": "Самые важные новости в AI за последнюю неделю"
}
```

Ответ:
```json
{
  "query": "...",
  "report": "# Executive Summary\n...",
  "sources": [
    {
      "title": "...",
      "link": "https://...",
      "snippet": "..."
    }
  ],
  "timestamp": "2025-12-23T10:30:00"
}
```

### GET /api/health

Проверка статуса backend'а.

## Технологии

**Frontend:**
- Next.js 15 (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- React Markdown
- Lucide Icons

**Backend:**
- FastAPI
- Python 3.11+
- httpx (async HTTP)
- OpenAI API (GPT-4o-mini)
- SerpAPI
- Jina.ai Reader

## Лицензия

MIT

## Автор

Senior Full-Stack Developer
