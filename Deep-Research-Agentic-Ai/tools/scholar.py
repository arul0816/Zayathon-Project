import os
from dotenv import load_dotenv
from langchain_community.tools.google_scholar import GoogleScholarQueryRun
from langchain_community.utilities.google_scholar import GoogleScholarAPIWrapper

load_dotenv()

# --- Tool Setup ---
# Initialize scholar tool only if API key is available
scholar = None
try:
    if os.getenv("SERP_API_KEY"):
        scholar = GoogleScholarQueryRun(
            api_wrapper=GoogleScholarAPIWrapper(top_k_results=3)
        )
except Exception as e:
    print(f"⚠️  Google Scholar tool not available: {e}")
    print("   Set SERP_API_KEY in .env to enable this tool")
    scholar = None