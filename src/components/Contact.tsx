import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { company, projectTypeOptions } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';

// Shape of the form's values.
interface FormValues {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

const EMPTY: FormValues = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  message: '',
};

// Simple email format check for client-side validation.
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/**
 * Contact section: company details on the left, a front-end-only form on the
 * right. Nothing is sent anywhere — see handleSubmit below to connect a form
 * service when you are ready.
 */
export default function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update =
    (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
    };

  // Validate the required fields and the email format on the client.
  const validate = (): boolean => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) next.email = 'Please enter your email.';
    else if (!isEmail(values.email)) next.email = 'Please enter a valid email address.';
    if (!values.projectType) next.projectType = 'Please choose a project type.';
    if (!values.message.trim()) next.message = 'Please tell us about your project.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  /**
   * Form submit handler.
   *
   * TODO: This does NOT send the data anywhere. To actually receive messages,
   * connect a form service such as Formspree or Netlify Forms:
   *   - Formspree: POST `values` to https://formspree.io/f/your-form-id
   *   - Netlify Forms: add `data-netlify="true"` to the <form> and let Netlify
   *     capture the submission on deploy.
   * Replace the block below with your fetch()/submission call, then keep the
   * success + reset behavior.
   */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    // --- Front-end only: show success and reset the form. ---
    setSubmitted(true);
    setValues(EMPTY);
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Start your project"
          title="Get a Quote"
          intro="Tell us what you have in mind and we will get back to you with next steps."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: company contact details */}
          <div className="space-y-6">
            <ContactDetail icon={Phone} label="Phone">
              <a href={`tel:${company.phone}`} className="inline-flex min-h-[44px] items-center break-all hover:text-cobalt">
                {company.phone}
              </a>
            </ContactDetail>
            <ContactDetail icon={Mail} label="Email">
              <a href={`mailto:${company.email}`} className="inline-flex min-h-[44px] items-center break-all hover:text-cobalt">
                {company.email}
              </a>
            </ContactDetail>
            <ContactDetail icon={MapPin} label="Office">
              {company.address}
            </ContactDetail>
            <ContactDetail icon={Clock} label="Hours">
              {company.hours}
            </ContactDetail>
          </div>

          {/* Right: the form, or the success state once submitted */}
          <div className="min-w-0 rounded-sm bg-white p-6 shadow-sm sm:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <CheckCircle2 size={56} className="text-cobalt" aria-hidden="true" />
                <p className="mt-4 font-heading text-2xl font-bold uppercase tracking-tight text-ink">
                  Thanks, we&apos;ll be in touch
                </p>
                <p className="mt-2 font-body text-ink/70">
                  We&apos;ll get back to you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex min-h-[44px] items-center rounded-sm bg-cobalt px-6 font-heading text-sm uppercase tracking-wide text-white hover:bg-cobalt-dark"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <Field id="name" label="Name" error={errors.name}>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    value={values.name}
                    onChange={update('name')}
                    className={inputClass(!!errors.name)}
                  />
                </Field>

                <Field id="email" label="Email" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    value={values.email}
                    onChange={update('email')}
                    className={inputClass(!!errors.email)}
                  />
                </Field>

                <Field id="phone" label="Phone (optional)" error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={30}
                    value={values.phone}
                    onChange={update('phone')}
                    className={inputClass(false)}
                  />
                </Field>

                <Field id="projectType" label="Project type" error={errors.projectType}>
                  <select
                    id="projectType"
                    aria-invalid={!!errors.projectType}
                    aria-describedby={errors.projectType ? 'projectType-error' : undefined}
                    value={values.projectType}
                    onChange={update('projectType')}
                    className={inputClass(!!errors.projectType)}
                  >
                    <option value="">Select a project type…</option>
                    {projectTypeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field id="message" label="Message" error={errors.message}>
                  <textarea
                    id="message"
                    rows={4}
                    maxLength={2000}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    value={values.message}
                    onChange={update('message')}
                    className={inputClass(!!errors.message)}
                  />
                </Field>

                <button
                  type="submit"
                  className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-cobalt px-6 font-heading text-base uppercase tracking-wide text-white transition-colors hover:bg-cobalt-dark"
                >
                  Send Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Shared input styling; adds a red ring when the field has an error.
function inputClass(hasError: boolean) {
  return `min-h-[48px] w-full min-w-0 rounded-sm border bg-dove/40 px-4 py-3 font-body text-ink outline-none transition-colors focus:border-cobalt ${
    hasError ? 'border-red-500' : 'border-ink/15'
  }`;
}

// A labelled form field with an inline error message.
function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block font-heading text-sm uppercase tracking-wide text-ink"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 font-body text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

// A single company contact detail row with an icon.
function ContactDetail({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-cobalt text-white">
        <Icon size={22} aria-hidden="true" />
      </span>
      <div>
        <div className="font-heading text-sm uppercase tracking-wide text-ink/75">
          {label}
        </div>
        <div className="min-w-0 break-words font-body text-base text-ink sm:text-lg">{children}</div>
      </div>
    </div>
  );
}
