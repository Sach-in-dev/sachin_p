import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Full-Stack / AI Project Inquiry',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', text: 'Sending your message...' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            from_email: form.email,
            reply_to: form.email,
            subject: form.subject,
            message: form.message,
            to_email: PROFILE.email,
          },
          { publicKey }
        );
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            _subject: `[Portfolio] ${form.subject}`,
            message: form.message,
          }),
        });

        // FormSubmit can answer 200 and still refuse the message, so read the body too
        const data = await res.json().catch(() => ({}));
        if (!res.ok || String(data.success) !== 'true') {
          throw new Error('Failed to deliver message');
        }
      }

      setStatus({
        type: 'success',
        text: 'Message sent! Thank you for reaching out — I will reply shortly.',
      });
      setForm({
        name: '',
        email: '',
        subject: 'Full-Stack / AI Project Inquiry',
        message: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: `Could not send right now. Please email ${PROFILE.email} directly.`,
      });
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="form-field">
          <span className="form-label">Your Name</span>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Rohan Sharma"
            className="form-input"
          />
        </label>

        <label className="form-field">
          <span className="form-label">Your Email</span>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="form-input"
          />
        </label>
      </div>

      <label className="form-field">
        <span className="form-label">Topic</span>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="form-input"
        >
          <option value="Full-Stack / AI Project Inquiry">Full-Stack / AI Project Inquiry</option>
          <option value="Job / Internship Opportunity">Job / Internship Opportunity</option>
          <option value="AI Automation & Chatbot Build">AI Automation &amp; Chatbot Build</option>
          <option value="VAPT / Security Audit">VAPT / Security Audit</option>
          <option value="General Hello">General Hello</option>
        </select>
      </label>

      <label className="form-field">
        <span className="form-label">Message</span>
        <textarea
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project, timeline, or role..."
          className="form-textarea"
        />
      </label>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
        <button
          type="submit"
          className="btn-primary"
          disabled={status.type === 'loading'}
        >
          {status.type === 'loading' ? (
            <Loader2 size={16} className="spin-icon" />
          ) : (
            <Send size={16} />
          )}
          <span>{status.type === 'loading' ? 'Sending...' : 'Send Message'}</span>
        </button>

        {status.type === 'success' && (
          <span className="form-status success">
            <CheckCircle2 size={16} />
            <span>{status.text}</span>
          </span>
        )}

        {status.type === 'error' && (
          <span className="form-status error">
            <AlertCircle size={16} />
            <span>{status.text}</span>
          </span>
        )}
      </div>
    </form>
  );
}
