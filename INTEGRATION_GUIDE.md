# 🔗 Deep Research Agentic AI Integration Guide

## Complete Integration Plan - Round3 + Deep-Research-Agentic-AI

### Project Overview
Your Career Guidance Platform is now **powered by an advanced Multi-Agent Agentic System** that will:
- ✅ Research career paths comprehensively
- ✅ Analyze user profiles and aptitudes
- ✅ Provide personalized guidance
- ✅ Support multi-turn conversations
- ✅ Suggest related courses and colleges

---

## 📁 What Was Created/Modified

### **1. Deep-Research-Agentic-AI (Python)**

#### New Files:
- `api_server.py` - FastAPI server exposing research capabilities
- `.env` - Configuration file for API

#### Modified Files:
- `requirements.txt` - Added FastAPI, uvicorn, python-dotenv

**Key Features:**
- REST API endpoints for research
- Multi-agent workflow (Researcher → Drafter → Enhancer)
- Batch processing for multiple career paths
- Multi-turn conversation support
- 30-second timeout protection

---

### **2. Round3 Server (Node.js)**

#### New Files:
- `routes/deepResearchRoutes.js` - API routes for research endpoints
- `services/deepResearchService.js` - Service to communicate with Deep-AI
- `models/researchSessionModel.js` - MongoDB model for storing research sessions

#### Modified Files:
- `server.js` - Added import and route handler for deep research
- `.env` - Added Deep-AI configuration

**Key Endpoints:**
- `POST /api/research/guidance` - Get career guidance
- `POST /api/research/explore` - Explore multiple career paths
- `POST /api/research/followup` - Continue conversation
- `GET /api/research/conversation/:id` - Get conversation history
- `GET /api/research/history` - Get user's research history
- `GET /api/research/health` - Check Deep-AI service status

---

### **3. Round3 Client (React)**

#### New Files:
- `components/DeepResearchChat.jsx` - Main chat interface component
- `components/DeepResearchChat.css` - Modern styling
- `hooks/useDeepResearch.js` - Custom hook for API calls and state management

**Features:**
- Interactive chat interface
- Multi-path career exploration
- Research history
- Service health monitoring
- Responsive design

---

## 🚀 Setup & Launch Instructions

### **Step 1: Install Dependencies**

#### Deep-Research-Agentic-AI:
```bash
cd e:\Projects\CareerGuidance\Zayathon\Deep-Research-Agentic-Ai
pip install -r requirements.txt
```

#### Round3 Server:
```bash
cd e:\Projects\CareerGuidance\Zayathon\Round3\server
npm install
```

#### Round3 Client:
```bash
cd e:\Projects\CareerGuidance\Zayathon\Round3\client
npm install
```

---

### **Step 2: Configuration**

#### Deep-Research-Agentic-AI `.env`:
```dotenv
DEEP_AI_PORT=8000
GROQ_API_KEY=<your_groq_key>
TAVILY_API_KEY=<your_tavily_key>
LOG_LEVEL=INFO
RESEARCH_TIMEOUT=30
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5000
```

#### Round3 Server `.env`:
```dotenv
DEEP_AI_API_URL=http://localhost:8000
DEEP_AI_TIMEOUT=30000
```

---

### **Step 3: Start Servers (In Order)**

#### Terminal 1 - Deep-Research-Agentic-AI:
```bash
cd e:\Projects\CareerGuidance\Zayathon\Deep-Research-Agentic-Ai
python api_server.py
```

**Expected Output:**
```
🧠 Deep Research Agentic AI - FastAPI Server
================================================
📍 Server starting at http://localhost:8000
🔗 Endpoints:
   POST   /api/research           - Main research
   GET    /health                 - Health check
================================================
```

#### Terminal 2 - Round3 Server:
```bash
cd e:\Projects\CareerGuidance\Zayathon\Round3\server
npm run dev
```

**Expected Output:**
```
🚀 Server running on http://localhost:5000
✅ MySQL connected successfully
```

#### Terminal 3 - Round3 Client:
```bash
cd e:\Projects\CareerGuidance\Zayathon\Round3\client
npm run dev
```

**Expected Output:**
```
VITE v... ready in ... ms
  ➜  Local:   http://localhost:5173/...
```

---

## 📌 How to Integrate DeepResearchChat into Your Pages

### Option 1: As a Dedicated Page

**File: `Round3/client/src/pages/DeepResearch.jsx`**

```jsx
import React, { useContext } from "react";
import DeepResearchChat from "../components/DeepResearchChat";
import { AppContext } from "../context/AppContext";

const DeepResearchPage = () => {
  const { userProfile } = useContext(AppContext);

  return <DeepResearchChat userProfile={userProfile} />;
};

export default DeepResearchPage;
```

### Option 2: Integrate with Existing Pages

**In `GeminiChat.jsx` or `CareerGuidanceAI.jsx`:**

```jsx
import DeepResearchChat from "../components/DeepResearchChat";

// Inside your component:
<div className="tabs">
  <button onClick={() => setActiveTab("gemini")}>Gemini Chat</button>
  <button onClick={() => setActiveTab("deepResearch")}>Deep Research</button>
</div>

{activeTab === "deepResearch" && <DeepResearchChat userProfile={userProfile} />}
```

