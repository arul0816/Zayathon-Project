# 🚀 Quick Reference Guide

## File Locations & Key Commands

### 📁 Directory Structure

```
Zayathon/
├── Deep-Research-Agentic-Ai/
│   ├── api_server.py              ✨ NEW - FastAPI server
│   ├── requirements.txt            🔄 MODIFIED - Added FastAPI
│   ├── .env                        ✨ NEW - API config
│   └── [existing files]
│
├── Round3/
│   ├── server/
│   │   ├── routes/
│   │   │   └── deepResearchRoutes.js        ✨ NEW
│   │   ├── services/
│   │   │   └── deepResearchService.js       ✨ NEW
│   │   ├── models/
│   │   │   └── researchSessionModel.js      ✨ NEW
│   │   ├── server.js                        🔄 MODIFIED
│   │   ├── .env                             🔄 MODIFIED
│   │   └── [existing routes/services]
│   │
│   └── client/
│       └── src/
│           ├── components/
│           │   ├── DeepResearchChat.jsx     ✨ NEW
│           │   └── DeepResearchChat.css     ✨ NEW
│           ├── hooks/
│           │   └── useDeepResearch.js       ✨ NEW
│           └── [existing components/pages]
│
├── INTEGRATION_GUIDE.md             ✨ NEW - Complete setup guide
├── INTEGRATION_SUMMARY.md           ✨ NEW - What was created
├── ARCHITECTURE_DIAGRAM.md          ✨ NEW - Visual architecture
├── QUICKSTART.sh                    ✨ NEW - Quick start script
└── QUICK_REFERENCE.md               ✨ NEW - This file
```

---

## 🎯 Startup Commands

### Terminal 1 - Deep-Research-Agentic-AI Server
```bash
cd e:\Projects\CareerGuidance\Zayathon\Deep-Research-Agentic-Ai
python api_server.py
# Expected: 🧠 Deep Research Agentic AI - FastAPI Server
# URL: http://localhost:8000
```

### Terminal 2 - Round3 Node.js Server
```bash
cd e:\Projects\CareerGuidance\Zayathon\Round3\server
npm run dev
# Expected: 🚀 Server running on http://localhost:5000
# URL: http://localhost:5000
```

### Terminal 3 - Round3 React Client
```bash
cd e:\Projects\CareerGuidance\Zayathon\Round3\client
npm run dev
# Expected: ➜  Local:   http://localhost:5173
# URL: http://localhost:5173
```

---

## 🔌 API Endpoints

### Backend Research Endpoints

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/research/guidance` | ✅ JWT | Get career guidance |
| POST | `/api/research/explore` | ✅ JWT | Explore multiple paths |
| POST | `/api/research/followup` | ✅ JWT | Continue conversation |
| GET | `/api/research/conversation/:id` | ✅ JWT | Get chat history |
| GET | `/api/research/history` | ✅ JWT | Get user's researches |
| GET | `/api/research/health` | ❌ No | Check service status |
| GET | `/api/research/system-info` | ❌ No | Get AI capabilities |

### Deep-AI Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/research` | Main research query |
| POST | `/api/research/followup` | Follow-up query |
| POST | `/api/research/batch` | Multiple queries |
| GET | `/api/research/conversation/{id}` | Get conversation |
| GET | `/health` | Health check |
| GET | `/api/system-info` | Capabilities |

---

## 🧪 Test Endpoints

### Test Health (No Auth Needed)
```bash
# Deep-AI Health
curl http://localhost:8000/health

# Backend Health
curl http://localhost:5000/api/test
```

### Test Research (Needs JWT)
```bash
# Get conversation history
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:5000/api/research/history

# Check service status
curl http://localhost:5000/api/research/health
```

---

## 🛠️ Component Integration

### Option 1: Dedicated Page
```jsx
// New file: src/pages/DeepResearch.jsx
import DeepResearchChat from "../components/DeepResearchChat";

export default () => <DeepResearchChat userProfile={userProfile} />;
```

### Option 2: Add to Router
```jsx
// In your router/App.jsx
<Route path="/research" element={<DeepResearchChat />} />
```

### Option 3: Tab Component
```jsx
// In existing component
{activeTab === 'research' && <DeepResearchChat />}
```

### Option 4: Dashboard Widget
```jsx
// In Dashboard.jsx
<div className="dashboard-grid">
  <div><DeepResearchChat /></div>
  {/* Other widgets */}
</div>
```

---

## 📋 Configuration Checklist

### Deep-AI `.env` Requirements
```
□ DEEP_AI_PORT=8000
□ GROQ_API_KEY=<your_key>
□ TAVILY_API_KEY=<your_key>
□ LOG_LEVEL=INFO
□ RESEARCH_TIMEOUT=30
```

### Round3 Server `.env` New Lines
```
□ DEEP_AI_API_URL=http://localhost:8000
□ DEEP_AI_TIMEOUT=30000
```

### Dependencies Installed
```
□ Deep-AI: pip install -r requirements.txt
□ Server: npm install (in server directory)
□ Client: npm install (in client directory)
```

---

## 🔍 Debugging

### Check if Port is in Use
```bash
# Windows
netstat -ano | findstr :8000
netstat -ano | findstr :5000
netstat -ano | findstr :5173

# Kill process on port (Windows)
taskkill /PID <PID> /F
```

