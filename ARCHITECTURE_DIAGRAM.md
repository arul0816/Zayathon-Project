# 🏗️ System Architecture & Data Flow

## Complete Integration Architecture

```
╔════════════════════════════════════════════════════════════════════════════════╗
║                     CAREER GUIDANCE PLATFORM - ARCHITECTURE                    ║
╚════════════════════════════════════════════════════════════════════════════════╝

┌──────────────────────────────────────────────────────────────────────────────┐
│                          🌐 FRONTEND LAYER (React)                            │
│                         http://localhost:5173                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  DeepResearchChat Component (New)                                   │   │
│  │  - Interactive chat interface                                       │   │
│  │  - Query input & response display                                   │   │
│  │  - Multi-path exploration                                           │   │
│  │  - Research history                                                 │   │
│  │  - Service health monitoring                                        │   │
│  └────────────────────────┬────────────────────────────────────────────┘   │
│                           │                                                 │
│  ┌─────────────────────────▼────────────────────────────────────────────┐   │
│  │  useDeepResearch Hook                                                │   │
│  │  - State management (messages, conversationId, etc)                  │   │
│  │  - API call orchestration                                            │   │
│  │  - Error handling                                                    │   │
│  │  - Request cancellation                                              │   │
│  └────────────────────────┬────────────────────────────────────────────┘   │
│                           │                                                 │
│  ┌─────────────────────────▼────────────────────────────────────────────┐   │
│  │  Axios HTTP Client                                                   │   │
│  │  - Content-Type: application/json                                    │   │
│  │  - Timeout: 30 seconds                                               │   │
│  │  - Error handling                                                    │   │
│  └────────────────────────┬────────────────────────────────────────────┘   │
│                           │                                                 │
└───────────────────────────┼──────────────────────────────────────────────────┘
                            │ HTTP POST
                            ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                        💻 BACKEND LAYER (Node.js)                             │
│                         http://localhost:5000                                │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  Express Routes                                                      │   │
│  │  POST   /api/research/guidance      ────────>  Main career guidance │   │
│  │  POST   /api/research/explore                  Multi-path analysis  │   │
│  │  POST   /api/research/followup                 Continue conversation│   │
│  │  GET    /api/research/conversation/:id         Chat history        │   │
│  │  GET    /api/research/history                  User sessions       │   │
│  │  GET    /api/research/health                   Service status      │   │
│  └────────────────────────┬────────────────────────────────────────────┘   │
│                           │                                                 │
│  ┌─────────────────────────▼────────────────────────────────────────────┐   │
│  │  deepResearchService.js                                              │   │
│  │  - callDeepResearch()        → Calls Deep-AI API                    │   │
│  │  - getConversationHistory()  → Retrieves chats                      │   │
│  │  - checkDeepAIHealth()       → Monitors service                     │   │
│  │  - getDeepAISystemInfo()     → Gets capabilities                    │   │
│  │  - batchResearch()           → Process multiple queries             │   │
│  │  - Error handling & retries  → Graceful degradation                 │   │
│  └────────────────────────┬────────────────────────────────────────────┘   │
│                           │                                                 │
│  ┌─────────────────────────▼────────────────────────────────────────────┐   │
│  │  Axios HTTP Client                                                   │   │
│  │  - Content-Type: application/json                                    │   │
│  │  - Timeout: 30 seconds                                               │   │
│  │  - Error handling                                                    │   │
│  └────────────────────────┬────────────────────────────────────────────┘   │
│                           │                                                 │
│  ┌─────────────────────────▼────────────────────────────────────────────┐   │
│  │  MongoDB Integration                                                 │   │
│  │  - ResearchSession Model                                             │   │
│  │ ├─ Stores user queries                                              │   │
│  │ ├─ Stores AI responses                                              │   │
│  │ ├─ Maintains conversation history                                   │   │
│  │ └─ Tracks user research patterns                                    │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                           │                                                 │
└───────────────────────────┼──────────────────────────────────────────────────┘
                            │ HTTP POST
                            ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                      🧠 AI ENGINE LAYER (Python FastAPI)                      │
│                         http://localhost:8000                                │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  FastAPI Server (api_server.py)                                      │   │
│  │  POST   /api/research          ──>  Main research endpoint           │   │
│  │  POST   /api/research/followup ──>  Continuation                     │   │
│  │  POST   /api/research/batch    ──>  Multiple queries                 │   │
│  │  GET    /health                ──>  Health check                     │   │
│  │  GET    /api/system-info       ──>  Capabilities                     │   │
│  └────────────────────────┬────────────────────────────────────────────┘   │
│                           │                                                 │
│  ┌─────────────────────────▼────────────────────────────────────────────┐   │
│  │  State Initialization & Management                                   │   │
│  │  ├─ Query enhancement with user context                             │   │
│  │  ├─ Conversation ID generation                                      │   │
│  │  ├─ User context injection                                          │   │
│  │  └─ State persistence                                               │   │
│  └────────────────────────┬────────────────────────────────────────────┘   │
│                           │                                                 │
│  ┌─────────────────────────▼────────────────────────────────────────────┐   │
│  │  Multi-Agent Research Pipeline                                       │   │
│  │                                                                       │   │
│  │  ┌──────────────────────────────────────────────────────────────┐   │   │
│  │  │ 🔍 RESEARCHER AGENT                                          │   │   │
│  │  │ ├─ Searches Wikipedia API                                   │   │   │
│  │  │ ├─ Queries arXiv (academic papers)                          │   │   │
│  │  │ ├─ Searches Google Scholar                                  │   │   │
│  │  │ ├─ Uses Tavily web search                                   │   │   │
│  │  │ └─ Compiles comprehensive context                           │   │   │
│  │  └────────────────────┬─────────────────────────────────────────┘   │   │
│  │                       │ Research Context                            │   │
│  │                       ▼                                              │   │
│  │  ┌──────────────────────────────────────────────────────────────┐   │   │
│  │  │ ✍️ DRAFTER AGENT                                             │   │   │
│  │  │ ├─ Synthesizes research into coherent content                │   │   │
│  │  │ ├─ Identifies gaps in knowledge                              │   │   │
│  │  │ ├─ Generates follow-up questions if needed                  │   │   │
│  │  │ ├─ Creates structured draft responses                       │   │   │
│  │  │ └─ Validates information completeness                       │   │   │
│  │  └────────────────────┬─────────────────────────────────────────┘   │   │
│  │                       │ Draft Content                               │   │
│  │                       ▼                                              │   │
│  │  ┌──────────────────────────────────────────────────────────────┐   │   │
│  │  │ ✨ ENHANCER AGENT                                            │   │   │
│  │  │ ├─ Polishes language and clarity                             │   │   │
│  │  │ ├─ Validates factual accuracy                                │   │   │
│  │  │ ├─ Optimizes for readability                                 │   │   │
│  │  │ ├─ Adds context-aware recommendations                        │   │   │
│  │  │ └─ Generates career-specific actionable items               │   │   │
│  │  └────────────────────┬─────────────────────────────────────────┘   │   │
│  │                       │ Enhanced Response                           │   │
│  │                       ▼                                              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                           │                                                 │
│  ┌─────────────────────────▼────────────────────────────────────────────┐   │
│  │  Response Formatting                                                 │   │
│  │  - Structured JSON response                                          │   │
│  │  - Source attribution                                                │   │
│  │  - Processing metrics                                                │   │
│  │  - Conversation tracking                                             │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                           │                                                 │
└───────────────────────────┼──────────────────────────────────────────────────┘
                            │ JSON Response
                            ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                        💾 DATABASE LAYER (MongoDB)                            │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ResearchSession Collection                                                 │
│  ├─ userId          : String (User ID)                                      │
│  ├─ conversationId   : String (Unique conversation identifier)              │
│  ├─ query            : String (Original user query)                         │
│  ├─ userContext      : Object (Career interests, education level, etc)      │
│  ├─ researchResult   : Object (Deep-AI response)                            │
│  ├─ researchHistory  : Array (Multi-turn conversation history)              │
│  └─ timestamp        : Date (Session creation time)                         │
│                                                                               │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Request-Response Flow

### Example: User Research Query

```
┌─────────────────────────────────────────────────────────────────────┐
│ USER ASKS IN FRONTEND                                               │
│ "What are the best careers for someone good at math?"              │
└──────────────────┬──────────────────────────────────────────────────┘
                   │
                   │ useDeepResearch.getGuidance()
                   │
