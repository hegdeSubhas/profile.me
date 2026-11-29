import React, { useState } from 'react';
import { resumeData } from '../data/resumeData';
import { Mail, Phone, MapPin, Send, Copy, Check, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${resumeData.personal.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `New Portfolio Message from ${formData.name}`,
          message: formData.message,
          _template: 'table'
        })
      });

      const result = await response.json();

      if (response.ok && (result.success === 'true' || result.success === true)) {
        setStatus({
          type: 'success',
          message: `Thank you, ${formData.name}! Your message has been sent directly to ${resumeData.personal.email}.`
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(result.message || 'Failed to send message.');
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: `Could not send automatically (${error.message}). Opening your mail client as a fallback...`
      });
      const mailtoUrl = `mailto:${resumeData.personal.email}?subject=${encodeURIComponent(
        formData.subject || 'Portfolio Inquiry from ' + formData.name
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 1200);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Interested in collaborating or discussing entry-level Java backend roles? Feel free to reach out!</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-panel">
            {/* Email Card */}
            <div className="contact-card">
              <div className="contact-card-icon">
                <Mail size={20} />
              </div>
              <div style={{ flexGrow: 1 }}>
                <p className="contact-card-label">Email Address</p>
                <a href={`mailto:${resumeData.personal.email}`} className="contact-card-value">
                  {resumeData.personal.email}
                </a>
              </div>
              <button
                onClick={() => handleCopy(resumeData.personal.email, 'email')}
                className="btn-outline"
                style={{ padding: '4px 8px', fontSize: '11px' }}
                title="Copy Email"
                aria-label="Copy Email"
              >
                {copiedField === 'email' ? <Check size={14} color="var(--color-4)" /> : <Copy size={14} />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="contact-card">
              <div className="contact-card-icon">
                <Phone size={20} />
              </div>
              <div style={{ flexGrow: 1 }}>
                <p className="contact-card-label">Phone Number</p>
                <a href={`tel:${resumeData.personal.phone}`} className="contact-card-value">
                  +91 {resumeData.personal.phone}
                </a>
              </div>
              <button
                onClick={() => handleCopy(resumeData.personal.phone, 'phone')}
                className="btn-outline"
                style={{ padding: '4px 8px', fontSize: '11px' }}
                title="Copy Phone"
                aria-label="Copy Phone"
              >
                {copiedField === 'phone' ? <Check size={14} color="var(--color-4)" /> : <Copy size={14} />}
              </button>
            </div>

            {/* Location Card */}
            <div className="contact-card">
              <div className="contact-card-icon">
                <MapPin size={20} />
              </div>
              <div>
                <p className="contact-card-label">Location</p>
                <span className="contact-card-value">{resumeData.personal.location}</span>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="contact-card">
              <div className="contact-card-icon">
                <LinkedinIcon size={20} />
              </div>
              <div style={{ flexGrow: 1 }}>
                <p className="contact-card-label">LinkedIn & GitHub</p>
                <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
                  <a
                    href={resumeData.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card-value"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    LinkedIn <ExternalLink size={12} />
                  </a>
                  <a
                    href={resumeData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card-value"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    GitHub <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className="contact-form-panel">
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', color: 'var(--color-1)' }}>
              Send a Direct Message
            </h3>

            {status.message && (
              <div className={`form-alert ${status.type === 'success' ? 'form-alert-success' : 'form-alert-error'}`}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">Your Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Alex Johnson"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">Your Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. alex@example.com"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="e.g. Java Backend Opportunity"
                  className="form-input"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Write your message here..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Send size={16} />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