### Check Logs
```bash
# Deep-AI logs (in terminal running api_server.py)
# Look for: INFO: Application startup complete

# Server logs (in npm run dev terminal)
# Look for: ✅ MySQL connected successfully

# Client logs (in npm run dev terminal)
# Look for: ➜  Local: http://localhost:5173
```

### Test MongoDB Connection
```bash
# From Node.js server directory, run:
npm run
# Then in Node REPL:
# const mongoose = require('mongoose');
# await mongoose.connect(process.env.MONGODB_URI);
# console.log(mongoose.connection.readyState); // should be 1
```

---

## 📊 Data Examples

### Sample Research Query
```json
{
  "query": "What are the best IT careers for someone good at math?",
  "careerInterests": ["software engineering", "data science"],
  "conversationId": null
}
```

### Sample Response
```json
{
  "success": true,
  "conversationId": "conv_1707123456789",
  "query": "What are the best IT careers for someone good at math?",
  "guidance": "Based on comprehensive research...",
  "sources": [
    {
      "source": "Wikipedia",
      "relevance": 0.92,
      "snippet": "Software engineering..."
    }
  ],
  "followupNeeded": false,
  "processingTime": 5.23,
  "timestamp": "2026-02-10T12:30:45Z"
}
```

---

## 🎨 Styling Customization

### Change Primary Color
Edit `DeepResearchChat.css`:
```css
/* Change from #667eea to your color */
.send-btn { background: #667eea; }
.tab-btn.active { color: #667eea; }
```

### Change Font
```css
.deep-research-container {
  font-family: "Your Font", sans-serif;
}
```

### Change Theme Colors
```css
:root {
  --primary: #667eea;
  --secondary: #764ba2;
  --success: #28a745;
  --danger: #dc3545;
}
```

---

## 🚨 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port already in use | Change port in .env or kill process |
| CORS error | Add frontend URL to Deep-AI CORS_ORIGINS |
| Timeout error | Increase DEEP_AI_TIMEOUT to 60000 |
| MongoDB error | Verify MONGODB_URI in .env |
| API unreachable | Check if all 3 servers are running |
| Component not showing | Import path correct? Component added to route? |
| Styling broken | Check CSS file imported in component |
| JWT error | Ensure token is valid, not expired |

---

## 📈 Performance Tips

### Optimize AI Response Time
```env
# Reduce complexity in queries
# Use specific keywords
# Increase timeout if needed
RESEARCH_TIMEOUT=60
```

### Optimize Database Queries
```javascript
// Use indexes in MongoDB
db.researchsessions.createIndex({ userId: 1, timestamp: -1 })
```

### Optimize Frontend
```javascript
// Use React.memo for components
// Lazy load components
// Debounce search inputs
```

---

## 🔐 Security Checklist

- [ ] Never commit `.env` files
- [ ] Use strong JWT secrets
- [ ] Enable HTTPS in production
- [ ] Validate all user inputs
- [ ] Use rate limiting
- [ ] Keep dependencies updated
- [ ] Secure API keys
- [ ] Use CORS properly

---

## 📞 Key Files Reference

| File | Purpose | Language |
|------|---------|----------|
| `api_server.py` | Main AI API | Python |
| `deepResearchRoutes.js` | Backend routes | JavaScript |
| `deepResearchService.js` | API caller | JavaScript |
| `DeepResearchChat.jsx` | UI component | React JSX |
| `useDeepResearch.js` | State hook | JavaScript |

---

## 🎓 Learning Resources

- **React Hooks:** https://react.dev/reference/react
- **Express.js:** https://expressjs.com/
- **FastAPI:** https://fastapi.tiangolo.com/
- **MongoDB:** https://docs.mongodb.com/
- **LangChain:** https://python.langchain.com/
- **LangGraph:** https://langchain-ai.github.io/langgraph/

---

## 📞 Quick Commands

```bash
# Install dependencies
pip install -r requirements.txt          # Deep-AI
cd server && npm install                # Round3 Server
cd client && npm install                # Round3 Client

# Start servers
python api_server.py                    # Deep-AI (Terminal 1)
npm run dev                             # Server (Terminal 2)
npm run dev                             # Client (Terminal 3)

# View logs
npm run dev                             # Shows server logs
# Check browser DevTools              # Shows client logs

# Test endpoints
curl http://localhost:8000/health      # Deep-AI health
curl http://localhost:5000/api/test    # Server health

# Stop servers
Ctrl + C  # In each terminal
```

---

## 🎯 Success Indicators

✅ All three servers running without errors  
✅ `http://localhost:5173` loads without errors  
✅ DeepResearchChat component displays  
✅ Text input available and clickable  
✅ Can submit research queries  
✅ Receives responses from Deep-AI  
✅ MongoDB stores conversations  
✅ No errors in browser console  
✅ No errors in server logs  

---

## 📚 Related Documentation

- `INTEGRATION_GUIDE.md` - Complete setup instructions
- `INTEGRATION_SUMMARY.md` - Overview of all changes
- `ARCHITECTURE_DIAGRAM.md` - System architecture visualizations
- `QUICKSTART.sh` - Quick start script
- This file - Quick reference

---

**Last Updated:** February 10, 2026  
**Status:** ✅ Integration Complete  
**Type:** Quick Reference Guide
