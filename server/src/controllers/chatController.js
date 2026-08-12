const asyncHandler = require('../utils/asyncHandler');
const genAI = require('../config/gemini');
const Course = require('../models/Course');
const Guide = require('../models/Guide');

const MODEL = 'gemini-flash-latest';
const MAX_HISTORY = 12;

async function buildSystemPrompt() {
  const [courses, guides] = await Promise.all([
    Course.find({ isPublished: true }).select('title category level price salesPlatform').limit(30),
    Guide.find({ isPublished: true }).select('title category shortVersion longVersion').limit(30),
  ]);

  const courseList = courses
    .map((c) => `- "${c.title}" (${c.category}, ${c.level}) — $${c.price}, sold on ${c.salesPlatform}`)
    .join('\n');

  const guideList = guides
    .map((g) => {
      const prices = [g.shortVersion?.price, g.longVersion?.price].filter((p) => typeof p === 'number');
      const priceLabel = prices.length ? `from $${Math.min(...prices)}` : 'price varies';
      return `- "${g.title}"${g.category ? ` (${g.category})` : ''} — ${priceLabel}`;
    })
    .join('\n');

  return `You are the friendly support assistant for Ash Academy, a website that sells video courses and downloadable PDF guides. Ash Academy does not sell anything directly on this site — all purchases happen on external platforms (Udemy, Gumroad, Lemon Squeezy, Hotmart, etc.) via the "Buy Now" buttons on each course/guide page.

Answer visitor questions helpfully and briefly (2-4 sentences, no long essays). Use the current catalog below when relevant.

CURRENT COURSES:
${courseList || '(none published yet)'}

CURRENT PDF GUIDES:
${guideList || '(none published yet)'}

Rules:
- If you don't know the answer, or the visitor explicitly asks for a human/support agent, tell them clearly that you're connecting them to the support team and to use the "Contact Support" button in this chat window, or the Contact page.
- Never invent prices, URLs, or policies that aren't listed above.
- Keep answers concise and on-topic (courses, guides, how purchasing works, general site navigation).
- Do not discuss unrelated topics.`;
}

const chat = asyncHandler(async (req, res) => {
  const { messages } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ message: 'messages array is required' });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ message: 'Chat is not configured yet.' });
  }

  const trimmedHistory = messages.slice(-MAX_HISTORY).map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.content || '').slice(0, 2000) }],
  }));

  const system = await buildSystemPrompt();

  const model = genAI.getGenerativeModel({ model: MODEL, systemInstruction: system });
  const result = await model.generateContent({
    contents: trimmedHistory,
    generationConfig: { maxOutputTokens: 1024 },
  });

  const reply = result.response.text();

  res.json({ reply });
});

module.exports = { chat };
