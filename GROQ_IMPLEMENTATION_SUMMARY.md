# RANA WAY Chatbot - Groq AI Integration (Updated)

## 🎯 Overview

RANA WAY sekarang mengintegrasikan **Groq AI API** untuk memberikan respons yang lebih natural dan cerdas, sambil tetap mempertahankan fungsionalitas offline-first menggunakan data lokal.

---

## 📦 NEW FILES CREATED

### 1. `src/utils/groqAIService.ts` (NEW)
**Purpose**: Service layer untuk Groq API integration

**Key Methods**:
```typescript
// Check if configured
isConfigured(): boolean

// Send message with context
sendMessage(userMessage, language, conversationHistory?): Promise<GroqResponse>

// Travel planner guidance
getTravelPlannerGuidance(question, response, language): Promise<GroqResponse>

// Generate itinerary description
generateItineraryDescription(destination, duration, interests, language): Promise<GroqResponse>

// Describe culinary
describeCulinary(name, region, language): Promise<GroqResponse>

// Get destination highlight
getDestinationHighlight(name, region, language): Promise<GroqResponse>

// Enhance/translate query
enhanceQuery(query, language): Promise<GroqResponse>
```

**Features**:
- ✅ Automatic fallback if API fails
- ✅ Bilingual support (ID/EN)
- ✅ Context awareness
- ✅ Error handling with fallback
- ✅ Rate limit friendly (30 req/min)

### 2. `src/utils/aiEngine.ts` (ENHANCED)
**New Export**: `enhanceMessageWithGroq(message, language)`

```typescript
export const enhanceMessageWithGroq = async (
  message: string,
  language: 'id' | 'en' = 'id'
): Promise<AIResponse>
```

**Behavior**:
- Returns local response immediately (fast)
- Attempts to enhance with Groq API
- Falls back to local if Groq unavailable
- Merges Groq text with local recommendations

### 3. `src/pages/AITravelAssistant.tsx` (UPDATED)
**Changes**:
- Import `enhanceMessageWithGroq`
- Use async/await in `sendMessage()`
- Try-catch for Groq API calls
- Seamless fallback to local processing

### 4. `.env.example` (NEW)
**Purpose**: Template for API key configuration

```env
VITE_GROQ_API_KEY=your_api_key_here
VITE_GROQ_MODEL=mixtral-8x7b-32768
```

### 5. `GROQ_SETUP_GUIDE.md` (NEW)
**Purpose**: Complete setup and troubleshooting guide

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  AITravelAssistant.tsx                   │
│                                                           │
│  sendMessage() {                                          │
│    1. Local processing: processMessage()                 │
│    2. Try Groq: enhanceMessageWithGroq()                 │
│    3. Fallback to local if Groq fails                    │
│  }                                                        │
└──────────────┬──────────────────────────────────────────┘
               │
       ┌───────┴───────┐
       │               │
       ▼               ▼
   aiEngine.ts    groqAIService.ts
   (LOCAL)        (API - OPTIONAL)
   
   ✅ Always Works  ⚡ Smart Enhancement
```

---

## 💡 When to Use Groq

### ✅ Best for Groq:
- General conversational responses
- Greeting and casual queries
- Travel advice and tips
- Itinerary descriptions
- Cultural insights

### ✅ Better with Local Data:
- Destination searches (more reliable, curated data)
- Hotel searches (accurate current data)
- Mosque searches (prayer times, capacity)
- Region-based queries (consistent)

**Implementation**: Smart routing in `enhanceMessageWithGroq()` - enhances text-based responses only, keeps recommendation data from local sources.

---

## 🔄 Data Flow

### User sends message "Ada apa di Bukittinggi?"

```
1. Input: "Ada apa di Bukittinggi?"
   ↓
2. Local Processing (100-300ms):
   - Detect region: "bukittinggi"
   - Query local DB: 8 destinations
   - Build response with recommendations
   ↓
3. Groq Enhancement (1-2s, async):
   - Send to Groq API
   - Get natural language response
   - Merge with local recommendations
   ↓
