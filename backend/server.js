import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { Resend } from 'resend';
import { getPublishedJobs } from './jobsFeed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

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

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.length === 0 ||
        allowedOrigins.includes(origin) ||
        origin.endsWith('.trycloudflare.com')
      ) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
  })
);
app.use(express.json());

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_BYTES },
  fileFilter(_req, file, cb) {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      cb(new Error('Only PDF, DOC, and DOCX files are allowed.'));
      return;
    }
    cb(null, true);
  },
});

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

app.post('/api/enquiry', upload.single('resume'), async (req, res) => {
  try {
    const body = req.body || {};
    const lookingFor = String(body.lookingFor || '').trim();
    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim();
    const mobile = String(body.mobile || '').trim();
    const companyOrRole = String(body.companyOrRole || '').trim();
    const subject = String(body.subject || '').trim();
    const details = String(body.details || '').trim();

    if (!lookingFor || !fullName || !email || !mobile || !subject) {
      return res.status(400).json({
        ok: false,
        error: 'Please complete all required fields before submitting.',
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide a valid email address.',
      });
    }

    const lookingForLabel = LOOKING_FOR_LABELS[lookingFor] || lookingFor;
    const attachmentName = req.file ? req.file.originalname : '';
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
            filename: req.file.originalname,
            content: req.file.buffer,
          },
        ]
      : undefined;

    const ownerResult = await resend.emails.send({
      from: RESEND_FROM,
      to: [OWNER_EMAIL],
      replyTo: email,
      subject: `[Sichara] ${lookingForLabel}: ${subject}`,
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
      subject: `Sichara: We received your enquiry — ${subject}`,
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
      error: err.message || 'Unexpected error processing your enquiry.',
    });
  }
});

app.post('/api/candidate-resume', upload.single('resume'), async (req, res) => {
  try {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const experience = String(body.experience || '').trim();
    const skills = String(body.skills || '').trim();
    const preferredJobType = String(body.preferredJobType || '').trim();
    const preferredLocation = String(body.preferredLocation || '').trim();
    const noticePeriod = String(body.noticePeriod || '').trim();
    const consent = body.consent === 'true' || body.consent === true;
    const jobId = String(body.jobId || '').trim();
    const jobTitle = String(body.jobTitle || '').trim();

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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide a valid email address.',
      });
    }

    if (!req.file) {
      return res.status(400).json({
        ok: false,
        error: 'Please attach your resume (PDF or DOCX, max 5 MB).',
      });
    }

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
      attachmentName: req.file.originalname,
    };

    const ownerSubject = jobTitle
      ? `[Sichara Job Application] ${jobTitle} — ${name}`
      : `[Sichara Candidate Resume] ${name} (${preferredJobType}, ${preferredLocation})`;

    const ownerResult = await resend.emails.send({
      from: RESEND_FROM,
      to: [OWNER_EMAIL],
      replyTo: email,
      subject: ownerSubject,
      html: buildCandidateOwnerEmailHtml(fields),
      attachments: [
        {
          filename: req.file.originalname,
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
      subject: jobTitle
        ? `Sichara: Application received — ${jobTitle}`
        : 'Sichara: Resume received',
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
      error: err.message || 'Unexpected error submitting your resume.',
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
  return res.status(400).json({ ok: false, error: err.message || 'Invalid request.' });
});

app.listen(PORT, () => {
  console.log(`Sichara backend listening on http://localhost:${PORT}`);
});
