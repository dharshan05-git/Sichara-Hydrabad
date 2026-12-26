import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import { Resend } from 'resend';
import { getPublishedJobs } from './jobsFeed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 5000;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const OWNER_EMAIL = process.env.OWNER_EMAIL || 'ninesitedevelopers@gmail.com';
const RESEND_FROM = process.env.RESEND_FROM || 'Sichara <onboarding@resend.dev>';

if (!RESEND_API_KEY) {
  console.error('Missing RESEND_API_KEY in backend/.env');
  process.exit(1);
}

const resend = new Resend(RESEND_API_KEY);
const app = express();

// Trust Hostinger / reverse-proxy headers for accurate IP rate limiting & HTTPS checks
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(compression());

// Enforce HTTPS in production behind reverse proxy
if (isProd) {
  app.use((req, res, next) => {
    if (req.path === '/api/health') return next();
    const proto = req.headers['x-forwarded-proto'];
    if (proto && proto !== 'https') {
      return res.redirect(301, `https://${req.headers.host}${req.originalUrl}`);
    }
    return next();
  });
}

// Security headers (CSP, HSTS, X-Frame-Options, etc.)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:'],
        frameSrc: ['https://maps.google.com', 'https://www.google.com'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        frameAncestors: ["'none'"],
      },
    },
    hsts: isProd ? { maxAge: 31536000, includeSubDomains: true } : false,
  })
);

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, true);
        return;
      }
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      if (!isProd && (allowedOrigins.length === 0 || origin.endsWith('.trycloudflare.com'))) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
  })
);

// Explicit request body size limit
app.use(express.json({ limit: '32kb' }));

// Global API rate limiter & strict form submission rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Too many requests. Please try again shortly.' },
});

const formSubmitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Too many submissions from this network. Please wait 15 minutes and try again.' },
});

app.use('/api', apiLimiter);

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_BYTES,
    files: 1,
    fields: 20,
    fieldSize: 16 * 1024,
  },
  fileFilter(_req, file, cb) {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new Error('Only PDF, DOC, and DOCX files are allowed.'));
      return;
    }
    cb(null, true);
  },
});

function hasValidFileMagicBytes(file) {
  if (!file || !file.buffer || file.buffer.length < 4) return false;
  const ext = path.extname(file.originalname || '').toLowerCase();
  const buf = file.buffer;

  if (ext === '.pdf') {
    return buf.subarray(0, 5).toString('ascii') === '%PDF-';
  }
  if (ext === '.docx') {
    // ZIP/OOXML magic bytes: PK\x03\x04
    return buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  }
  if (ext === '.doc') {
    // Legacy OLE2 Compound Document magic bytes
    return (
      buf.length >= 8 &&
      buf[0] === 0xd0 &&
      buf[1] === 0xcf &&
      buf[2] === 0x11 &&
      buf[3] === 0xe0 &&
      buf[4] === 0xa1 &&
      buf[5] === 0xb1 &&
      buf[6] === 0x1a &&
      buf[7] === 0xe1
    );
  }
  return false;
}

function sanitizeFilename(name) {
  const base = path.basename(String(name || 'resume')).replace(/[^a-zA-Z0-9._-]/g, '_');
  return base.slice(0, 100) || 'resume.pdf';
}

