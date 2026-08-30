# RANA WAY Groq Integration Testing Guide

## 🎯 Quick Start (5 Minutes)

### For Immediate Testing:
```bash
# 1. Create .env file in project root
echo "VITE_GROQ_API_KEY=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" > .env
echo "VITE_GROQ_MODEL=mixtral-8x7b-32768" >> .env

# 2. Restart dev server
npm run dev

# 3. Open browser at http://localhost:5173

# 4. Type in chat: "Halo, apa itu Bukittinggi?"
# Expected: Groq enhancement with natural description + destination cards
```

---

## ✅ Test Cases

### Test 1: Basic Greeting (Without Groq)
**Setup**: API key not set or invalid
**Steps**:
1. Open AITravelAssistant page
2. Type: "Halo"
3. **Expected**:
   - Response appears immediately (<500ms)
   - Uses local greeting logic
   - Console shows: "API key not configured"
   - Chat still fully functional

**Result**: ✅ PASS / ❌ FAIL

---

### Test 2: Basic Greeting (With Groq)
**Setup**: Valid Groq API key in .env
**Steps**:
1. Restart dev server with valid API key
2. Type: "Halo, siapa namamu?"
3. **Expected**:
   - Response takes 1-2 seconds (normal)
   - Uses Groq enhancement
   - Natural, conversational response
   - Console shows: "Groq enhancement successful"

**Result**: ✅ PASS / ❌ FAIL

---

### Test 3: Destination Search
**Setup**: Valid API key
**Steps**:
1. Type: "Ada apa di Bukittinggi?"
2. **Expected**:
   - Groq provides natural narrative about Bukittinggi
   - 5-8 destination cards shown below
   - Links to explore/planner
   - Response feels personalized

**Result**: ✅ PASS / ❌ FAIL

---

### Test 4: Travel Planning Start
**Setup**: Valid API key
**Steps**:
1. Type: "Saya ingin merencanakan perjalanan"
2. **Expected**:
   - Groq enhances planning introduction
   - Planner mode activates
   - First step question appears
   - Natural guidance from Groq

**Result**: ✅ PASS / ❌ FAIL

---

### Test 5: Planner Step with Groq
**Setup**: In planner mode, valid API key
**Steps**:
1. Planner asks: "Kota atau kabupaten mana?"
2. User types: "Bukittinggi"
3. **Expected**:
   - Groq validates and acknowledges choice
   - Moves to next planner step
   - Groq-enhanced feedback: "Pilihan bagus! Bukittinggi adalah..."
   - Planner flow continues

**Result**: ✅ PASS / ❌ FAIL

---

### Test 6: Culinary Search
**Setup**: Valid API key
**Steps**:
1. Type: "Cari kuliner Minangkabau"
2. **Expected**:
   - Groq explains Minangkabau food culture
   - Culinary cards shown with local data
   - Natural descriptions enhanced by Groq
   - Ratings and locations visible

**Result**: ✅ PASS / ❌ FAIL

---

### Test 7: Mosque Search
**Setup**: Valid API key
**Steps**:
1. Type: "Cari masjid di Padang"
2. **Expected**:
   - Local mosque data filtered to Padang
   - Groq provides cultural context
   - Mosque cards with prayer time info
   - Quick links to prayer schedule

**Result**: ✅ PASS / ❌ FAIL

---

### Test 8: Fallback Behavior (Simulate Failure)
**Setup**: Valid API key, but simulate network failure
**Steps**:
1. Open DevTools → Network Tab
2. Set throttling to Offline
3. Type a message
4. **Expected**:
   - Chat still works
   - Uses local response (fast)
   - No error message to user
   - Console shows fallback warning
   - Connection restored, Groq works again

**Result**: ✅ PASS / ❌ FAIL

---

### Test 9: Rate Limit Handling (30 req/min)
**Setup**: Valid API key, exceed 30 requests in 1 minute
**Steps**:
1. Rapidly send 35+ messages
2. Watch message 31+
3. **Expected**:
   - First 30 work with Groq
   - 31+ trigger rate limit error
   - Chat continues with local responses
   - After 1 minute, Groq works again
   - No crash or permanent failure

**Result**: ✅ PASS / ❌ FAIL

---

### Test 10: Bilingual Support
**Setup**: Valid API key
**Steps**:
1. In Indonesian mode, type: "Halo"
2. Verify response in Indonesian
3. Toggle to English (if available)
4. Type: "Hi"
5. **Expected**:
   - Indonesian response: Groq responds in Indonesian
   - English response: Groq responds in English
   - No mixed languages
   - Consistent with app language setting

**Result**: ✅ PASS / ❌ FAIL

---

### Test 11: Chat Persistence with Groq
**Setup**: Valid API key, send messages
**Steps**:
1. Send messages: "Halo" → "Ada apa di Bukittinggi?" → "Cari hotel"
2. Refresh page (F5)
3. **Expected**:
   - All 3 messages restore from localStorage
   - No loss of conversation
   - Groq responses saved correctly
   - Recommendations persist
   - Can continue chatting

**Result**: ✅ PASS / ❌ FAIL

---

### Test 12: Quick Actions with Groq
**Setup**: Valid API key
**Steps**:
1. Click "✨ Mulai Planner" button
2. Click "📍 Cari Destinasi" button
3. Click "🍜 Cari Kuliner" button
4. **Expected**:
   - Each button sends appropriate message
   - Groq enhances response
   - Recommendation cards appear
   - Smooth integration with quick actions

**Result**: ✅ PASS / ❌ FAIL

---

## 🖥️ Responsive Design Testing

