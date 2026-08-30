import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const {
      message,
      language = 'id',
      conversationHistory = [],
      context,
      model = 'llama-3.1-8b-instant'
    } = req.body || {};

    const apiKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'Groq API key not configured on the server.'
      });
    }

    const systemPrompt = language === 'id'
      ? 'Anda adalah asisten perjalanan AI untuk Sumatra Barat. Berikan jawaban yang natural, informatif, dan helpful.'
      : 'You are an AI travel assistant for West Sumatra. Give natural, informative, and helpful answers.';

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: message || '' }
    ];

    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 1024,
        temperature: 0.7,
        top_p: 0.9
      })
    });

    if (!groqResponse.ok) {
      const errorBody = await groqResponse.json().catch(() => ({}));
      return res.status(502).json({
        error: errorBody.error?.message || 'Groq upstream error.'
      });
    }

    const data = await groqResponse.json();
    const text = data.choices?.[0]?.message?.content || '';

    return res.status(200).json({
      text,
      isFromGroq: true
    });
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Unknown server error'
    });
  }
}
