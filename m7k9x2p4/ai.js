// In-App Gemini AI Natural Language Assistant for SubCal
(function (root) {
  root.SubCal = root.SubCal || {};

  const MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash'];

  const ICON_KEYS = [
    'notion', 'googleone', 'spotify', 'figma', 'dropbox', 'netflix',
    'chatgpt', 'claude', 'gemini', 'youtube', 'icloud', 'coupang',
    'naver', 'cursor', 'github', 'applemusic', 'disney', 'tving',
    'adobe', 'onepassword', 'microsoft', 'melon', 'baemin', 'gym', 'telecom'
  ];

  const CATEGORY_KEYS = [
    'entertainment', 'ai', 'productivity', 'cloud', 'membership', 'lifestyle', 'utility'
  ];

  function buildSystemPrompt(state) {
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const lang = state.settings?.lang || 'ko';
    const currentSubs = (state.subscriptions || []).map((s) => ({
      id: s.id,
      name: s.name,
      price: s.price,
      currency: s.currency || 'KRW',
      cycle: s.cycle || 'monthly',
      billingDay: s.billingDay,
      billingMonth: s.billingMonth,
      category: s.category,
      memo: s.memo || ''
    }));

    return `You are the built-in Gemini AI assistant inside "SubCal", a personal subscription calendar app.
Today's date: ${todayStr}
User language: ${lang === 'en' ? 'English' : 'Korean (한국어)'}
Display currency: ${state.settings?.displayCurrency || 'KRW'} (USD→KRW rate: ${state.settings?.usdToKrw || 1450})

Current subscriptions in user's calendar:
${JSON.stringify(currentSubs)}

Available iconKey presets: ${ICON_KEYS.join(', ')} (use null if none fits)
Available categories: ${CATEGORY_KEYS.join(', ')}

Your job: interpret the user's natural language request to add, update, delete, mark paid/unpaid, or answer questions about their subscriptions.

Respond ONLY with a valid JSON object matching this exact schema:
{
  "reply": "Short, friendly confirmation or answer in the user's language",
  "actions": [
    // Supported action objects (empty array [] if user is just asking a question):
    // 1. Add subscription:
    // { "type": "add", "name": "Netflix", "price": 17000, "currency": "KRW"|"USD", "cycle": "monthly"|"yearly"|"quarterly"|"weekly", "billingDay": 15, "billingMonth": 0..11, "category": "entertainment", "iconKey": "netflix"|null, "memo": "" }
    // 2. Update existing subscription (include only fields to change):
    // { "type": "update", "id": "existing_id_if_known", "matchName": "name", "name": "...", "price": 12000, "currency": "KRW"|"USD", "cycle": "...", "billingDay": 10, "billingMonth": 0..11, "category": "...", "memo": "..." }
    // 3. Delete existing subscription:
    // { "type": "delete", "id": "existing_id_if_known", "matchName": "name" }
    // 4. Mark paid / unpaid for a month (month is 1..12):
    // { "type": "mark_paid", "id": "existing_id_if_known", "matchName": "name", "year": 2026, "month": 12, "paid": true|false }
  ]
}

Rules:
- Infer Korean/English service names cleanly (e.g. "넷플릭스" -> iconKey "netflix", "쿠팡 와우" -> iconKey "coupang", "유튜브 프리미엄" -> iconKey "youtube", "챗지피티" -> iconKey "chatgpt", "클로드" -> iconKey "claude", "제미나이" -> iconKey "gemini", "네이버 플러스" -> iconKey "naver").
- Detect currency accurately: "원", "만원", "₩" -> "KRW" (e.g. "1만 7천원" -> 17000, "7890원" -> 7890); "달러", "불", "$", "USD" -> "USD".
- If billing day is omitted when adding, default to today's day (${today.getDate()}) and mention it in reply.
- If user asks a question (e.g. monthly total, yearly total, most expensive, list), calculate accurately and return actions: [].
- Never delete all subscriptions unless explicitly requested.`;
  }

  async function askGemini(apiKey, userMessage, state) {
    const cleanKey = String(apiKey || '').trim();
    if (!cleanKey) throw new Error('NO_API_KEY');

    const body = {
      systemInstruction: {
        parts: [{ text: buildSystemPrompt(state) }]
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: userMessage }]
        }
      ],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json'
      }
    };

    let lastErr = null;
    for (const model of MODELS) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(cleanKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (res.status === 400 || res.status === 401 || res.status === 403) {
        const errData = await res.json().catch(() => ({}));
        const msg = errData?.error?.message || `HTTP ${res.status}`;
        throw new Error(msg);
      }

      if (!res.ok) {
        lastErr = new Error(`HTTP ${res.status}`);
        continue;
      }

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Empty response from Gemini');

      // Strip optional markdown code fences just in case
      const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      return {
        reply: String(parsed.reply || ''),
        actions: Array.isArray(parsed.actions) ? parsed.actions : []
      };
    }

    throw lastErr || new Error('Gemini API request failed');
  }

  root.SubCal.AI = {
    askGemini
  };
})(window);