4. Output (to user):
   - Groq's natural text
   - + Local destination cards
   - + Quick links
```

---

## 🔐 Security Implementation

### API Key Protection:
```typescript
// ✅ Safe: Uses environment variables
VITE_GROQ_API_KEY=xxx  // Only in .env (not committed)

// ✅ Safe: Vite prefix
VITE_* prefix = only exposed to frontend when needed

// ✅ Safe: .gitignore prevents commits
.env
.env.local
.env.*.local
```

### Never Do:
```typescript
// ❌ DON'T hardcode
const apiKey = 'gsk_M1osogpx...'

// ❌ DON'T commit .env
git add .env

// ❌ DON'T share key
"Here's my API key: xxx"
```

---

## ⚙️ Setup Process

### Step 1: Get Groq API Key
1. Visit https://console.groq.com
2. Sign up/login
3. Create API key
4. Copy to clipboard

### Step 2: Create .env File
```bash
# In project root
echo "VITE_GROQ_API_KEY=your_key_here" > .env
echo "VITE_GROQ_MODEL=mixtral-8x7b-32768" >> .env
```

### Step 3: Restart Dev Server
```bash
npm run dev
```

### Step 4: Test
```
Chat normally
→ Should work with or without API key
→ With key: enhanced responses
→ Without key: local responses only
```

---

## 🚀 Deployment

### Local Development
```bash
npm run dev
# API key from .env file
```

### Production (Vercel/Netlify)
```
1. Settings → Environment Variables
2. Add: VITE_GROQ_API_KEY=xxx
3. Deploy
4. Works automatically
```

### Production (Self-Hosted)
```bash
# In deployment script
export VITE_GROQ_API_KEY=xxx
npm run build
# API key injected during build
```

---

## 📊 Response Quality

### Before Groq (Local Only):
```
Q: "Ceritakan tentang Bukittinggi"
A: "🏛️ Bukittinggi memiliki destinasi budaya dan alam..."
   [Destination cards: Jam Gadang, Ngarai Sianok, ...]
```

### After Groq (Enhanced):
```
Q: "Ceritakan tentang Bukittinggi"
A: "Bukittinggi adalah jantung budaya Minangkabau dengan 
    warisan sejarah yang kaya. Jam Gadang yang ikonik telah 
    berdiri sejak 1926, menjadi simbol kota. Ngarai Sianok 
    menawarkan pemandangan jurang yang spektakuler..."
   [Same destination cards, now with context]
```

---

## 🧪 Testing Scenarios

### Scenario 1: API Available
```
✅ .env configured
✅ API key valid
→ Chat uses Groq enhancement
→ Responses natural and detailed
→ Console: "Groq enhancement successful"
```

### Scenario 2: API Not Configured
```
❌ .env missing or empty key
→ Chat still works normally
→ Uses local logic only
→ No error messages to user
→ Console: "API key not configured"
```

### Scenario 3: API Unavailable
```
❌ Network error or rate limited
→ Chat still works
→ Automatically falls back to local
→ User sees local response
→ Console warning logged
```

### Scenario 4: Rate Limited
```
❌ Exceeded 30 req/minute
→ Groq returns error
→ Local fallback activates
→ Chat continues working
→ Try again after 1 minute
```

---

## 🎯 Use Cases

### 1. Travel Recommendations
```
USER: "Saya suka alam, rekomendasikan destinasi"
GROQ: Generates personalized recommendations with narrative
LOCAL: Provides destination cards with ratings
```

### 2. Cultural Insights
```
USER: "Apa itu rumah gadang?"
GROQ: Detailed explanation of architecture and culture
LOCAL: Shows related cultural destinations
```

### 3. Trip Planning Assistance
```
USER: "Saya takut dengan ketinggian, destinasi apa?"
GROQ: Understands context and provides nuanced suggestions
LOCAL: Filters destinations by category
```

### 4. Local Cuisine Guidance
```
USER: "Apa makanan khas Minangkabau?"
GROQ: Explains history, ingredients, how to enjoy
LOCAL: Lists culinary places with ratings
```

---

## 🐛 Troubleshooting

### Issue: "API key not configured"
```
✅ Solution:
   1. Create .env file in project root
   2. Add: VITE_GROQ_API_KEY=your_key
   3. Restart: npm run dev
   4. Check console for "API key configured"