┌──────────────────▼──────────────────────────────────────────────────┐
│ REQUEST TO BACKEND                                                   │
│ POST /api/research/guidance                                         │
│ {                                                                   │
│   "query": "What are the best careers for...",                     │
│   "careerInterests": ["engineering", "data science"],              │
│   "conversationId": null                                            │
│ }                                                                   │
└──────────────────┬──────────────────────────────────────────────────┘
                   │
                   │ deepResearchService.callDeepResearch()
                   │
┌──────────────────▼──────────────────────────────────────────────────┐
│ REQUEST TO DEEP-AI                                                   │
│ POST http://localhost:8000/api/research                            │
│ {                                                                   │
│   "query": "[User Context]\n[Query]",                              │
│   "userContext": {                                                  │
│     "userId": "user123",                                            │
│     "careerInterests": ["engineering", "data science"]             │
│   },                                                                │
│   "conversationId": null                                            │
│ }                                                                   │
└──────────────────┬──────────────────────────────────────────────────┘
                   │
        ┌──────────┴──────────┬──────────────┬──────────────┐
        │                     │              │              │
        ▼                     ▼              ▼              ▼
┌──────────────┐       ┌────────────┐ ┌────────────┐ ┌──────────────┐
│ Researcher   │──────▶│  Drafter   │─▶│ Enhancer   │─▶│ Format JSON  │
│ Agent        │       │ Agent      │   │ Agent      │   │ Response     │
│              │       │            │   │            │   │              │
│ Searches:    │       │ Synthesize │   │ Polish &   │   │ Return:      │
│ - Wikipedia  │       │ content    │   │ validate   │   │ - research   │
│ - arXiv      │       │ Identify   │   │ Add        │   │ - guidance   │
│ - Scholar    │       │ gaps       │   │ context    │   │ - sources    │
│ - Tavily     │       │            │   │ awareness  │   │ - time       │
└──────────────┘       └────────────┘   └────────────┘   └──────────────┘
                                                                │
                                                                ▼
