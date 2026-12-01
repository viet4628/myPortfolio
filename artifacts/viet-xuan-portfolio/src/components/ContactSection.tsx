import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { z } from 'zod';
import {
  contactFormConfig,
  dictionary,
  profileConfig,
  type Lang,
} from '@/data/portfolio';
import { Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  lang: Lang;
}

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

async function sendContactEmail(values: FormValues, honeypot: string): Promise<void> {
  const { web3formsKey, formSubmitEndpoint } = contactFormConfig;

  if (web3formsKey) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3formsKey,
        from_name: values.name,
        email: values.email,
        subject: `[Portfolio] ${values.topic} — ${values.name}`,
        message: values.message,
        botcheck: honeypot,
      }),
    });
    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;
    if (!response.ok || !data?.success) {
      throw new Error(data?.message || 'Web3Forms request failed');
    }
    return;
  }

  const response = await fetch(formSubmitEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      topic: values.topic,
      message: values.message,
      _subject: `[Portfolio] ${values.topic} — ${values.name}`,
      _replyto: values.email,
      _template: 'table',
      _honey: honeypot,
    }),
  });
  const data = (await response.json().catch(() => null)) as
    | { success?: boolean | string; message?: string }
    | null;
  const succeeded = data?.success === true || data?.success === 'true';
  if (!response.ok || !succeeded) {
    throw new Error(data?.message || 'FormSubmit request failed');
  }
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = dictionary[lang];
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    topic: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const buildSchema = () =>
    z.object({
      name: z.string().trim().min(2, t.form.errors.nameRequired),
      email: z.string().trim().email(t.form.errors.emailInvalid),
      topic: z.string().trim().min(3, t.form.errors.topicRequired),
      message: z.string().trim().min(10, t.form.errors.messageRequired),
    });

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = buildSchema().safeParse(values);
    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);

    if (honeypot.trim()) {
      setStatus('success');
      return;
    }

    setStatus('submitting');
    try {
      await sendContactEmail(parsed.data, honeypot);
      setStatus('success');
    } catch (err) {
      setStatus('idle');
      const rawMessage = err instanceof Error ? err.message.toLowerCase() : '';
      setSubmitError(
        rawMessage.includes('activation')
          ? t.form.activationRequired
          : t.form.submitError,
      );
    }
  };

  const mailtoHref = `mailto:${profileConfig.email}?subject=${encodeURIComponent(
    `[Portfolio] ${values.topic || 'Hello'} — ${values.name}`,
  )}&body=${encodeURIComponent(
    `${values.message}\n\n---\n${values.name} (${values.email})`,
  )}`;

  const handleResetForm = () => {
    setValues({ name: '', email: '', topic: '', message: '' });
    setErrors({});
    setSubmitError(null);
    setHoneypot('');
    setStatus('idle');
  };

  return (
    <section className="section-block" id="contact">
      <div className="wrap">
        <Reveal className="section-head-block">
          <span className="eyebrow-mono">{t.contactEyebrow}</span>
          <h2 className="section-title">{t.contactTitle}</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="contact-shell">
            <div className="contact-inner">
              <div className="contact-left">
                <h3>{t.contactPanelTitle}</h3>
                <p>{t.contactPanelDesc}</p>

                <div className="contact-channels">
                  <a
                    className="contact-channel-row is-link"
                    href={`mailto:${profileConfig.email}`}
                    data-testid="link-email"
                  >
                    <div className="contact-channel-left">
                      <div className="contact-icon-box" aria-hidden="true">
                        <Mail size={17} />
                      </div>
                      <div>
                        <small>{t.emailLabel}</small>
                        <span>{profileConfig.email}</span>
                      </div>
                    </div>
                    <ExternalLink size={14} className="contact-ext-icon" aria-hidden="true" />
                  </a>

                  <a
                    className="contact-channel-row is-link"
                    href={profileConfig.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="link-github"
                  >
                    <div className="contact-channel-left">
                      <div className="contact-icon-box" aria-hidden="true">
                        <FaGithub size={18} />
                      </div>
                      <div>
                        <small>{t.githubLabel}</small>
                        <span>{profileConfig.githubDisplay}</span>
                      </div>
                    </div>
                    <ExternalLink size={14} className="contact-ext-icon" aria-hidden="true" />
                  </a>

                  {profileConfig.linkedinUrl && (
                    <a
                      className="contact-channel-row is-link"
                      href={profileConfig.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-testid="link-linkedin"
                    >
                      <div className="contact-channel-left">
                        <div className="contact-icon-box" aria-hidden="true">
                          <FaLinkedin size={18} />
                        </div>
                        <div>
                          <small>{t.linkedinLabel}</small>
                          <span>{profileConfig.linkedinDisplay}</span>
                        </div>
                      </div>
                      <ExternalLink size={14} className="contact-ext-icon" aria-hidden="true" />
                    </a>
                  )}

                  <div className="contact-channel-row">
                    <div className="contact-channel-left">
                      <div className="contact-icon-box" aria-hidden="true">
                        <MapPin size={17} />
                      </div>
                      <div>
                        <small>{t.locationLabel}</small>
                        <span>{t.locationValue}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="follow-row">
                  <span>{t.followMe}</span>
                  <a
                    className="social-circle"
                    href={profileConfig.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <FaGithub size={16} />
                  </a>
                  {profileConfig.linkedinUrl && (
                    <a
                      className="social-circle"
                      href={profileConfig.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin size={16} />
                    </a>
                  )}
                  <a
                    className="social-circle"
                    href={`mailto:${profileConfig.email}`}
                    aria-label="Email"
                  >
                    <Mail size={15} />
                  </a>
                </div>
              </div>

              <div>
                {status === 'success' ? (
                  <div
                    className="contact-success"
                    role="status"
                    data-testid="contact-form-success"
                  >
                    <CheckCircle2 size={28} />
                    <h4>{t.form.successTitle}</h4>
                    <p>{t.form.successDesc}</p>
                    <div className="contact-success-actions">
                      <button
                        type="button"
                        className="btn-dark"
                        onClick={handleResetForm}
                      >
                        {t.form.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    <input
                      type="text"
                      name="_honey"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="contact-honeypot"
                    />
                    <div className="form-row-2">
                      <div className="form-field">
                        <input
                          id="contact-name"
                          type="text"
                          value={values.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder={t.form.namePlaceholder}
                          aria-label={t.form.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          data-testid="input-contact-name"
                        />
                        {errors.name && (
                          <span className="field-error" role="alert">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="form-field">
                        <input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder={t.form.emailPlaceholder}
                          aria-label={t.form.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          data-testid="input-contact-email"
                        />
                        {errors.email && (
                          <span className="field-error" role="alert">
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="form-field">
                      <input
                        id="contact-topic"
                        type="text"
                        value={values.topic}
                        onChange={(e) => handleFieldChange('topic', e.target.value)}
                        placeholder={t.form.topicPlaceholder}
                        aria-label={t.form.topicPlaceholder}
                        aria-invalid={Boolean(errors.topic)}
                        data-testid="input-contact-topic"
                      />
                      {errors.topic && (
                        <span className="field-error" role="alert">
                          {errors.topic}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={values.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder={t.form.messagePlaceholder}
                        aria-label={t.form.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        data-testid="input-contact-message"
                      />
                      {errors.message && (
                        <span className="field-error" role="alert">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {submitError && (
                      <div className="contact-submit-error" role="alert">
                        <AlertCircle size={16} aria-hidden="true" />
                        <div className="contact-submit-error-copy">
                          <p>{submitError}</p>
                          <a className="contact-fallback-link" href={mailtoHref}>
                            <Mail size={13} />
                            <span>{t.form.openMailClient}</span>
                          </a>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn-teal submit-btn-full"
                      disabled={status === 'submitting'}
                      data-testid="button-contact-submit"
                    >
                      <span>
                        {status === 'submitting' ? t.form.submitting : t.form.submit}
                      </span>
                      {status === 'submitting' ? (
                        <Loader2 size={14} className="spin-icon" aria-hidden="true" />
                      ) : (
                        <Send size={14} aria-hidden="true" />
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <footer className="site-footer">
          <span>{t.footer}</span>
          <a className="footer-top" href="#home">
            {t.backToTop} ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
