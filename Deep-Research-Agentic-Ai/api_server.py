"""
FastAPI Server for Deep Research Agentic AI
Exposes research capabilities as REST API for integration with Round3 Career Guidance Platform
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import logging
from datetime import datetime
import asyncio
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv

from main import initialize, build_graph

# Load environment variables
load_dotenv()

# Research timeout (seconds) - configurable via .env
RESEARCH_TIMEOUT = int(os.getenv("RESEARCH_TIMEOUT", "30"))

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# ============================================================================
# DATA MODELS
# ============================================================================

class UserContext(BaseModel):
    """User profile context for career-specific research"""
    userId: str
    name: str
    aptitudeScore: Optional[float] = None
    careerInterests: List[str] = []
    subjects: List[str] = []
    educationLevel: str = "12th"  # "10th", "12th", "graduation", etc.
    collegePref: Optional[str] = None
    location: Optional[str] = None
    additionalNotes: Optional[str] = None


class ResearchQuery(BaseModel):
    """Research query request"""
    query: str
    userContext: UserContext
    conversationId: Optional[str] = None  # For multi-turn conversations
    followupQuery: Optional[bool] = False


class ResearchResponse(BaseModel):
    """Structured research response"""
    conversationId: str
    query: str
    research: str
    draft: str
    enhanced: str
    sources: List[Dict[str, Any]] = []
    followupNeeded: bool = False
    followupQuestion: Optional[str] = None
    processingTimeSeconds: float
    timestamp: str
    userContext: Dict[str, Any]


class ConversationMessage(BaseModel):
    """Message in multi-turn conversation"""
    role: str  # "user", "assistant", "system"
    content: str
    timestamp: Optional[str] = None


# ============================================================================
# INITIALIZATION
# ============================================================================

# Build the graph on startup
graph = None
conversations_store = {}  # In-memory store (can be replaced with MongoDB)

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown logic"""
    global graph
    logger.info("🚀 Starting Deep Research Agentic AI API Server...")
    graph = build_graph()
    logger.info("✅ Graph initialized successfully")
    yield
    logger.info("🛑 Shutting down Deep Research Agentic AI API Server...")


app = FastAPI(
    title="Deep Research Agentic AI API",
    description="Research engine for Career Guidance Platform",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for Round3 integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:5000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================================
# HEALTH CHECK
# ============================================================================

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Deep Research Agentic AI",
        "timestamp": datetime.now().isoformat()
    }


# ============================================================================
# MAIN RESEARCH ENDPOINT
# ============================================================================

@app.post("/api/research", response_model=ResearchResponse)
async def research(request: ResearchQuery) -> ResearchResponse:
    """
    Main research endpoint
    
    Args:
        request: ResearchQuery with query, userContext, and optional conversationId
        
    Returns:
        ResearchResponse with comprehensive research results
        
    Raises:
        HTTPException: If query processing fails or times out
    """
    try:
        logger.info(f"📥 Research request received - Query: {request.query[:50]}...")
        start_time = datetime.now()
        
        # Generate or retrieve conversation ID
        conv_id = request.conversationId or f"conv_{datetime.now().timestamp()}"
        
        # Build context-aware query with user information
        context_info = f"[User Context]\nEducation Level: {request.userContext.educationLevel}"
        if request.userContext.careerInterests:
            context_info += f"\nCareer Interests: {', '.join(request.userContext.careerInterests)}"
        if request.userContext.subjects:
            context_info += f"\nStrong Subjects: {', '.join(request.userContext.subjects)}"
        if request.userContext.aptitudeScore:
            context_info += f"\nAptitude Score: {request.userContext.aptitudeScore}/100"
            
        enhanced_query = f"{context_info}\n\n[Query]\n{request.query}"
        
        # Initialize state with user context
        state = initialize(enhanced_query)
        
        # Add user context to state for agent reference
        state["user_context"] = request.userContext.dict()
        state["conversation_id"] = conv_id
        
        # Execute graph with timeout (configured via RESEARCH_TIMEOUT)
        try:
            result = await asyncio.wait_for(
                asyncio.to_thread(graph.invoke, state),
                timeout=float(RESEARCH_TIMEOUT)
            )
        except asyncio.TimeoutError:
            logger.error(f"⏱️ Research processing timeout ({RESEARCH_TIMEOUT}s)")
            raise HTTPException(
                status_code=408,
                detail=f"Research processing timeout after {RESEARCH_TIMEOUT} seconds. Please try a simpler or more focused query."
            )
        
        # Calculate processing time
        processing_time = (datetime.now() - start_time).total_seconds()
        
        # Extract sources from research context (placeholder - enhance based on actual implementation)
        sources = []
        if result.get("research_context"):
            for idx, context in enumerate(result["research_context"]):
                sources.append({
                    "source": f"Research Source {idx + 1}",
                    "relevance": 0.85,
                    "snippet": str(context)[:200]
                })
        
        # Store conversation for multi-turn support
        if conv_id not in conversations_store:
            conversations_store[conv_id] = []
        
        conversations_store[conv_id].append({
            "role": "user",
            "content": request.query,
            "timestamp": datetime.now().isoformat()
        })
        
        conversations_store[conv_id].append({
            "role": "assistant",
            "content": result.get("enhanced", ""),
            "timestamp": datetime.now().isoformat()
        })
        
        # Build response
        response = ResearchResponse(
            conversationId=conv_id,
            query=request.query,
            research=result.get("research_context", [""])[0] if result.get("research_context") else "",
            draft=result.get("draft", "Research compiled..."),
            enhanced=result.get("enhanced", "Processing research..."),
            sources=sources,
            followupNeeded=result.get("followup_needed", False),
            followupQuestion=result.get("followup_query"),
            processingTimeSeconds=processing_time,
            timestamp=datetime.now().isoformat(),
            userContext=request.userContext.dict()
        )
        
        logger.info(f"✅ Research completed in {processing_time:.2f}s - Conversation: {conv_id}")
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Research failed: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=500,
            detail=f"Research processing failed: {str(e)}"
        )


