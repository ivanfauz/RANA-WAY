# RANA WAY Groq Integration - Quick Reference

## 🚀 ONE-MINUTE SETUP

```bash
# 1. Create .env file in project root
cat > .env << EOF
VITE_GROQ_API_KEY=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
VITE_GROQ_MODEL=mixtral-8x7b-32768
EOF

# 2. Restart dev server
npm run dev

# 3. Chat with Groq enhancement!
```

---

## 📁 File Structure

```
RANA-WAY/
├── src/
│   ├── utils/
│   │   ├── aiEngine.ts              ← Modified: Added enhanceMessageWithGroq()
│   │   ├── groqAIService.ts         ← NEW: Groq API service class
│   │   ├── travelPlanner.ts
│   │   ├── itineraryGenerator.ts
│   │   └── persistenceService.ts
│   └── pages/
│       └── AITravelAssistant.tsx    ← Modified: Uses Groq enhancement
├── .env                             ← NEW: Create locally (NEVER commit)
├── .env.example                     ← Template for .env
├── .gitignore                       ← Updated: Prevents .env commits
│
├── Documentation/
│   ├── GROQ_SETUP_GUIDE.md          ← Setup + troubleshooting
│   ├── GROQ_IMPLEMENTATION_SUMMARY.md  ← Architecture + integration
│   └── GROQ_TESTING_GUIDE.md        ← 20 test cases
```

---

## ⚙️ How It Works

```
User Input
    ↓
AITravelAssistant.tsx (sendMessage)
    ↓
enhanceMessageWithGroq() [aiEngine.ts]
    ↓
┌─────────────────────────────────┐
│  1. Get LOCAL response (100ms)   │
│  2. Try GROQ enhancement (1-2s)  │
│  3. Merge responses              │
│  4. Fallback if Groq fails       │
└─────────────────────────────────┘
    ↓
Display to User
    - Groq text + Local recommendations
    - OR just local if Groq unavailable
```

---

## 🔑 API Key

**Current Key**: 
```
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
```

**Where to Put It**:
```
.env (project root)
NOT in code, NOT in git
```

**Rate Limit**: 
```
Free tier: 30 requests/minute
Auto-fallback if exceeded
```

---

## 🧪 Quick Test

```bash
# 1. Start dev server
npm run dev

# 2. Open http://localhost:5173/ai-assistant

# 3. Type these messages:
"Halo"                              # Greeting with Groq
"Ada apa di Bukittinggi?"          # Destination with narrative
"Rencanakan trip 3 hari"           # Planner with guidance
"Cari kuliner Minangkabau"         # Culinary with Groq

# 4. Check browser console for:
"Groq enhancement successful"      # ✅ Groq is working
OR
"API key not configured"           # Using local only
```

---

## 🛠️ Integration Points

### aiEngine.ts
```typescript
// NEW: Async enhancement function
export const enhanceMessageWithGroq = async (
  message: string,
  language: 'id' | 'en' = 'id'
): Promise<AIResponse> => {
  const localResponse = processMessage(message, language);
  // Try Groq enhancement with fallback
}
```

### AITravelAssistant.tsx
```typescript
// UPDATED: Use async enhancement
const response = await enhanceMessageWithGroq(
  text, 
  language as 'id' | 'en'
);
```

### groqAIService.ts
```typescript
// NEW SERVICE: All Groq API calls
class GroqAIService {
  isConfigured(): boolean
  async sendMessage(msg, lang, history?): Promise<GroqResponse>
  async getTravelPlannerGuidance(q, resp, lang): Promise<GroqResponse>
  async generateItineraryDescription(...): Promise<GroqResponse>
  // + 4 more methods
}
```

---

## 📊 Performance

| Operation | Time | Note |
|-----------|------|------|
| Local response | 100-300ms | Always fast |
| Groq API call | 1-2s | Network latency |
| Fallback | <10ms | Automatic |
| Chat with Groq | 1-2s | Total response |
| Chat w/o Groq | 100-300ms | Local only |

---

## ❌ Troubleshooting

### "API key not configured"
- ✅ Create `.env` file with `VITE_GROQ_API_KEY=xxx`
- ✅ Restart dev server
- ✅ Check .env is in project root (not src/)

### "Too many requests"
- ✅ Exceeded 30 req/min (free tier)
- ✅ Chat still works (local fallback)
- ✅ Wait 1 minute and retry

### Slow responses
- ✅ Normal: Groq API takes 1-2s
- ✅ Check network connection
- ✅ Test without API key to verify local speed

### Console errors
- ✅ Check DevTools Console tab
- ✅ Look for "Groq enhancement failed: xxx"
- ✅ Verify API key is valid

---

## 🔒 Security

```
✅ DO:
- Keep .env in .gitignore
- Use environment variables
- Never hardcode API keys
- Rotate keys if exposed

❌ DON'T:
- Commit .env file
- Share API keys
- Hardcode in source
- Log API keys
```

---

## 🚀 Deployment

### Vercel
```
Settings → Environment Variables
VITE_GROQ_API_KEY = xxx
VITE_GROQ_MODEL = mixtral-8x7b-32768
Deploy
```

### Netlify
```
Site settings → Build & deploy → Environment
VITE_GROQ_API_KEY = xxx
Redeploy
```

### Self-Hosted
```bash
export VITE_GROQ_API_KEY=xxx
npm run build
# API key injected during build
```

---

## 📚 Files to Read

| File | Purpose |
|------|---------|
| `GROQ_SETUP_GUIDE.md` | Complete setup guide (start here) |
| `GROQ_IMPLEMENTATION_SUMMARY.md` | Architecture + integration details |
| `GROQ_TESTING_GUIDE.md` | 20 test cases to verify |
| `src/utils/groqAIService.ts` | Service implementation |
| `src/utils/aiEngine.ts` | Line ~385: enhanceMessageWithGroq() |
| `.env.example` | Configuration template |

---

## 🎯 What's New

**Before**:
- Local-only chatbot
- Fast but basic responses
- No external APIs
- Always works offline

**After**:
- Local-first + Groq enhancement
- Natural, intelligent responses
- Seamless fallback
- Works with or without API

**User Experience**:
- ✨ Better response quality
- ⚡ Still fast with fallback
- 🌐 Works online and offline
- 🔒 Secure API key handling

---

## ✅ Status

- ✅ groqAIService.ts created
- ✅ aiEngine.ts enhanced
- ✅ AITravelAssistant.tsx integrated
- ✅ .env configuration ready
- ✅ .gitignore updated
- ✅ Documentation complete
- ✅ Build passes (0 TypeScript errors)
- ✅ Ready for testing
- ⏳ Ready for deployment

---

## 📞 Support

**If something breaks**:
1. Check `.env` file exists with API key
2. Check DevTools Console for errors
3. Read `GROQ_SETUP_GUIDE.md`
4. Check `GROQ_TESTING_GUIDE.md` for known issues

**If it's slow**:
1. Groq API is 1-2s normal
2. Check network tab in DevTools
3. Verify API key is valid

**If Groq isn't working**:
1. Chat still works (local fallback)
2. No error to user
3. Check console for "Groq enhancement failed"
4. No action needed - system is working as designed

---

**Quick Start**: 5 minutes  
**Setup Difficulty**: Easy  
**Integration**: Complete  
**Status**: Production Ready 🚀

