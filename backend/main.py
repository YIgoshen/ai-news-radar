import os
import json
import asyncio
from datetime import datetime
from typing import Optional
from pathlib import Path

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

app = FastAPI(title="AI News Radar")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize clients
serpapi_key = os.getenv("SERPAPI_API_KEY")
openai_api_key = os.getenv("OPENAI_API_KEY")
openai_base_uri = os.getenv("OPENAI_BASE_URI", "https://api.openai.com/v1")

# Initialize OpenAI client with custom base_url
openai_client = OpenAI(
    api_key=openai_api_key,
    base_url=openai_base_uri,
)

# Data directory
DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)
CACHE_FILE = DATA_DIR / "last_research.json"


class ResearchRequest(BaseModel):
    query: str


class ResearchResponse(BaseModel):
    query: str
    report: str
    sources: list[dict]
    timestamp: str


async def search_news(query: str, num_results: int = 10) -> list[dict]:
    """Search for news using SerpAPI"""
    async with httpx.AsyncClient(timeout=30.0) as client:
        params = {
            "q": query,
            "api_key": serpapi_key,
            "num": num_results,
            "engine": "google",
        }
        response = await client.get("https://serpapi.com/search", params=params)
        response.raise_for_status()
        data = response.json()

        results = []
        if "organic_results" in data:
            for result in data["organic_results"][:num_results]:
                results.append(
                    {
                        "title": result.get("title", ""),
                        "link": result.get("link", ""),
                        "snippet": result.get("snippet", ""),
                    }
                )
        return results


async def fetch_content_from_jina(url: str) -> Optional[str]:
    """Fetch and parse content using Jina.ai Reader"""
    try:
        jina_url = f"https://r.jina.ai/{url}"
        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.get(jina_url)
            response.raise_for_status()
            return response.text
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return None


async def fetch_top_sources(results: list[dict], top_n: int = 5) -> list[dict]:
    """Fetch content from top N sources"""
    top_results = results[:top_n]
    sources_with_content = []

    tasks = [fetch_content_from_jina(result["link"]) for result in top_results]
    contents = await asyncio.gather(*tasks)

    for result, content in zip(top_results, contents):
        if content:
            sources_with_content.append(
                {
                    "title": result["title"],
                    "link": result["link"],
                    "snippet": result["snippet"],
                    "content": content[:3000],  # Limit content size
                }
            )

    return sources_with_content


async def analyze_with_gpt(sources: list[dict], query: str) -> str:
    """Analyze sources using GPT-4o-mini with custom base_url"""
    combined_text = "\n\n".join(
        [
            f"Source: {s['title']}\nURL: {s['link']}\n\n{s['content']}"
            for s in sources
        ]
    )

    prompt = f"""You are an AI expert. Analyze these articles about: "{query}"

Provide a structured report in Markdown with:
1. **Executive Summary** - 2-3 sentences overview
2. **Key Events** - List with date, description, and company (if mentioned)
3. **Trends** - Main patterns and directions in AI
4. **Conclusions** - Key takeaways and implications

Always cite sources with links.

Articles:
{combined_text}"""

    try:
        response = await asyncio.to_thread(
            lambda: openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3,
                max_tokens=2000,
            )
        )
        return response.choices[0].message.content
    except Exception as e:
        print(f"Error calling OpenAI API: {e}")
        raise


def save_research(data: dict) -> None:
    """Save research to cache file"""
    with open(CACHE_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


@app.post("/api/research", response_model=ResearchResponse)
async def research(request: ResearchRequest) -> ResearchResponse:
    """Deep research endpoint"""
    try:
        # Step 1: Search for news
        search_results = await search_news(request.query)
        if not search_results:
            raise HTTPException(status_code=404, detail="No results found")

        # Step 2: Fetch top sources
        sources = await fetch_top_sources(search_results, top_n=5)
        if not sources:
            raise HTTPException(
                status_code=500, detail="Could not fetch source content"
            )

        # Step 3: Analyze with GPT-4o-mini
        report = await analyze_with_gpt(sources, request.query)

        # Step 4: Prepare response
        response_data = {
            "query": request.query,
            "report": report,
            "sources": [
                {"title": s["title"], "link": s["link"], "snippet": s["snippet"]}
                for s in sources
            ],
            "timestamp": datetime.now().isoformat(),
        }

        # Step 5: Save to cache
        save_research(response_data)

        return ResearchResponse(**response_data)

    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="Request timeout")
    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/health")
async def health():
    """Health check endpoint"""
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