# ============================================================================
# MULTI-TURN CONVERSATION SUPPORT
# ============================================================================

@app.post("/api/research/followup")
async def followup_research(request: ResearchQuery) -> ResearchResponse:
    """
    Followup research query in existing conversation
    
    Args:
        request: ResearchQuery with followupQuery flag and conversationId
        
    Returns:
        ResearchResponse with followup research results
    """
    if not request.conversationId:
        raise HTTPException(
            status_code=400,
            detail="conversationId required for followup queries"
        )
    
    # Process as continuation of conversation
    return await research(request)


@app.get("/api/research/conversation/{conversation_id}")
async def get_conversation(conversation_id: str):
    """
    Retrieve conversation history
    
    Args:
        conversation_id: ID of conversation to retrieve
        
    Returns:
        List of messages in conversation
    """
    if conversation_id not in conversations_store:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )
    
    return {
        "conversationId": conversation_id,
        "messages": conversations_store[conversation_id]
    }


# ============================================================================
# BATCH RESEARCH - FOR MULTIPLE CAREER PATHS
# ============================================================================

@app.post("/api/research/batch")
async def batch_research(queries: List[ResearchQuery]):
    """
    Process multiple research queries in batch
    Useful for exploring multiple career paths simultaneously
    
    Args:
        queries: List of research queries
        
    Returns:
        List of research responses
    """
    results = []
    for query in queries:
        try:
            result = await research(query)
            results.append(result)
        except HTTPException as e:
            results.append({"error": e.detail, "query": query.query})
    
    return results


# ============================================================================
# SYSTEM INFO
# ============================================================================

@app.get("/api/system-info")
async def system_info():
    """Get system information and capabilities"""
    return {
        "service": "Deep Research Agentic AI",
        "version": "1.0.0",
        "status": "operational",
        "capabilities": [
            "Multi-agent research (Researcher → Drafter → Enhancer)",
            "Career-specific guidance",
            "Multi-turn conversations",
            "Batch processing",
            "Source attribution",
            "Timeout protection (30s max)"
        ],
        "researchSources": [
            "Wikipedia",
            "arXiv",
            "Google Scholar",
            "Tavily Web Search"
        ],
        "maxTimeout": f"{RESEARCH_TIMEOUT} seconds",
        "timestamp": datetime.now().isoformat()
    }


# ============================================================================
# STARTUP INFO
# ============================================================================

@app.on_event("startup")
async def startup_event():
    """Log startup information"""
    logger.info("=" * 60)
    logger.info("🧠 Deep Research Agentic AI - FastAPI Server")
    logger.info("=" * 60)
    logger.info(f"📍 Server starting at http://localhost:{os.getenv('DEEP_AI_PORT', 8000)}")
    logger.info("🔗 Endpoints:")
    logger.info("   POST   /api/research           - Main research")
    logger.info("   POST   /api/research/followup  - Followup query")
    logger.info("   GET    /api/research/conversation/{id} - Get history")
    logger.info("   POST   /api/research/batch     - Batch queries")
    logger.info("   GET    /health                 - Health check")
    logger.info("   GET    /api/system-info        - System info")
    logger.info("=" * 60)


if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("DEEP_AI_PORT", 8000))
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=port,
        log_level="info"
    )
