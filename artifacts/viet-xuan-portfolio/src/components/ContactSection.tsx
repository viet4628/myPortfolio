import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { z } from 'zod';
import { dictionary, profileConfig, type Lang } from '@/data/portfolio';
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

export function ContactSection({ lang }: ContactSectionProps) {
  const t = dictionary[lang];
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    topic: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileConfig.email}`;
    }
  };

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
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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
    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('success');
    }, 300);
  };

  const mailtoHref = `mailto:${profileConfig.email}?subject=${encodeURIComponent(
    `[Portfolio] ${values.topic || 'Hello'} — ${values.name}`,
  )}&body=${encodeURIComponent(
    `${values.message}\n\n---\n${values.name} (${values.email})`,
  )}`;

  const handleResetForm = () => {
    setValues({ name: '', email: '', topic: '', message: '' });
    setErrors({});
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
                  <div className="contact-channel-row">
                    <div className="contact-channel-left">
                      <div className="contact-icon-box" aria-hidden="true">
                        <Mail size={17} />
                      </div>
                      <div>
                        <small>{t.emailLabel}</small>
                        <a href={`mailto:${profileConfig.email}`}>
                          {profileConfig.email}
                        </a>
                      </div>
                    </div>
                    <button
                      className="copy-btn"
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? t.copied : t.copy}
                      data-testid="button-copy-email"
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copied ? t.copied : t.copy}</span>
                    </button>
                  </div>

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
                      <a className="btn-teal" href={mailtoHref}>
                        <Mail size={14} />
                        <span>{t.form.openMailClient}</span>
                      </a>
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

                    <button
                      type="submit"
                      className="btn-teal submit-btn-full"
                      disabled={status === 'submitting'}
                      data-testid="button-contact-submit"
                    >
                      <span>
                        {status === 'submitting' ? t.form.submitting : t.form.submit}
                      </span>
                      <Send size={14} />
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