┌───────────────────────────────────────────────────────────────────────┐
│ RESPONSE FROM DEEP-AI                                                  │
│ {                                                                      │
│   "conversationId": "conv_1707...",                                   │
│   "query": "What are the best careers for...",                       │
│   "research": "Detailed research from sources...",                    │
│   "draft": "Synthesized content...",                                  │
│   "enhanced": "Final polished guidance...",                           │
│   "sources": [                                                        │
│     {"source": "Wikipedia", "relevance": 0.95},                       │
│     {"source": "arXiv", "relevance": 0.87}                            │
│   ],                                                                  │
│   "followupNeeded": false,                                            │
│   "processingTimeSeconds": 4.23,                                      │
│   "timestamp": "2026-02-10T..."                                       │
│ }                                                                      │
└───────────────────────────────────────┬───────────────────────────────┘
                                        │
                    ┌───────────────────┴────────────────┐
                    │                                    │
                    ▼                                    ▼
        ┌──────────────────────┐          ┌──────────────────────────┐
        │ STORE IN MONGODB     │          │ RETURN TO FRONTEND       │
        │                      │          │                          │
        │ ResearchSession:     │          │ JSON Response with:      │
        │ - conversationId     │          │ - guidance               │
        │ - userId             │          │ - sources                │
        │ - query              │          │ - followup questions     │
        │ - researchResult     │          │ - processing time        │
        │ - timestamp          │          │ - conversation ID        │
        └──────────────────────┘          └──────────────────────────┘
                    │                                    │
                    └────────────────────┬───────────────┘
                                         │
                                         ▼
                    ┌────────────────────────────────────┐
                    │ DISPLAY IN DeepResearchChat        │
                    │                                    │
                    │ - Show guidance response           │
                    │ - Display sources                  │
                    │ - Enable followup questions        │
                    │ - Store in conversation history    │
                    │ - Show processing time             │
                    └────────────────────────────────────┘
```

---

## 🔄 Multi-Turn Conversation Flow

```
┌─ First Turn ─────────────────────────────────────┐
│ Query: "What careers match math skills?"         │
│ → conversationId generated (e.g., "conv_xxx")    │
│ → Response: Career recommendations                │
│ → Stored in MongoDB                               │
└─────────────────────────────────────────────────┘
                    │
                    ▼