### Test 13: Mobile (375px width)
**Setup**: Valid API key, open DevTools mobile view
**Steps**:
1. Set viewport to 375px
2. Test all chat scenarios
3. Scroll to see full responses
4. **Expected**:
   - Groq responses wrap properly
   - Recommendation cards stack vertically
   - No horizontal scroll
   - Buttons accessible
   - Touch interactions work

**Result**: ✅ PASS / ❌ FAIL

---

### Test 14: Tablet (768px width)
**Setup**: Valid API key, tablet viewport
**Steps**:
1. Set viewport to 768px
2. Test chat with longer responses
3. **Expected**:
   - 2-column layout where applicable
   - Groq text readable
   - Cards in 2-column grid
   - Balanced spacing

**Result**: ✅ PASS / ❌ FAIL

---

### Test 15: Desktop (1920px width)
**Setup**: Valid API key, full desktop
**Steps**:
1. Full browser window
2. Test all features
3. **Expected**:
   - Optimal layout
   - Groq responses fully visible
   - 3-4 column card grid
   - Professional appearance

**Result**: ✅ PASS / ❌ FAIL

---

## 🔧 Technical Testing

### Test 16: Console Errors
**Setup**: Valid API key, DevTools open
**Steps**:
1. Send various messages
2. Watch Console tab
3. **Expected**:
   - No red error messages
   - No TypeScript errors
   - Groq success logs present
   - Warning for missing API key only if not configured

**Result**: ✅ PASS / ❌ FAIL

---

### Test 17: Network Requests
**Setup**: Valid API key, DevTools Network tab open
**Steps**:
1. Send message
2. Watch Network tab
3. **Expected**:
   - Single POST to api.groq.com
   - Request includes Bearer token
   - Response is valid JSON
   - Status 200 OK
   - Takes 1-2 seconds

**Result**: ✅ PASS / ❌ FAIL

---

### Test 18: Build Compilation
**Setup**: Project fresh clone
**Steps**:
```bash
npm install
npm run build
```
**Expected**:
   - Build completes successfully
   - 0 TypeScript errors
   - Warnings only about chunk size
   - Bundle includes groqAIService
   - Takes < 10 seconds

**Result**: ✅ PASS / ❌ FAIL

---

### Test 19: Without API Key (Offline Mode)
**Setup**: No .env file or empty key
**Steps**:
1. npm run dev
2. Chat normally
3. Send multiple messages
4. **Expected**:
   - Fast responses (100-300ms)
   - No API calls to Groq
   - Uses local logic only
   - Fully functional
   - No errors about missing key

**Result**: ✅ PASS / ❌ FAIL

---

## 🧪 Integration Testing

### Test 20: Complete User Journey
**Setup**: Valid API key
**Steps**:
1. Page loads → Chat with greeting
2. Click "Mulai Planner" → Planner starts
3. Answer 3 planner questions with Groq enhancement
4. Generate itinerary
5. Modify itinerary (Tambah Kuliner)
6. Search destination
7. Search hotel
8. Refresh page → All data persists
9. **Expected**:
   - All steps complete without errors
   - Groq enhances responses throughout
   - Smooth transitions
   - Data persists
   - No TypeScript or runtime errors

**Result**: ✅ PASS / ❌ FAIL

---

## 📋 Pre-Deployment Checklist

- [ ] All 20 test cases pass
- [ ] No console errors
- [ ] Network requests successful
- [ ] Responsive on mobile/tablet/desktop
- [ ] Fallback works without API key
- [ ] Build passes (0 errors)
- [ ] .env properly ignored by git
- [ ] Documentation complete
- [ ] API key security verified
- [ ] Production deployment plan confirmed

---

## 🚀 Deployment Steps

### Before Deployment:
1. ✅ Verify all tests pass
2. ✅ Check build output
3. ✅ Confirm .env in .gitignore
4. ✅ Document API key setup

### Production Setup:
1. Add `VITE_GROQ_API_KEY` to hosting env vars
2. Set `VITE_GROQ_MODEL=mixtral-8x7b-32768`
3. Deploy as usual
4. Verify in production that Groq works

### Post-Deployment:
1. Monitor console for errors
2. Check Groq API usage in console
3. Verify response times
4. Monitor user feedback

---

## 📊 Success Metrics

| Metric | Target | Result |
|--------|--------|--------|
| Groq Response Time | 1-2s | ✅ / ❌ |
| Local Fallback Time | <500ms | ✅ / ❌ |
| Uptime (Groq available) | >95% | ✅ / ❌ |
| Error Rate | <1% | ✅ / ❌ |
| User Satisfaction | >4.0/5 | ✅ / ❌ |

---

## 🎓 Quick Reference

### Commands:
```bash
# Start dev server
npm run dev

# Build production
npm run build

# Check for TypeScript errors
npm run build

# Create .env file
echo "VITE_GROQ_API_KEY=xxx" > .env
```

### File Locations:
- groqAIService.ts: `src/utils/groqAIService.ts`
- aiEngine enhancement: `src/utils/aiEngine.ts` (line ~385)
- Chat component: `src/pages/AITravelAssistant.tsx` (line ~284)
- Setup guide: `GROQ_SETUP_GUIDE.md`
- Implementation: `GROQ_IMPLEMENTATION_SUMMARY.md`

### Debugging:
```javascript
// In browser console
import groqAIService from '/src/utils/groqAIService.ts'
console.log(groqAIService.isConfigured()) // true/false
```

---

**Document Version**: 1.0  
**Last Updated**: 2026-08-30  
**Status**: Ready for Testing