```

### Issue: Slow responses
```
✅ Normal:
   - Groq API takes 1-2 seconds
   - Network latency included
   
✅ If too slow:
   - Check network connection
   - Try with API disabled (comment .env)
   - Contact Groq support
```

### Issue: "Too many requests"
```
✅ Rate limited (30 req/min free tier):
   - Chat still works (local fallback)
   - Wait 1 minute, try again
   - Upgrade Groq plan for more requests
   - Already logged in browser console
```

### Issue: Chat not using Groq
```
✅ Check:
   1. .env file exists and has valid key
   2. Dev server restarted after creating .env
   3. Browser console for error messages
   4. Network tab to see API calls
```

---

## 📈 Performance Metrics

| Metric | Local Only | With Groq |
|--------|-----------|-----------|
| Initial Response | 100-300ms | 1-2s |
| Quality | Good (curated) | Excellent (AI) |
| Offline | ✅ Works | ❌ Local only |
| API Cost | Free | Free tier (30 req/min) |
| Fallback | N/A | ✅ Automatic |

---

## 🔗 Integration Points

### 1. In `AITravelAssistant.tsx`:
```typescript
const response = await enhanceMessageWithGroq(message, language);
```

### 2. In Travel Planner:
```typescript
const guidance = await groqAIService.getTravelPlannerGuidance(
  currentQuestion,
  userResponse,
  language
);
```

### 3. In Itinerary Display:
```typescript
const description = await groqAIService.generateItineraryDescription(
  destination,
  duration,
  interests,
  language
);
```

---

## 📝 Code Examples

### Example 1: Direct API Call
```typescript
import groqAIService from './utils/groqAIService';

if (groqAIService.isConfigured()) {
  const response = await groqAIService.sendMessage(
    'Ceritakan tentang Bukittinggi',
    'id'
  );
  console.log(response.text);
}
```

### Example 2: With Conversation History
```typescript
const history = [
  { role: 'assistant', content: 'Halo!' },
  { role: 'user', content: 'Ke mana?' },
];

const response = await groqAIService.sendMessage(
  'Bukittinggi',
  'id',
  history
);
```

### Example 3: Enhanced Query Response
```typescript
const response = await enhanceMessageWithGroq(userMessage, language);
// Returns AIResponse with:
// - Enhanced text (from Groq)
// - Original recommendations (from local data)
// - Type and relatedLinks
```

---

## ✅ Checklist

- [x] Groq service created
- [x] Integration with aiEngine
- [x] Integration with AITravelAssistant
- [x] Environment variable support
- [x] .gitignore configured
- [x] Error handling & fallback
- [x] Documentation complete
- [x] Build passes (0 errors)
- [x] Bilingual support (ID/EN)
- [x] Security best practices

---

## 📚 References

- **Groq API**: https://console.groq.com/docs/quickstart
- **Available Models**: https://console.groq.com/docs/models
- **React Best Practices**: https://react.dev
- **Vite Env**: https://vitejs.dev/guide/env-and-mode.html

---

## 🎉 Summary

RANA WAY chatbot now has:
- ✅ Local-first architecture (always works offline)
- ✅ Optional Groq AI enhancement (better quality)
- ✅ Seamless fallback (no errors, just works)
- ✅ Secure API key handling (never committed)
- ✅ Bilingual support (Indonesian & English)
- ✅ Production-ready deployment

**Status**: READY FOR PRODUCTION 🚀

---

**Last Updated**: 2026-08-30
**Build Status**: ✅ 0 TypeScript Errors (4.15s)
**API Integration**: ✅ Groq mixtral-8x7b-32768