┌─ Second Turn ────────────────────────────────────┐
│ Query: "What about AI-focused careers?"          │
│ → Use same conversationId                        │
│ → Context from first turn maintained             │
│ → Response: AI-specific guidance                  │
│ → Added to research history                       │
└─────────────────────────────────────────────────┘
                    │
                    ▼
┌─ Third Turn ─────────────────────────────────────┐
│ Query: "Which colleges offer these programs?"    │
│ → Use same conversationId                        │
│ → Full context available                         │
│ → Response: College recommendations               │
│ → Complete conversation stored                    │
└─────────────────────────────────────────────────┘
```

---

## 🎯 Data Model

### ResearchSession (MongoDB)
```javascript
{
  _id: ObjectId,
  userId: "user123",
  conversationId: "conv_1707123456789",
  query: "Initial research query",
  
  userContext: {
    userId: "user123",
    name: "Student Name",
    careerInterests: ["AI", "Web Development"],
    educationLevel: "12th",
    aptitudeScore: 85,
    subjects: ["Math", "Physics"],
    collegePref: "tier1"
  },
  
  researchResult: {
    conversationId: "conv_...",
    query: "...",
    research: "...",
    draft: "...",
    enhanced: "...",
    sources: [...],
    followupNeeded: false,
    timestamp: "2026-02-10T..."
  },
  
  researchHistory: [
    {
      query: "Followup 1",
      result: {...},
      timestamp: Date
    },
    // ... more followups
  ],
  
  feedback: {
    rating: 5,
    comment: "Very helpful!"
  },
  
  timestamp: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔐 Security & Authentication

```
│ React Client
│ ├─ User logs in
│ └─ Gets JWT token
│    │
│    ▼
│ API Request
│ ├─ Authorization: Bearer <token>
│ └─ Verified by userAuth middleware
│    │
│    ▼
│ Protected Routes
│ ├─ POST /api/research/guidance ✅
│ ├─ POST /api/research/explore ✅
│ ├─ GET /api/research/history ✅
│ └─ GET /api/research/conversation/:id ✅
│    │
│    ▼
│ Database Access
│ └─ Filtered by userId
```

---

## ✅ System Health Checks

```
Frontend Health Check:
├─ Can reach http://localhost:5000
├─ Can reach http://localhost:8000
└─ Services are responsive

Backend Health Check:
├─ MongoDB connected
├─ Deep-AI API reachable
└─ All routes registered

Deep-AI Health Check:
├─ FastAPI running
├─ LLM model loaded
├─ Research tools available
└─ Proper timeout configured
```

---

## 📈 Performance Metrics

| Operation | Time | Notes |
|-----------|------|-------|
| Research Query | 3-8 seconds | Depends on query complexity |
| Database Write | <100ms | MongoDB insert |
| API Response | <100ms | FastAPI JSON serialization |
| Frontend Render | <500ms | React component update |
| **Total E2E** | **4-9 seconds** | Full query to display |

---

## 🔧 Technology Integration Summary

```
┌──────────────────┐
│  React 18        │──────┐
│  Hooks, Axios    │      │
└──────────────────┘      │
                          │
                    ┌─────▼──────┐
                    │  HTTP REST  │
                    │  JSON Port  │
                    └─────┬───────┘
                          │
┌──────────────────┐      │
│  Express.js      │──────┘
│  Middleware      │
│  MongoDB ODM     │
└──────────────────┘
         │
    ┌────┴─────┐
    │           │
    ▼           ▼
MongoDB    FastAPI
(Sessions)  (Python)
         │
    ┌────┴─────┬────────┬──────────┐
    │           │        │          │
    ▼           ▼        ▼          ▼
LangGraph  LangChain Groq LLM  Tools
(Agents)   (Framework) (Model) (Search)
```

---

**This architecture ensures:**
✅ Scalability - Stateless services
✅ Reliability - Error handling & timeouts
✅ Security - JWT on all protected routes
✅ Performance - Efficient database queries
✅ Maintainability - Modular code structure
✅ Monitoring - Health checks & logging