### Option 3: Integrate with Dashboard

**In `Dashboard.jsx`:**

```jsx
import DeepResearchChat from "../components/DeepResearchChat";

// Replace or add alongside existing components
<section className="research-section">
  <DeepResearchChat userProfile={userProfile} />
</section>
```

---

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────┐
│  React Client (Round3)                      │
│  - DeepResearchChat Component               │
│  - useDeepResearch Hook                     │
└────────────┬────────────────────────────────┘
             │ HTTP POST
             ▼
┌─────────────────────────────────────────────┐
│  Node.js Server (Round3)                    │
│  - /api/research/guidance                   │
│  - deepResearchService.js                   │
│  - MongoDB for storing sessions             │
└────────────┬────────────────────────────────┘
             │ HTTP POST
             ▼
┌─────────────────────────────────────────────┐
│  FastAPI Server (Deep-Research-Agentic-AI)  │
│  /api/research                              │
│  - Researcher Agent                         │
│  - Drafter Agent                            │
│  - Enhancer Agent                           │
└─────────────────────────────────────────────┘
```

---

## 🧪 Testing the Integration

### 1. **Health Check**
```bash
curl http://localhost:8000/health
```

Expected Response:
```json
{
  "status": "healthy",
  "service": "Deep Research Agentic AI",
  "timestamp": "2026-02-10T..."
}
```

### 2. **Test Research Query**
```bash
curl -X POST http://localhost:5000/api/research/guidance \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{
    "query": "What are the best careers for someone good at math?",
    "careerInterests": ["engineering", "data science"]
  }'
```

### 3. **From Browser**
1. Open `http://localhost:5173`
2. Navigate to your integrated page
3. Ask a research question
4. Check browser console for errors
5. Verify MongoDB stores the session

---

## 📊 API Response Format

### Research Guidance Response:
```json
{
  "success": true,
  "conversationId": "conv_1707123456789",
  "query": "What are the best careers for someone good at math?",
  "guidance": "Comprehensive research-backed guidance...",
  "research": "Detailed research from multiple sources...",
  "sources": [
    {
      "source": "Wikipedia",
      "relevance": 0.95,
      "snippet": "..."
    }
  ],
  "followupNeeded": false,
  "followupQuestion": null,
  "timestamp": "2026-02-10T...",
  "processingTime": 4.23
}
```

---

## ⚙️ Advanced Configuration

### Increase Timeout for Complex Queries
**Round3 Server `.env`:**
```dotenv
DEEP_AI_TIMEOUT=60000  # 60 seconds
```

### Enable Research Result Storage
**Deep-AI `.env`:**
```dotenv
STORE_RESEARCH_RESULTS=true
MONGODB_RESEARCH_URI=<your_mongodb_uri>
```

### Custom CORS Settings
**In `api_server.py`** - Add your frontend URL:
```python
allow_origins=["http://localhost:5173", "http://your-deploy-url.com"]
```

---

## 🐛 Troubleshooting

### Issue: "Deep Research AI server is not running"
**Solution:**
```bash
# Make sure api_server.py is running on port 8000
cd Deep-Research-Agentic-Ai
python api_server.py
```

### Issue: CORS Errors
**Solution:** Update `.env` in Deep-AI:
```dotenv
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5000
```

### Issue: Timeout Errors
**Solution:** Increase timeout in Round3 Server `.env`:
```dotenv
DEEP_AI_TIMEOUT=60000
```

### Issue: MongoDB Connection
**Solution:** Verify MongoDB URI in Round3 Server `.env`:
```dotenv
MONGODB_URI=mongodb+srv://user:password@cluster...
```

---

## 🔐 Security Notes

1. **API Key Management**: Store all API keys in `.env` files (never commit)
2. **Authentication**: All research endpoints require user authentication via JWT
3. **Rate Limiting**: Consider adding rate limiting for production
4. **HTTPS**: Use HTTPS in production
5. **Session Storage**: Research sessions are encrypted in MongoDB

---

## 📈 Monitoring & Analytics

### View Research Sessions:
```javascript
// In Round3 Server
GET /api/research/history?limit=10
```

### Monitor Deep-AI Performance:
```javascript
GET http://localhost:8000/api/system-info
```

---

## 🎯 Next Steps

1. ✅ Integrated Deep-Research-Agentic-AI with Round3
2. ✅ Created API layer and routes
3. ✅ Built React components
4. **TODO**: Test the full integration end-to-end
5. **TODO**: Customize styling to match your theme
6. **TODO**: Add more suggested queries
7. **TODO**: Integrate with course recommendations
8. **TODO**: Set up production deployment

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review server logs
3. Test endpoints with curl/Postman
4. Verify all services are running

---

## 🎓 System Architecture

```
Career Guidance Platform
├── Frontend (React)
│   ├── DeepResearchChat Component
│   ├── useDeepResearch Hook
│   └── Other existing features
├── Backend (Node.js)
│   ├── Deep Research Routes
│   ├── Research Service
│   ├── Database Models
│   └── Other existing routes
└── AI Engine (Python FastAPI)
    ├── Researcher Agent
    ├── Drafter Agent
    ├── Enhancer Agent
    └── Research Tools
```

---

**Integration Complete! 🚀 Your Career Guidance Platform now has AI-powered research capabilities.**
