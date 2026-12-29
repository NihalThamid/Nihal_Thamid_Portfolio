import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface InquiryPayload {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  projectType?: unknown;
  budget?: unknown;
  description?: unknown;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  // Keep API routes out of search engine indexes
  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  // Explicit UTF-8 plain text headers for GEO/AI crawler discovery files
  app.use(['/llms.txt', '/llms-full.txt', '/humans.txt', '/robots.txt'], (_req, res, next) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('X-Robots-Tag', 'all');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      inquiryDeliveryConfigured: Boolean(
        process.env.RESEND_API_KEY || process.env.INQUIRY_WEBHOOK_URL,
      ),
    });
  });

  app.post('/api/inquiry', async (req, res) => {
    const body = (req.body || {}) as InquiryPayload;
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160);
    const company = sanitizeText(body.company, 140);
    const projectType = sanitizeText(body.projectType, 120);
    const budget = sanitizeText(body.budget, 120);
    const description = sanitizeText(body.description, 3000);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = 'Please enter your full name.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (!projectType) fieldErrors.projectType = 'Please select a project type.';
    if (!budget) fieldErrors.budget = 'Please select a budget range.';
    if (description.length < 20) {
      fieldErrors.description = 'Please share at least 20 characters about your project.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields before sending.',
        fieldErrors,
      });
      return;
    }

    const submittedAt = new Date().toISOString();
    const record = { name, email, company, projectType, budget, description, submittedAt };

    const resendKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    const toEmail = process.env.INQUIRY_TO_EMAIL || 'hnihalthamid@gmail.com';
    const fromEmail = process.env.INQUIRY_FROM_EMAIL || 'portfolio@nihalthamid.com';

    // Option 1: Generic Webhook (e.g. n8n, Make, Zapier)
    if (webhookUrl) {
      try {
        const parsed = new URL(webhookUrl);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          throw new Error('Invalid webhook protocol');
        }
        const upstream = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'nihalthamid.com',
            ...record,
          }),
        });
        if (!upstream.ok) {
          throw new Error(`Webhook returned ${upstream.status}`);
        }
        res.json({
          ok: true,
          channel: 'webhook',
          message: 'Your inquiry has been delivered successfully. I will respond shortly.',
        });
        return;
      } catch (err) {
        console.error('Inquiry webhook delivery failed:', err);
        res.status(502).json({
          ok: false,
          error:
            'Could not reach the configured inquiry endpoint right now. Please email hnihalthamid@gmail.com directly.',
        });
        return;
      }
    }

    // Option 2: Resend Email API
    if (resendKey) {
      try {
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            reply_to: email,
            subject: `Project Inquiry: ${projectType} — ${name}`,
            text: [
              `Name: ${name}`,
              `Email: ${email}`,
              `Company: ${company || 'Not specified'}`,
              `Project Type: ${projectType}`,
              `Budget Range: ${budget}`,
              `Submitted: ${submittedAt}`,
              '',
              'Project Description:',
              description,
            ].join('\n'),
          }),
        });
        if (!emailResponse.ok) {
          throw new Error(`Resend returned ${emailResponse.status}`);
        }
        res.json({
          ok: true,
          channel: 'email',
          message: 'Your message has been sent to Nihal Thamid. Thank you for reaching out.',
        });
        return;
      } catch (err) {
        console.error('Inquiry email delivery failed:', err);
        res.status(502).json({
          ok: false,
          error:
            'Email delivery encountered an issue on the server. Please email hnihalthamid@gmail.com directly.',
        });
        return;
      }
    }

    // Honest response when no backend mail/webhook provider is configured
    res.status(503).json({
      ok: false,
      code: 'DELIVERY_NOT_CONFIGURED',
      error:
        'Live form delivery is not yet connected on this server (set RESEND_API_KEY or INQUIRY_WEBHOOK_URL). Your details have been validated — please send them directly via email.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use('/Nihal_Thamid_Portfolio', express.static(distPath));
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nihal Thamid portfolio running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
