import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// Allow the Capacitor WebView and explicitly configured web frontends to call this API.
// Keep the allow-list narrow; never enable wildcard CORS for a secret-bearing AI endpoint.
const allowedOrigins = new Set([
  'capacitor://localhost',
  'http://localhost',
  'https://localhost',
  'http://localhost:5173',
  ...(process.env.APP_ORIGIN || '').split(',').map((origin) => origin.trim()).filter(Boolean),
]);
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(origin && allowedOrigins.has(origin) ? 204 : 403);
  next();
});
app.use(express.json({ limit: '1mb' }));

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Studio Bot Multi-Turn AI Chat Endpoint
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { message, history = [], activeFileName, activeFileContent } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!ai) {
      return res.status(503).json({
        error: 'Studio Bot is not configured. Set GEMINI_API_KEY on the backend server.'
      });
    }
    if (!Array.isArray(history)) {
      return res.status(400).json({ error: 'History must be an array' });
    }
    if (message.length > 20000 || history.length > 20 || history.some((item: any) =>
      !item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string' || item.content.length > 20000
    )) {
      return res.status(400).json({ error: 'Message or conversation history is invalid or too large' });
    }

    // Build conversation contents
    const systemPrompt = `You are Studio Bot, the official AI developer companion in Android Studio. You are an expert Android software engineer specializing in Kotlin, Jetpack Compose, Material 3, Android Architecture Components (ViewModel, StateFlow, Room), AndroidManifest, Gradle Kotlin DSL, and NDK C++.

Context:
Currently open file: ${activeFileName || 'None'}
File content snippet:
${activeFileContent ? activeFileContent.substring(0, 800) : 'None'}

Provide concise, highly accurate, production-grade Android code, explain errors directly, and wrap all code snippets in markdown code blocks with language identifiers (e.g. \`\`\`kotlin, \`\`\`xml, \`\`\`kts).`;

    // Format chat history
    const formattedContents = [
      ...history.map((h: { role: string; content: string }) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }],
      })),
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedContents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const replyText = response.text || 'I could not generate a response. Please try again.';
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error('Error generating Studio Bot response:', error);
    res.status(502).json({
      error: error.message || 'Failed to generate response from Gemini API',
      reply: 'An error occurred while contacting Studio Bot. Please try again in a moment.'
    });
  }
});

// Dev server with Vite middleware or production static files
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true, port: PORT },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Android Studio Server running on port ${PORT}`);
  });
}

startServer();
