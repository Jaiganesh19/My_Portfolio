import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot field
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'success' | 'info' | 'error', text: string }
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (values.website) return; // Ignore bot submissions

    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // 1. Real endpoint configured (Formspree / Web3Forms / custom backend)
    if (CONTACT_INFO.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(CONTACT_INFO.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setValues(INITIAL_FORM);
        setStatus({
          type: 'success',
          text: 'Thank you for reaching out. Your message has been sent successfully.',
        });
      } catch {
        setStatus({
          type: 'error',
          text: 'Unable to send your message right now. Please try again later or reach out directly by email.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // 2. Fallback when only email is configured: open pre-filled email client
    if (CONTACT_INFO.email) {
      const mailto = `mailto:${encodeURIComponent(CONTACT_INFO.email)}?subject=${encodeURIComponent(
        values.subject.trim()
      )}&body=${encodeURIComponent(
        `Hi Jai Ganesh,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()} (${values.email.trim()})`
      )}`;
      window.location.href = mailto;
      setStatus({
        type: 'info',
        text: 'Your default email app has been opened with a pre-filled draft so you can send the message directly.',
      });
      return;
    }

    // 3. Honest notice when neither endpoint nor email placeholder has been replaced yet
    setStatus({
      type: 'info',
      text: 'Your message passed validation. No email address or form endpoint is connected yet — add email or formEndpoint in src/data/portfolioData.js to enable live submissions.',
    });
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s connect</h2>
          <p className="section-subtitle">
            Open to discussing internships, entry-level Full-Stack or AI/ML learning opportunities,
            and collaborative development projects.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-list reveal">
            <div className="contact-item">
              <div className="contact-item-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact-item-label">Email</div>
                <div className="contact-item-value">
                  {CONTACT_INFO.email ? (
                    <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                  ) : (
                    <span className="placeholder-tag">{CONTACT_INFO.emailPlaceholder}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon" aria-hidden="true">
                <Linkedin size={20} />
              </div>
              <div>
                <div className="contact-item-label">LinkedIn</div>
                <div className="contact-item-value">
                  {CONTACT_INFO.linkedinUrl ? (
                    <a href={CONTACT_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                      {CONTACT_INFO.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')}
                    </a>
                  ) : (
                    <span className="placeholder-tag">{CONTACT_INFO.linkedinPlaceholder}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon" aria-hidden="true">
                <Github size={20} />
              </div>
              <div>
                <div className="contact-item-label">GitHub</div>
                <div className="contact-item-value">
                  {CONTACT_INFO.githubUrl ? (
                    <a href={CONTACT_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
                      {CONTACT_INFO.githubUrl.replace(/^https?:\/\/(www\.)?/, '')}
                    </a>
                  ) : (
                    <span className="placeholder-tag">{CONTACT_INFO.githubPlaceholder}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="contact-note">
              Contact details and form endpoint can be updated in{' '}
              <code className="inline-code">src/data/portfolioData.js</code> without modifying any
              UI component.
            </div>
          </div>

          <div className="contact-form-card reveal">
            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input${errors.name ? ' invalid' : ''}`}
                    placeholder="Your full name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && (
                    <span id="err-name" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input${errors.email ? ' invalid' : ''}`}
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && (
                    <span id="err-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`form-input${errors.subject ? ' invalid' : ''}`}
                  placeholder="Internship inquiry, collaboration, or hello"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'err-subject' : undefined}
                />
                {errors.subject && (
                  <span id="err-subject" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`form-textarea${errors.message ? ' invalid' : ''}`}
                  placeholder="Write your message here..."
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                />
                {errors.message && (
                  <span id="err-message" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {status && (
                <div className={`form-feedback ${status.type}`} role="status">
                  {status.type === 'success' && <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />}
                  {status.type === 'info' && <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />}
                  {status.type === 'error' && <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />}
                  <span>{status.text}</span>
                </div>
              )}

              <div>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Send size={16} aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
