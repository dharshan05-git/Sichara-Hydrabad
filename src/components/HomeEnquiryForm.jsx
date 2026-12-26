import { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Paperclip } from 'lucide-react';

const LOOKING_FOR_OPTIONS = [
  { value: '', label: 'Choose an option' },
  { value: 'hiring', label: 'Hiring Talent (Permanent, Temporary, or Contract)' },
  { value: 'job', label: 'Finding a Job / Submitting Resume' },
  { value: 'scale', label: 'Scale or Project-Based Staffing' },
  { value: 'partner', label: 'Partnering with Sichara' },
];

const INITIAL_VALUES = {
  lookingFor: '',
  fullName: '',
  email: '',
  mobile: '',
  companyOrRole: '',
  subject: '',
  details: '',
  website: '',
};

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function HomeEnquiryForm({ selectedLookingFor = '' }) {
  const [values, setValues] = useState({
    ...INITIAL_VALUES,
    lookingFor: selectedLookingFor,
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    if (selectedLookingFor) {
      setValues((prev) => ({ ...prev, lookingFor: selectedLookingFor }));
      setSubmitStatus(null);
      setSubmitError('');
    }
  }, [selectedLookingFor]);

  const isCandidate = values.lookingFor === 'job';

  function clearError(field) {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    clearError(name);
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0] || null;
    clearError('resume');
    if (!file) {
      setResumeFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!hasValidExt) {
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
        resume: 'File size must be under 5 MB.',
      }));
      return;
    }
    setResumeFile(file);
  }

  function validate(current) {
    const nextErrors = {};
    if (!current.lookingFor) {
      nextErrors.lookingFor = 'Please select what you are looking for.';
    }
    if (!current.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!current.email.trim()) {
      nextErrors.email = 'Please enter your email ID.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = current.mobile.replace(/\D/g, '');
    if (!digitsOnly) {
      nextErrors.mobile = 'Please enter your mobile number.';
    } else if (digitsOnly.length < 10) {
      nextErrors.mobile = 'Please enter at least 10 digits.';
    }
    if (!current.subject.trim()) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0 || errors.resume) {
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('lookingFor', values.lookingFor);
      formData.append('fullName', values.fullName.trim());
      formData.append('email', values.email.trim());
      formData.append('mobile', values.mobile.trim());
      formData.append('companyOrRole', values.companyOrRole.trim());
      formData.append('subject', values.subject.trim());
      formData.append('details', values.details.trim());
      formData.append('website', values.website);
      if (resumeFile) {
        formData.append('resume', resumeFile);
      }

      const response = await fetch(`${API_BASE}/api/enquiry`, {
        method: 'POST',
        body: formData,
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.ok) {
        throw new Error(
          payload.error || 'Could not submit your request. Please make sure the backend server is running.'
        );
      }

      setSubmitStatus(payload);
    } catch (err) {
      setSubmitError(
        err.message || 'Unable to reach the mail server. Please check that the backend is running.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitStatus) {
    const selectedLabel =
      LOOKING_FOR_OPTIONS.find((opt) => opt.value === values.lookingFor)?.label ||
      'General enquiry';

    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-3xl rounded-lg border border-brand-mint bg-white p-8 text-left shadow-sm"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-xl font-bold text-brand-forest">
              Thank you, {values.fullName}. Your enquiry has been sent.
            </h3>
            <p className="mt-2 text-base leading-relaxed text-brand-forest/80">
              Category: <strong>{selectedLabel}</strong>. Our team will reach out to{' '}
              <strong>{values.email}</strong> or <strong>{values.mobile}</strong>.
            </p>
            {resumeFile && (
              <p className="mt-1 text-sm text-brand-forest/75">
                Attached file: {resumeFile.name}
              </p>
            )}
            <p className="mt-2 text-xs text-brand-forest/70">
              {submitStatus.receiverDelivered
                ? `Confirmation email sent to ${values.email}.`
                : submitStatus.receiverNote || 'Delivered to our team.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setValues(INITIAL_VALUES);
                setResumeFile(null);
                setSubmitStatus(null);
                setSubmitError('');
              }}
              className="mt-5 inline-flex items-center rounded-md border border-brand-deep px-5 py-2 font-heading text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-mint-soft"
            >
              Submit another enquiry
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
      className="mx-auto max-w-3xl rounded-xl box-surface p-5 text-left shadow-soft backdrop-blur-sm sm:p-10"
    >
      {/* Honeypot anti-bot field (must stay empty) */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="partner-website">Website</label>
        <input
          id="partner-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>
      {/* Row 1: Full-width Looking For select */}
      <div>
        <label htmlFor="partner-looking-for" className="block text-sm font-semibold text-brand-forest">
          You Are Looking For <span className="text-red-700">*</span>
        </label>
        <select
          id="partner-looking-for"
          name="lookingFor"
          value={values.lookingFor}
          onChange={handleChange}
          aria-invalid={Boolean(errors.lookingFor)}
          aria-describedby={errors.lookingFor ? 'partner-looking-for-error' : undefined}
          className={inputClass}
        >
          {LOOKING_FOR_OPTIONS.map((option) => (
            <option key={option.value || 'empty'} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.lookingFor && (
          <p
            id="partner-looking-for-error"
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.lookingFor}</span>
          </p>
        )}
      </div>

      {/* Row 2 & 3: 2-column grid matching the reference layout */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="partner-full-name" className="block text-sm font-semibold text-brand-forest">
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="partner-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'partner-full-name-error' : undefined}
            placeholder="Your full name"
            className={inputClass}
          />
          {errors.fullName && (
            <p
              id="partner-full-name-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="partner-email" className="block text-sm font-semibold text-brand-forest">
            Email ID <span className="text-red-700">*</span>
          </label>
          <input
            id="partner-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'partner-email-error' : undefined}
            placeholder="name@company.in"
            className={inputClass}
          />
          {errors.email && (
            <p
              id="partner-email-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="partner-mobile" className="block text-sm font-semibold text-brand-forest">
            Mobile Number <span className="text-red-700">*</span>
          </label>
          <input
            id="partner-mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            value={values.mobile}
            onChange={handleChange}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'partner-mobile-error' : undefined}
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
          {errors.mobile && (
            <p
              id="partner-mobile-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.mobile}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="partner-company" className="block text-sm font-semibold text-brand-forest">
            {isCandidate ? 'Current / Target Role' : 'Company Name'}
          </label>
          <input
            id="partner-company"
            name="companyOrRole"
            type="text"
            value={values.companyOrRole}
            onChange={handleChange}
            placeholder={
              isCandidate ? 'e.g. React Developer / Plant HR' : 'Your organisation name'
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="partner-subject" className="block text-sm font-semibold text-brand-forest">
            Subject <span className="text-red-700">*</span>
          </label>
          <input
            id="partner-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'partner-subject-error' : undefined}
            placeholder={
              isCandidate
                ? 'e.g. Applying for Operations Lead in Pune'
                : 'e.g. Contract engineers needed in Bengaluru'
            }
            className={inputClass}
          />
          {errors.subject && (
            <p
              id="partner-subject-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="partner-resume" className="block text-sm font-semibold text-brand-forest">
            {isCandidate ? 'Attach Resume (PDF / DOCX, max 5 MB)' : 'Attach Brief / JD (Optional)'}
          </label>
          <label
            htmlFor="partner-resume"
            className="mt-1.5 flex cursor-pointer items-center justify-between rounded-md border border-dashed border-brand-forest/30 bg-brand-mint-soft/40 px-3.5 py-2.5 text-sm text-brand-forest hover:border-brand-deep"
          >
            <span className="truncate">
              {resumeFile ? resumeFile.name : 'Choose PDF or DOCX file'}
            </span>
            <Paperclip className="ml-2 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
          </label>
          <input
            id="partner-resume"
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

      {/* Row 4: Brief details */}
      <div className="mt-5">
        <label htmlFor="partner-details" className="block text-sm font-semibold text-brand-forest">
          Additional Notes
        </label>
        <textarea
          id="partner-details"
          name="details"
          rows={3}
          value={values.details}
          onChange={handleChange}
          placeholder={
            isCandidate
              ? 'Share years of experience, preferred city, and notice period.'
              : 'Share hiring type (Permanent, Temporary, Contract), number of openings, location, and target start date.'
          }
          className={inputClass}
        />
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
        <p className="text-xs text-brand-forest/65">
          Zero placement fees for job seekers. Your details stay confidential.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-deep px-7 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-forest disabled:cursor-not-allowed disabled:opacity-65"
        >
          <span>{isSubmitting ? 'Sending...' : 'Submit Request'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
