import os
from dotenv import load_dotenv
from langchain_tavily import TavilySearch

load_dotenv()

# --- Tool Setup ---
# Initialize Tavily search tool only if API key is available
tavily = None
try:
    if os.getenv("TAVILY_API_KEY"):
        tavily = TavilySearch(
            max_results=2,
            topic="general",
            include_answer=True,
            include_raw_content=True
        )
except Exception as e:
    print(f"⚠️  Tavily search tool not available: {e}")
    print("   Set TAVILY_API_KEY in .env to enable this tool")
    tavily = None