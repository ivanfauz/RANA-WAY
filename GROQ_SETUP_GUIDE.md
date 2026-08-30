# Groq AI Integration Guide

## 🔐 Setup Instructions (IMPORTANT: Secure Your API Key!)

### Step 1: Create `.env` file locally
```bash
# In project root, create .env file (DO NOT COMMIT THIS)
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_GROQ_MODEL=mixtral-8x7b-32768
```

### Step 2: Get API Key
1. Go to https://console.groq.com
2. Sign up or login
3. Create new API key
4. Copy key to your `.env` file

### Step 3: Security Checklist
- ✅ Add `.env` to `.gitignore` (already done)
- ✅ Use `VITE_` prefix so Vite exposes to frontend safely
- ✅ Never share or commit API keys
- ✅ Rotate key if accidentally exposed

### Step 4: Restart Dev Server
```bash
npm run dev
```

---

## 📝 How Groq Integration Works

### Architecture
1. **Local-First**: Uses local aiEngine.ts for fast response
2. **Groq Enhancement**: Optionally enhances responses with Groq API
3. **Fallback Support**: Always works even if Groq is unavailable
4. **No Breaking Changes**: Existing functionality unchanged

### Usage in Code

#### In AITravelAssistant.tsx:
```typescript
// Automatically uses Groq if available, otherwise local processing
const response = await enhanceMessageWithGroq(message, language);
```

#### Direct Groq API calls:
```typescript
import groqAIService from '../utils/groqAIService';

// Check if configured
if (groqAIService.isConfigured()) {
  const response = await groqAIService.sendMessage(
    'Your message', 
    'id' // language
  );
}
```

---

## 🚀 Features Using Groq

### 1. Enhanced Responses
```typescript
// For general queries, Groq provides more natural responses
USER: "Ceritakan tentang Bukittinggi"
GROQ: "Bukittinggi adalah kota yang indah dengan Jam Gadang yang terkenal..."
```

### 2. Travel Planner Guidance
```typescript
await groqAIService.getTravelPlannerGuidance(
  'Berapa lama perjalananmu?',
  '3 hari',
  'id'
);
```

### 3. Destination Descriptions
```typescript
await groqAIService.getDestinationHighlight(
  'Jam Gadang',
  'Bukittinggi',
  'id'
);
```

### 4. Food Descriptions
```typescript
await groqAIService.describeCulinary(
  'Rendang',
  'Minangkabau',
  'id'
);
```

---

## 🛡️ Fallback Behavior

If Groq API is not configured or fails:
```
✅ Chat still works normally
✅ Uses local aiEngine responses
✅ No user impact or errors
✅ Seamless fallback
```

### Test Fallback:
```bash
# Without API key set
npm run dev
# Chat still works using local logic only
```

---

## 📊 Performance Considerations

### Response Time
- **Local only**: ~100-300ms
- **With Groq**: ~1-2s (API call + network)

### Groq API Limits
- Free tier: 30 requests/minute
- Rate limited responses handled gracefully
- Automatic fallback to local if rate limited

### Optimization
- Groq only used for text-based responses
- Destination/hotel searches use local data (faster, more accurate)
- Smart enhancement: doesn't replace local logic, enhances it

---

## 🧪 Testing Integration

### Test Local Mode (No API):
```bash
# .env not set or empty key
npm run dev
# Type message → should work with local responses only
```

### Test Groq Mode (With API):
```bash
# .env has valid VITE_GROQ_API_KEY
npm run dev
# Type message → enhanced responses from Groq
# Check browser console: "Groq enhancement successful"
```

### Debug in Console:
```javascript
// Check if Groq is available
import { groqAIService } from '/src/utils/groqAIService.ts';
console.log(groqAIService.isConfigured()); // true/false
```

---

## 🔄 Models Available

Groq supports multiple models:
```typescript
VITE_GROQ_MODEL=mixtral-8x7b-32768      // Default (fast, good quality)
VITE_GROQ_MODEL=llama2-70b-4096         // More detailed
VITE_GROQ_MODEL=gemma-7b-it             // Lightweight
```

Change in `.env` file and restart.

---

## ❌ Troubleshooting

### Issue: "API key not configured"
```
Solution: Check .env file exists with VITE_GROQ_API_KEY set
         Restart dev server after creating .env
         Check .env is in project root (not src/)
```

### Issue: API errors in console
```
Solution: 
- Check API key is valid (console shows error message)
- Check rate limit (30/min for free tier)
- Chat still works normally (local fallback active)
```

### Issue: Slow responses with Groq
```
Solution:
- Network latency to Groq API
- Completely normal (1-2s is expected)
- Use offline mode to test local-only responses
```

---

## 📚 References

- **Groq API Docs**: https://console.groq.com/docs/quickstart
- **Available Models**: https://console.groq.com/docs/models
- **Rate Limits**: https://console.groq.com/docs/rate-limits
- **RANA WAY Docs**: See `IMPLEMENTATION_SUMMARY.md`

---

## ✅ Deployment Notes

### Production Setup
1. Add `VITE_GROQ_API_KEY` to hosting environment variables (Vercel, Netlify, etc.)
2. Set `VITE_GROQ_MODEL=mixtral-8x7b-32768`
3. API key automatically loaded from environment
4. No code changes needed

### Environment Variable Examples

**Vercel:**
```
Environment Variables → Add
Name: VITE_GROQ_API_KEY
Value: your_api_key_here
```

**Netlify:**
```
Site settings → Build & deploy → Environment
Add VITE_GROQ_API_KEY=your_api_key_here
```

**GitHub Pages + GitHub Actions:**
```yaml
- name: Build
  env:
    VITE_GROQ_API_KEY: ${{ secrets.GROQ_API_KEY }}
  run: npm run build
```

---

## 📞 Support

- **Groq Discord**: https://discord.gg/groq
- **RANA WAY Issues**: Check project repository
- **API Key Issues**: Check console for error messages