function sanitizeSingleLine(value, maxLen = 150) {
  return String(value || '')
    .replace(/[\r\n\t\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiline(value, maxLen = 2000) {
  return String(value || '')
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email) {
  return Boolean(email) && email.length <= 150 && /^[^\s@<>()[\]\\,;:\s"]+@[^\s@<>()[\]\\,;:\s"]+\.[^\s@<>()[\]\\,;:\s"]+$/.test(email);
}

function isValidPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

const LOOKING_FOR_LABELS = {
  hiring: 'Hiring Talent (Permanent, Temporary, or Contract)',
  job: 'Finding a Job / Submitting Resume',
  scale: 'Scale or Project-Based Staffing',
  partner: 'Partnering with Sichara',
};

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildRowsHtml(rows) {
  return rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #dbede2;font-weight:600;color:#0b2e1a;width:190px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #dbede2;color:#24303c;white-space:pre-line;">${escapeHtml(val)}</td>
        </tr>
      `
    )
    .join('');
}

function buildOwnerEmailHtml(fields) {
  const rows = [
    ['Looking For', fields.lookingForLabel],
    ['Full Name', fields.fullName],
    ['Email ID', fields.email],
    ['Mobile Number', fields.mobile],
    [fields.lookingFor === 'job' ? 'Current / Target Role' : 'Company Name', fields.companyOrRole || '—'],
    ['Subject', fields.subject],
    ['Additional Notes', fields.details || '—'],
    ['Attachment', fields.attachmentName || 'None'],
  ];

  return `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #dbede2;border-radius:8px;overflow:hidden;">
      <div style="background:#0b2e1a;color:#ffffff;padding:20px 24px;">
        <p style="margin:0;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#79ba36;font-weight:700;">SICHARA WEBSITE ENQUIRY</p>
        <h1 style="margin:6px 0 0;font-size:20px;">${escapeHtml(fields.subject)}</h1>
      </div>
      <div style="padding:20px 24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${buildRowsHtml(rows)}</table>
      </div>
    </div>
  `;
}

function buildReceiverEmailHtml(fields) {
  const isJobSeeker = fields.lookingFor === 'job';
  const greeting = isJobSeeker
    ? 'Thank you for sharing your profile with Sichara. Our recruitment coordinators have received your details and will reach out if there is a strong match—there are never any fees for job seekers.'
    : 'Thank you for contacting Sichara. Our staffing team has received your enquiry and will reach out within one business day.';

  return `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #dbede2;border-radius:8px;overflow:hidden;">
      <div style="background:#0f7234;color:#ffffff;padding:20px 24px;">
        <p style="margin:0;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#dbede2;font-weight:700;">SICHARA | RECRUITMENT &amp; STAFFING</p>
        <h1 style="margin:6px 0 0;font-size:20px;">We received your enquiry</h1>
      </div>
      <div style="padding:24px;background:#ffffff;color:#0b2e1a;font-size:15px;line-height:1.6;">
        <p style="margin:0 0 12px;">Hi ${escapeHtml(fields.fullName)},</p>
        <p style="margin:0 0 16px;">${escapeHtml(greeting)}</p>
        <div style="background:#eff7f2;border-left:4px solid #138d40;padding:12px 16px;border-radius:4px;font-size:14px;">
          <p style="margin:0 0 4px;"><strong>Category:</strong> ${escapeHtml(fields.lookingForLabel)}</p>
          <p style="margin:0 0 4px;"><strong>Subject:</strong> ${escapeHtml(fields.subject)}</p>
          <p style="margin:0;"><strong>Mobile:</strong> ${escapeHtml(fields.mobile)}</p>
        </div>
        <p style="margin:20px 0 0;font-size:13px;color:#4a5a50;">Best regards,<br/>Sichara Team</p>
      </div>
    </div>
  `;
}

function buildCandidateOwnerEmailHtml(fields) {
  const rows = [
    ...(fields.jobTitle ? [['Applying For Role', `${fields.jobTitle} (${fields.jobId || 'N/A'})`]] : [['Submission Type', 'General Candidate Resume']]),
    ['Candidate Name', fields.name],
    ['Email', fields.email],
    ['Phone', fields.phone],
    ['Experience', fields.experience],
    ['Key Skills', fields.skills],
    ['Preferred Job Type', fields.preferredJobType],
    ['Preferred Location', fields.preferredLocation],
    ['Notice Period', fields.noticePeriod],
    ['Candidate Consent', fields.consent ? 'Confirmed' : 'No'],
    ['Resume Attached', fields.attachmentName || 'None'],
  ];

  return `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #dbede2;border-radius:8px;overflow:hidden;">
      <div style="background:#0b2e1a;color:#ffffff;padding:20px 24px;">
        <p style="margin:0;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#79ba36;font-weight:700;">SICHARA CANDIDATE PROFILE</p>
        <h1 style="margin:6px 0 0;font-size:20px;">${escapeHtml(fields.jobTitle ? `Application: ${fields.jobTitle}` : `Resume: ${fields.name}`)}</h1>
      </div>
      <div style="padding:20px 24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${buildRowsHtml(rows)}</table>
      </div>
    </div>
  `;
}

function buildCandidateConfirmationHtml(fields) {
  const heading = fields.jobTitle
    ? `Application received for ${fields.jobTitle}`
    : 'Your resume has been received';

  return `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #dbede2;border-radius:8px;overflow:hidden;">
      <div style="background:#0f7234;color:#ffffff;padding:20px 24px;">
        <p style="margin:0;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#dbede2;font-weight:700;">SICHARA | CANDIDATE SUPPORT</p>
        <h1 style="margin:6px 0 0;font-size:20px;">${escapeHtml(heading)}</h1>
      </div>
      <div style="padding:24px;background:#ffffff;color:#0b2e1a;font-size:15px;line-height:1.6;">
        <p style="margin:0 0 12px;">Hi ${escapeHtml(fields.name)},</p>
        <p style="margin:0 0 16px;">
          Thank you for sharing your profile with Sichara. Our recruitment team will review your experience and reach out when there is a suitable match. Remember: Sichara never charges job seekers any fee.
        </p>
        <div style="background:#eff7f2;border-left:4px solid #138d40;padding:12px 16px;border-radius:4px;font-size:14px;">
          ${fields.jobTitle ? `<p style="margin:0 0 4px;"><strong>Role:</strong> ${escapeHtml(fields.jobTitle)}</p>` : ''}
          <p style="margin:0 0 4px;"><strong>Preferred Job Type:</strong> ${escapeHtml(fields.preferredJobType)}</p>
          <p style="margin:0 0 4px;"><strong>Preferred Location:</strong> ${escapeHtml(fields.preferredLocation)}</p>
          <p style="margin:0;"><strong>Resume File:</strong> ${escapeHtml(fields.attachmentName || 'Not attached')}</p>
        </div>
        <p style="margin:20px 0 0;font-size:13px;color:#4a5a50;">Best regards,<br/>Sichara Recruitment Team</p>
      </div>
    </div>
  `;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'sichara-enquiry-backend' });
});

app.get('/api/jobs', async (_req, res) => {
  try {
    const result = await getPublishedJobs();
    return res.json({
      ok: true,
      source: result.source,
      cachedAt: result.cachedAt,
      jobs: result.jobs,
    });
  } catch (err) {
    console.error('Jobs feed error:', err);
    return res.status(500).json({ ok: false, error: 'Unable to load job listings.' });
  }
});

app.post('/api/enquiry', formSubmitLimiter, upload.single('resume'), async (req, res) => {
  try {
    const body = req.body || {};

    // Honeypot bot check: hidden field must remain empty
    if (String(body.website || '').trim() !== '') {
      return res.status(400).json({ ok: false, error: 'Invalid submission.' });
    }

    const lookingFor = sanitizeSingleLine(body.lookingFor, 30);
    const fullName = sanitizeSingleLine(body.fullName, 100);
    const email = sanitizeSingleLine(body.email, 150);
    const mobile = sanitizeSingleLine(body.mobile, 25);
    const companyOrRole = sanitizeSingleLine(body.companyOrRole, 120);
    const subject = sanitizeSingleLine(body.subject, 150);
    const details = sanitizeMultiline(body.details, 2000);

    if (!Object.prototype.hasOwnProperty.call(LOOKING_FOR_LABELS, lookingFor)) {
      return res.status(400).json({ ok: false, error: 'Please select a valid enquiry category.' });
    }

    if (!fullName || !email || !mobile || !subject) {
      return res.status(400).json({
        ok: false,
        error: 'Please complete all required fields before submitting.',
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide a valid email address.',
      });
    }

    if (!isValidPhone(mobile)) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide a valid 10–15 digit phone number.',
      });
    }

    if (req.file && !hasValidFileMagicBytes(req.file)) {
      return res.status(400).json({
        ok: false,
        error: 'Uploaded file does not match a valid PDF, DOC, or DOCX document.',
      });
    }

    const lookingForLabel = LOOKING_FOR_LABELS[lookingFor];
    const attachmentName = req.file ? sanitizeFilename(req.file.originalname) : '';
    const fields = {
      lookingFor,
      lookingForLabel,
      fullName,
      email,
      mobile,
      companyOrRole,
      subject,
      details,
      attachmentName,
    };

    const attachments = req.file
      ? [
          {
            filename: attachmentName,
            content: req.file.buffer,
          },
        ]
      : undefined;

    const ownerResult = await resend.emails.send({
      from: RESEND_FROM,
      to: [OWNER_EMAIL],
      replyTo: email,
      subject: sanitizeSingleLine(`[Sichara] ${lookingForLabel}: ${subject}`, 180),
      html: buildOwnerEmailHtml(fields),
      attachments,
    });

    if (ownerResult.error) {
      console.error('Resend owner email error:', ownerResult.error);
      return res.status(502).json({
        ok: false,
        error: 'Could not deliver your enquiry at the moment. Please try again shortly.',
      });
    }

    let receiverDelivered = false;
    let receiverNote = '';

    const receiverResult = await resend.emails.send({
      from: RESEND_FROM,
      to: [email],
      replyTo: OWNER_EMAIL,
      subject: sanitizeSingleLine(`Sichara: We received your enquiry — ${subject}`, 180),
      html: buildReceiverEmailHtml(fields),
    });

    if (receiverResult.error) {
      console.warn('Resend receiver email warning:', receiverResult.error.message || receiverResult.error);
      receiverNote =
        'Your enquiry was delivered to our team. Confirmation to external emails requires a verified sender domain in Resend.';
    } else {
      receiverDelivered = true;
    }

    return res.status(200).json({
      ok: true,
      ownerDelivered: true,
      receiverDelivered,
      receiverNote,
    });
  } catch (err) {
    console.error('Enquiry endpoint error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Unexpected error processing your enquiry. Please try again.',
    });
  }
});

app.post('/api/candidate-resume', formSubmitLimiter, upload.single('resume'), async (req, res) => {
  try {
    const body = req.body || {};

    // Honeypot bot check: hidden field must remain empty
    if (String(body.website || '').trim() !== '') {
      return res.status(400).json({ ok: false, error: 'Invalid submission.' });
    }

    const name = sanitizeSingleLine(body.name, 100);
    const email = sanitizeSingleLine(body.email, 150);
    const phone = sanitizeSingleLine(body.phone, 25);
    const experience = sanitizeSingleLine(body.experience, 60);
    const skills = sanitizeMultiline(body.skills, 500);
    const preferredJobType = sanitizeSingleLine(body.preferredJobType, 40);
    const preferredLocation = sanitizeSingleLine(body.preferredLocation, 100);
    const noticePeriod = sanitizeSingleLine(body.noticePeriod, 50);
    const consent = body.consent === 'true' || body.consent === true;
    const jobId = sanitizeSingleLine(body.jobId, 40);
    const jobTitle = sanitizeSingleLine(body.jobTitle, 140);

    if (
      !name ||
      !email ||
      !phone ||
      !experience ||
      !skills ||
      !preferredJobType ||
      !preferredLocation ||
      !noticePeriod ||
      !consent
    ) {
      return res.status(400).json({
        ok: false,
        error: 'Please fill in all required fields and confirm consent.',
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide a valid email address.',
      });
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide a valid 10–15 digit phone number.',
      });
    }

    if (!req.file || !hasValidFileMagicBytes(req.file)) {
      return res.status(400).json({
        ok: false,
        error: 'Please attach a valid PDF, DOC, or DOCX resume (max 5 MB).',
      });
    }

    const attachmentName = sanitizeFilename(req.file.originalname);
    const fields = {
      name,
      email,
      phone,
      experience,
      skills,
      preferredJobType,
      preferredLocation,
      noticePeriod,
      consent,
      jobId,
      jobTitle,
      attachmentName,
    };

    const ownerSubject = sanitizeSingleLine(
      jobTitle
        ? `[Sichara Job Application] ${jobTitle} — ${name}`
        : `[Sichara Candidate Resume] ${name} (${preferredJobType}, ${preferredLocation})`,
      180
    );

    const ownerResult = await resend.emails.send({
      from: RESEND_FROM,
      to: [OWNER_EMAIL],
      replyTo: email,
      subject: ownerSubject,
      html: buildCandidateOwnerEmailHtml(fields),
      attachments: [
        {
          filename: attachmentName,
          content: req.file.buffer,
        },
      ],
    });

    if (ownerResult.error) {
      console.error('Resend candidate owner email error:', ownerResult.error);
      return res.status(502).json({
        ok: false,
        error: 'Could not deliver your application right now. Please try again shortly.',
      });
    }

    let receiverDelivered = false;
    let receiverNote = '';

    const receiverResult = await resend.emails.send({
      from: RESEND_FROM,
      to: [email],
      replyTo: OWNER_EMAIL,
      subject: sanitizeSingleLine(
        jobTitle ? `Sichara: Application received — ${jobTitle}` : 'Sichara: Resume received',
        180
      ),
      html: buildCandidateConfirmationHtml(fields),
    });

    if (receiverResult.error) {
      console.warn('Resend candidate confirmation warning:', receiverResult.error.message || receiverResult.error);
      receiverNote =
        'Your resume was delivered to our recruitment team. Confirmation to external emails requires a verified sender domain in Resend.';
    } else {
      receiverDelivered = true;
    }

    return res.status(200).json({
      ok: true,
      ownerDelivered: true,
      receiverDelivered,
      receiverNote,
    });
  } catch (err) {
    console.error('Candidate resume endpoint error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Unexpected error submitting your resume. Please try again.',
    });
  }
});

app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, error: 'API route not found.' });
});

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ ok: false, error: 'Uploaded file must be under 5 MB.' });
  }
  if (err && err.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ ok: false, error: 'Origin not allowed.' });
  }
  if (err && err.message === 'Only PDF, DOC, and DOCX files are allowed.') {
    return res.status(400).json({ ok: false, error: err.message });
  }
  return res.status(400).json({ ok: false, error: 'Invalid request.' });
});

app.listen(PORT, () => {
  console.log(`Sichara backend listening on http://localhost:${PORT}`);
});
