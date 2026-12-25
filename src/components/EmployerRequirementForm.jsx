import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Paperclip, ShieldCheck } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || '';
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

const HIRING_TYPE_OPTIONS = [
  'Permanent',
  'Temporary',
  'Contract',
  'Project-Based Staffing',
  'Volume / Bulk Hiring',
  'Campus and Fresher Hiring',
  'Global and Offshore Hiring',
];

export default function EmployerRequirementForm({ defaultHiringType = 'Permanent' }) {
  const createInitialState = (hiringType) => ({
    company: '',
    contactPerson: '',
    email: '',
    phone: '',
    hiringType: hiringType || 'Permanent',
    role: '',
    openings: '1',
    location: '',
    startDate: '',
    notes: '',
    agreedToTerms: false,
  });

  const [values, setValues] = useState(createInitialState(defaultHiringType));
  const [jdFile, setJdFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    if (defaultHiringType) {
      setValues((prev) => ({ ...prev, hiringType: defaultHiringType }));
    }
  }, [defaultHiringType]);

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
    clearError('jdFile');
    if (!file) {
      setJdFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setJdFile(null);
      setErrors((prev) => ({
        ...prev,
        jdFile: 'Please attach a PDF or Word (.doc, .docx) file.',
      }));
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setJdFile(null);
      setErrors((prev) => ({
        ...prev,
        jdFile: 'File size must be 5 MB or smaller.',
      }));
      return;
    }
    setJdFile(file);
  }

  function validate(current) {
    const next = {};
    if (!current.company.trim()) next.company = 'Please enter your company name.';
    if (!current.contactPerson.trim()) next.contactPerson = 'Please enter the contact person name.';
    if (!current.email.trim()) {
      next.email = 'Please enter a work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = current.phone.replace(/\D/g, '');
    if (!digits) {
      next.phone = 'Please enter a phone number.';
    } else if (digits.length < 10) {
      next.phone = 'Please enter at least 10 digits.';
    }
    if (!current.role.trim()) next.role = 'Please enter the role title(s) you are hiring for.';
    const openingsNum = Number(current.openings);
    if (!current.openings || Number.isNaN(openingsNum) || openingsNum < 1) {
      next.openings = 'Please enter at least 1 opening.';
    }
    if (!current.location.trim()) next.location = 'Please enter the hiring location(s).';
    if (!current.startDate) next.startDate = 'Please select a target start date.';
    if (!current.agreedToTerms) {
      next.agreedToTerms = 'Please acknowledge our Terms & Conditions before submitting.';
    }
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0 || errors.jdFile) {
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      const lookingForKey = ['Permanent', 'Temporary', 'Contract'].includes(values.hiringType)
        ? 'hiring'
        : 'scale';

      const compiledDetails = [
        `Hiring Type: ${values.hiringType}`,
        `Role(s): ${values.role.trim()}`,
        `Number of Openings: ${values.openings}`,
        `Location: ${values.location.trim()}`,
        `Target Start Date: ${values.startDate}`,
        values.notes.trim() ? `Notes: ${values.notes.trim()}` : '',
        'Employer confirmed Terms & Conditions.',
      ]
        .filter(Boolean)
        .join('\n');

      formData.append('lookingFor', lookingForKey);
      formData.append('fullName', values.contactPerson.trim());
      formData.append('email', values.email.trim());
      formData.append('mobile', values.phone.trim());
      formData.append('companyOrRole', values.company.trim());
      formData.append(
        'subject',
        `${values.hiringType}: ${values.role.trim()} (${values.openings} ${
          Number(values.openings) === 1 ? 'opening' : 'openings'
        }, ${values.location.trim()})`
      );
      formData.append('details', compiledDetails);
      if (jdFile) {
        formData.append('resume', jdFile);
      }

      const res = await fetch(`${API_BASE}/api/enquiry`, {
        method: 'POST',
        body: formData,
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload.ok) {
        throw new Error(
          payload.error || 'Could not submit your requirement. Please ensure the backend server is running.'
        );
      }

      setSubmitStatus(payload);
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit your requirement right now. Please try again.');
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
              Thank you, {values.contactPerson}. Your hiring requirement is received.
            </h3>
            <p className="mt-2 text-base leading-relaxed text-brand-forest/80">
              Requirement: <strong>{values.hiringType}</strong> for <strong>{values.role}</strong> (
              {values.openings} {Number(values.openings) === 1 ? 'opening' : 'openings'}) in{' '}
              <strong>{values.location}</strong>. Our team will reach out to{' '}
              <strong>{values.email}</strong> to confirm scope, timelines, and commercial terms.
            </p>
            <p className="mt-2 text-xs text-brand-forest/70">
              {submitStatus.receiverDelivered
                ? `Confirmation email sent to ${values.email}.`
                : submitStatus.receiverNote || 'Delivered securely to our staffing team.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setValues(createInitialState(defaultHiringType));
                setJdFile(null);
                setSubmitStatus(null);
                setSubmitError('');
              }}
              className="mt-5 inline-flex items-center rounded-md border border-brand-deep px-5 py-2 font-heading text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-mint-soft"
            >
              Submit another requirement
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
      className="rounded-xl box-surface p-5 shadow-soft backdrop-blur-sm sm:p-8 lg:p-10"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="emp-company" className="block text-sm font-semibold text-brand-forest">
            Company name <span className="text-red-700">*</span>
          </label>
          <input
            id="emp-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange}
            aria-invalid={Boolean(errors.company)}
            placeholder="Your organisation name"
            className={inputClass}
          />
          {errors.company && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.company}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="emp-contact" className="block text-sm font-semibold text-brand-forest">
            Contact person <span className="text-red-700">*</span>
          </label>
          <input
            id="emp-contact"
            name="contactPerson"
            type="text"
            autoComplete="name"
            value={values.contactPerson}
            onChange={handleChange}
            aria-invalid={Boolean(errors.contactPerson)}
            placeholder="Full name"
            className={inputClass}
          />
          {errors.contactPerson && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.contactPerson}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="emp-email" className="block text-sm font-semibold text-brand-forest">
            Work email <span className="text-red-700">*</span>
          </label>
          <input
            id="emp-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            placeholder="name@company.in"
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
          <label htmlFor="emp-phone" className="block text-sm font-semibold text-brand-forest">
            Phone / WhatsApp <span className="text-red-700">*</span>
          </label>
          <input
            id="emp-phone"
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
          <label htmlFor="emp-type" className="block text-sm font-semibold text-brand-forest">
            Hiring type <span className="text-red-700">*</span>
          </label>
          <select
            id="emp-type"
            name="hiringType"
            value={values.hiringType}
            onChange={handleChange}
            className={inputClass}
          >
            {HIRING_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="emp-role" className="block text-sm font-semibold text-brand-forest">
            Role title(s) <span className="text-red-700">*</span>
          </label>
          <input
            id="emp-role"
            name="role"
            type="text"
            value={values.role}
            onChange={handleChange}
            aria-invalid={Boolean(errors.role)}
            placeholder="e.g. Java Developer, Plant HR Coordinator"
            className={inputClass}
          />
          {errors.role && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.role}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="emp-openings" className="block text-sm font-semibold text-brand-forest">
            Number of openings <span className="text-red-700">*</span>
          </label>
          <input
            id="emp-openings"
            name="openings"
            type="number"
            min="1"
            value={values.openings}
            onChange={handleChange}
            aria-invalid={Boolean(errors.openings)}
            className={inputClass}
          />
          {errors.openings && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.openings}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="emp-location" className="block text-sm font-semibold text-brand-forest">
            Location <span className="text-red-700">*</span>
          </label>
          <input
            id="emp-location"
            name="location"
            type="text"
            value={values.location}
            onChange={handleChange}
            aria-invalid={Boolean(errors.location)}
            placeholder="e.g. Bengaluru, Pune, Hybrid, Remote"
            className={inputClass}
          />
          {errors.location && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.location}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="emp-start-date" className="block text-sm font-semibold text-brand-forest">
            Target start date <span className="text-red-700">*</span>
          </label>
          <input
            id="emp-start-date"
            name="startDate"
            type="date"
            value={values.startDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.startDate)}
            className={inputClass}
          />
          {errors.startDate && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.startDate}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="emp-jd" className="block text-sm font-semibold text-brand-forest">
            Attach Job Description (Optional, max 5 MB)
          </label>
          <label
            htmlFor="emp-jd"
            className="mt-1.5 flex cursor-pointer items-center justify-between rounded-md border border-dashed border-brand-forest/30 bg-brand-mint-soft/40 px-3.5 py-2.5 text-sm text-brand-forest hover:border-brand-deep"
          >
            <span className="truncate">{jdFile ? jdFile.name : 'Choose PDF or DOCX'}</span>
            <Paperclip className="ml-2 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
          </label>
          <input
            id="emp-jd"
            name="jdFile"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="sr-only"
          />
          {errors.jdFile && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.jdFile}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="emp-notes" className="block text-sm font-semibold text-brand-forest">
            Role context, compensation band & work conditions (Optional)
          </label>
          <textarea
            id="emp-notes"
            name="notes"
            rows={3}
            value={values.notes}
            onChange={handleChange}
            placeholder="Share key skills, experience range, budget, shift or hybrid expectations."
            className={inputClass}
          />
        </div>
      </div>

      {/* Terms acknowledgement */}
      <div className="mt-5">
        <label className="flex items-start gap-2.5 text-sm text-brand-forest/85">
          <input
            type="checkbox"
            name="agreedToTerms"
            checked={values.agreedToTerms}
            onChange={handleChange}
            aria-invalid={Boolean(errors.agreedToTerms)}
            className="mt-1 h-4 w-4 rounded border-brand-forest/30 text-brand-deep focus:ring-brand-deep"
          />
          <span>
            I confirm these hiring details are accurate and acknowledge Sicharaâ€™s{' '}
            <Link to="/terms" className="font-semibold text-brand-deep underline">
              Terms & Conditions
            </Link>{' '}
            (fees and any replacement policy are agreed in writing before kickoff).{' '}
            <span className="text-red-700">*</span>
          </span>
        </label>
        {errors.agreedToTerms && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.agreedToTerms}</span>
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
          <span>Both parties keep hiring requirements and candidate profiles confidential.</span>
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-brand-deep px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-forest disabled:cursor-not-allowed disabled:opacity-65"
        >
          <span>{isSubmitting ? 'Submitting...' : 'Submit requirement'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
