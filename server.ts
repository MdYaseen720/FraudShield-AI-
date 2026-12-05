import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AIProviderError, createAIProvider } from './server/ai/provider.ts';
import {
  validateAnalyzeRequest,
  validateChatRequest,
  validateSpeakRequest,
} from './server/ai/validation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Lightweight in-memory rate limiter (no user content stored)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

const BASIC_SAFETY_FALLBACK = [
  'End any threatening phone or video call immediately.',
  'Never transfer money for "account verification" or "bail".',
  'Never share OTPs, Aadhaar numbers, passwords, or banking details.',
  'Call India\'s Cyber Fraud Helpline 1930 or report at https://cybercrime.gov.in/.',
];

async function startServer() {
  const app = express();
  const aiProvider = createAIProvider();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '8mb' }));

  // Basic security headers compatible with iframe preview
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req, res) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY' &&
        process.env.GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY'
    );
    res.json({
      status: 'ok',
      provider: aiProvider.name,
      aiConfigured: hasKey,
    });
  });

  app.post('/api/analyze', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many requests. Please wait a minute and try again.',
        basicSafetySteps: BASIC_SAFETY_FALLBACK,
      });
      return;
    }

    const validation = validateAnalyzeRequest(req.body);
    if (!validation.ok || !validation.data) {
      res.status(400).json({
        error: validation.error || 'Invalid input.',
        basicSafetySteps: BASIC_SAFETY_FALLBACK,
      });
      return;
    }

    try {
      const result = await aiProvider.analyzeScam(validation.data);
      res.json(result);
    } catch (error) {
      if (error instanceof AIProviderError) {
        console.error('[FraudShield AI] Analyze error:', error.message);
        res.status(error.statusCode).json({
          error: error.userMessage,
          basicSafetySteps: BASIC_SAFETY_FALLBACK,
        });
        return;
      }
      console.error('[FraudShield AI] Unexpected analyze error:', error);
      res.status(500).json({
        error:
          'An unexpected error occurred while analyzing. Please treat suspicious messages cautiously and follow the basic safety steps below.',
        basicSafetySteps: BASIC_SAFETY_FALLBACK,
      });
    }
  });

  app.post('/api/chat', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many messages sent quickly. Please pause a moment before retrying.',
        basicSafetySteps: BASIC_SAFETY_FALLBACK,
      });
      return;
    }

    const validation = validateChatRequest(req.body);
    if (!validation.ok || !validation.data) {
      res.status(400).json({
        error: validation.error || 'Please type a valid question.',
        basicSafetySteps: BASIC_SAFETY_FALLBACK,
      });
      return;
    }

    try {
      const reply = await aiProvider.chatSafetyAssistant(validation.data);
      res.json({ reply });
    } catch (error) {
      if (error instanceof AIProviderError) {
        console.error('[FraudShield AI] Chat error:', error.message);
        res.status(error.statusCode).json({
          error: error.userMessage,
          basicSafetySteps: BASIC_SAFETY_FALLBACK,
        });
        return;
      }
      console.error('[FraudShield AI] Unexpected chat error:', error);
      res.status(500).json({
        error:
          'The Safety Assistant is temporarily unavailable. If you feel pressured on a call, hang up immediately and call 1930.',
        basicSafetySteps: BASIC_SAFETY_FALLBACK,
      });
    }
  });

  app.post('/api/speak', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many voice requests. Please pause a moment and try again.',
      });
      return;
    }

    const validation = validateSpeakRequest(req.body);
    if (!validation.ok || !validation.data) {
      res.status(400).json({
        error: validation.error || 'Invalid speech request.',
      });
      return;
    }

    try {
      const audio = await aiProvider.synthesizeSpeech(validation.data);
      res.json(audio);
    } catch (error) {
      if (error instanceof AIProviderError) {
        console.error('[Dhokha Shield AI] Speak error:', error.message);
        res.status(error.statusCode).json({
          error: error.userMessage,
        });
        return;
      }
      console.error('[Dhokha Shield AI] Unexpected speak error:', error);
      res.status(500).json({
        error: 'Voice generation is temporarily unavailable.',
      });
    }
  });

  // Handle oversized JSON payloads cleanly
  app.use(
    (
      err: Error & { type?: string },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (err && err.type === 'entity.too.large') {
        res.status(413).json({
          error: 'The uploaded screenshot is too large. Please choose an image under 5 MB.',
          basicSafetySteps: BASIC_SAFETY_FALLBACK,
        });
        return;
      }
      next(err);
    }
  );

  const mountStaticDist = () => {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  };

  if (!IS_PRODUCTION) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch {
      mountStaticDist();
    }
  } else {
    mountStaticDist();
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dhokha Shield AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FraudShield AI server:', err);
  process.exit(1);
});
