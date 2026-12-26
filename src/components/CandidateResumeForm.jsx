import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Paperclip, ShieldCheck } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || '';
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

export default function CandidateResumeForm({ job = null }) {
  const initialState = {
    name: '',
    email: '',
    phone: '',
    experience: '',
    skills: '',
    preferredJobType: job?.type || 'Permanent',
    preferredLocation: job?.location || '',
    noticePeriod: '',
    consent: false,
    website: '',
  };

  const [values, setValues] = useState(initialState);
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitStatus, setSubmitStatus] = useState(null);

  function clearError(field) {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    clearError(name);
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0] || null;
    clearError('resume');
    if (!file) {
      setResumeFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: 'Please upload a PDF or Word (.doc, .docx) file.',
      }));
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: 'Resume file must be 5 MB or smaller.',
      }));
      return;
    }
    setResumeFile(file);
  }

  function validate(current) {
    const next = {};
    if (!current.name.trim()) next.name = 'Please enter your full name.';
    if (!current.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = current.phone.replace(/\D/g, '');
    if (!digits) {
      next.phone = 'Please enter your phone number.';
    } else if (digits.length < 10) {
      next.phone = 'Please enter at least 10 digits.';
    }
    if (!current.experience.trim()) next.experience = 'Please select or enter your experience.';
    if (!current.skills.trim()) next.skills = 'Please list your key skills.';
    if (!current.preferredLocation.trim()) next.preferredLocation = 'Please enter preferred location.';
    if (!current.noticePeriod.trim()) next.noticePeriod = 'Please select your notice period.';
    if (!resumeFile) next.resume = 'Please attach your resume (PDF or DOCX, max 5 MB).';
    if (!current.consent) next.consent = 'Please confirm consent so we can process your application.';
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('phone', values.phone.trim());
      formData.append('experience', values.experience.trim());
      formData.append('skills', values.skills.trim());
      formData.append('preferredJobType', values.preferredJobType);
      formData.append('preferredLocation', values.preferredLocation.trim());
      formData.append('noticePeriod', values.noticePeriod);
      formData.append('consent', String(values.consent));
      formData.append('website', values.website);
      if (job) {
        formData.append('jobId', job.id);
        formData.append('jobTitle', job.title);
      }
      formData.append('resume', resumeFile);

      const res = await fetch(`${API_BASE}/api/candidate-resume`, {
        method: 'POST',
        body: formData,
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload.ok) {
        throw new Error(
          payload.error || 'Could not submit your resume right now. Please ensure the backend server is running.'
        );
      }

      setSubmitStatus(payload);
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit resume. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitStatus) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-brand-mint bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-xl font-bold text-brand-forest">
              {job
                ? `Application submitted for ${job.title}`
                : `Thank you, ${values.name}. Your resume has been sent.`}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-brand-forest/80">
              Our recruitment team received your CV (<strong>{resumeFile?.name}</strong>) and will reach out to{' '}
              <strong>{values.email}</strong> or <strong>{values.phone}</strong>.
            </p>
            <p className="mt-2 text-xs text-brand-forest/70">
              {submitStatus.receiverDelivered
                ? `Confirmation email sent to ${values.email}.`
                : submitStatus.receiverNote || 'Delivered securely to our recruitment team.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setValues(initialState);
                setResumeFile(null);
                setSubmitStatus(null);
                setSubmitError('');
              }}
              className="mt-5 inline-flex items-center rounded-md border border-brand-deep px-5 py-2 font-heading text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-mint-soft"
            >
              Submit another profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    'mt-1.5 w-full rounded-md border border-brand-forest/20 bg-white px-3.5 py-2.5 text-base text-brand-forest placeholder:text-brand-forest/45 focus:border-brand-deep';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl box-surface p-5 shadow-soft backdrop-blur-sm sm:p-8"
    >
      {/* Honeypot anti-bot field (must stay empty) */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="cand-website">Website</label>
        <input
          id="cand-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>
      {job && (
        <div className="mb-6 rounded-lg border border-brand-mint bg-brand-mint-soft/70 px-4 py-3 text-sm text-brand-forest">
          <span className="font-semibold">Applying for: </span>
          <span>{job.title}</span>
          <span className="text-brand-forest/70"> Â· {job.location}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cand-name" className="block text-sm font-semibold text-brand-forest">
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="cand-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            placeholder="e.g. Rohan Kulkarni"
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cand-email" className="block text-sm font-semibold text-brand-forest">
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="cand-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            placeholder="name@email.com"
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cand-phone" className="block text-sm font-semibold text-brand-forest">
            Phone / WhatsApp <span className="text-red-700">*</span>
          </label>
          <input
            id="cand-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cand-exp" className="block text-sm font-semibold text-brand-forest">
            Total Experience <span className="text-red-700">*</span>
          </label>
          <select
            id="cand-exp"
            name="experience"
            value={values.experience}
            onChange={handleChange}
            aria-invalid={Boolean(errors.experience)}
            className={inputClass}
          >
            <option value="">Select experience</option>
            <option value="Fresher (0â€“1 yr)">Fresher (0â€“1 yr)</option>
            <option value="1â€“3 years">1â€“3 years</option>
            <option value="3â€“6 years">3â€“6 years</option>
            <option value="6â€“10 years">6â€“10 years</option>
            <option value="10+ years">10+ years</option>
          </select>
          {errors.experience && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.experience}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cand-skills" className="block text-sm font-semibold text-brand-forest">
            Key Skills <span className="text-red-700">*</span>
          </label>
          <input
            id="cand-skills"
            name="skills"
            type="text"
            value={values.skills}
            onChange={handleChange}
            aria-invalid={Boolean(errors.skills)}
            placeholder="e.g. React, TypeScript, Plant HR, PF/ESIC, Tally, GST"
            className={inputClass}
          />
          {errors.skills && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.skills}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cand-job-type" className="block text-sm font-semibold text-brand-forest">
            Preferred Job Type <span className="text-red-700">*</span>
          </label>
          <select
            id="cand-job-type"
            name="preferredJobType"
            value={values.preferredJobType}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Permanent">Permanent</option>
            <option value="Temporary">Temporary</option>
            <option value="Contract">Contract</option>
            <option value="Open to any">Open to any</option>
          </select>
        </div>

        <div>
          <label htmlFor="cand-location" className="block text-sm font-semibold text-brand-forest">
            Preferred Location <span className="text-red-700">*</span>
          </label>
          <input
            id="cand-location"
            name="preferredLocation"
            type="text"
            value={values.preferredLocation}
            onChange={handleChange}
            aria-invalid={Boolean(errors.preferredLocation)}
            placeholder="e.g. Bengaluru, Pune, Hybrid"
            className={inputClass}
          />
          {errors.preferredLocation && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredLocation}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cand-notice" className="block text-sm font-semibold text-brand-forest">
            Notice Period <span className="text-red-700">*</span>
          </label>
          <select
            id="cand-notice"
            name="noticePeriod"
            value={values.noticePeriod}
            onChange={handleChange}
            aria-invalid={Boolean(errors.noticePeriod)}
            className={inputClass}
          >
            <option value="">Select notice period</option>
            <option value="Immediate joiner">Immediate joiner</option>
            <option value="15 days or less">15 days or less</option>
            <option value="30 days">30 days</option>
            <option value="60 days">60 days</option>
            <option value="90 days">90 days</option>
          </select>
          {errors.noticePeriod && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.noticePeriod}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cand-resume" className="block text-sm font-semibold text-brand-forest">
            Resume (PDF or DOCX, max 5 MB) <span className="text-red-700">*</span>
          </label>
          <label
            htmlFor="cand-resume"
            className="mt-1.5 flex cursor-pointer items-center justify-between rounded-md border border-dashed border-brand-forest/30 bg-brand-mint-soft/40 px-3.5 py-2.5 text-sm text-brand-forest hover:border-brand-deep"
          >
            <span className="truncate">
              {resumeFile ? resumeFile.name : 'Choose PDF or DOCX'}
            </span>
            <Paperclip className="ml-2 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
          </label>
          <input
            id="cand-resume"
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="sr-only"
          />
          {errors.resume && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.resume}</span>
            </p>
          )}
        </div>
      </div>

      {/* Consent Checkbox */}
      <div className="mt-5">
        <label className="flex items-start gap-2.5 text-sm text-brand-forest/85">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={handleChange}
            aria-invalid={Boolean(errors.consent)}
            className="mt-1 h-4 w-4 rounded border-brand-forest/30 text-brand-deep focus:ring-brand-deep"
          />
          <span>
            I agree to share my resume and contact details with Sichara for recruitment matching in line with the{' '}
            <Link to="/terms" className="font-semibold text-brand-deep underline">
              Terms & Conditions
            </Link>
            . <span className="text-red-700">*</span>
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.consent}</span>
          </p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5 text-xs text-brand-forest/70">
          <ShieldCheck className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
          <span>Resumes are sent privately to our hiring teamâ€”never stored in our public job board table.</span>
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-brand-deep px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-forest disabled:cursor-not-allowed disabled:opacity-65"
        >
          <span>{isSubmitting ? 'Submitting...' : job ? 'Apply now' : 'Upload resume'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
