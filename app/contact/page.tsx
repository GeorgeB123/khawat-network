'use client';

import { useState } from 'react';
import { Button, Badge, Input } from '@/components/ui';

function EmailIcon(): React.ReactElement {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function PhoneIcon(): React.ReactElement {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function LocationIcon(): React.ReactElement {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function InstagramIcon(): React.ReactElement {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function FacebookIcon(): React.ReactElement {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function LinkedInIcon(): React.ReactElement {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function ContactItem({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
}): React.ReactElement {
  const content = (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-bg-soft-purple flex items-center justify-center text-text-title">
        {icon}
      </div>
      <div>
        <p className="text-text-body text-sm">{title}</p>
        <p className="text-text-title font-medium">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block hover:opacity-80 transition-opacity">
        {content}
      </a>
    );
  }

  return content;
}

export default function ContactPage(): React.ReactElement {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fake submission
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white py-12 md:py-20 lg:py-24">
        <div className="max-w-2xl mx-auto px-4 md:px-8 text-center">
          <div className="w-20 h-20 bg-bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-text-title" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-heading font-semibold text-2xl sm:text-3xl md:text-4xl text-text-title tracking-tight mb-4">
            Message Sent!
          </h1>
          <p className="text-text-body text-sm md:text-base leading-6 mb-8">
            Thank you for reaching out. We&apos;ll get back to you as soon as possible.
          </p>
          <div className="flex items-start justify-center">
            <Button href="/" variant="primary">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-12 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col items-start gap-3 mb-12 md:mb-16">
          <div className="flex items-start">
            <Badge variant="pink">Get in Touch</Badge>
          </div>
          <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-text-title tracking-tight">
            Contact Us
          </h1>
          <p className="text-text-body text-sm md:text-base leading-6 tracking-tight max-w-2xl">
            Have a question or want to learn more about the Khawat Network? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-6">
              Send us a message
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Your Name"
                  type="text"
                  placeholder="Amira Hassan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="hello@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <Input
                label="Subject"
                type="text"
                placeholder="How can we help?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />

              <div>
                <label className="block text-sm font-medium text-text-title mb-2">
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white text-text-title placeholder:text-text-body/50 focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-transparent transition-all resize-none"
                  placeholder="Tell us more about your enquiry..."
                  required
                />
              </div>

              <div className="flex items-start mt-2">
                <Button type="submit" variant="primary">
                  Send Message
                </Button>
              </div>
            </form>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="font-heading font-semibold text-xl md:text-2xl text-text-title tracking-tight mb-6">
              Contact Information
            </h2>

            <div className="flex flex-col gap-6 mb-10">
              <ContactItem
                icon={<EmailIcon />}
                title="Email"
                value="hello@khawatnetwork.com"
                href="mailto:hello@khawatnetwork.com"
              />
              <ContactItem
                icon={<PhoneIcon />}
                title="Phone"
                value="09 123 4567"
                href="tel:091234567"
              />
              <ContactItem
                icon={<LocationIcon />}
                title="Location"
                value="Auckland, New Zealand"
              />
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-border">
              <h3 className="font-semibold text-text-title text-sm mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/khawatnetwork"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-bg-gray flex items-center justify-center text-text-body hover:bg-accent-pink hover:text-text-title transition-colors"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://facebook.com/khawatnetwork"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-bg-gray flex items-center justify-center text-text-body hover:bg-accent-pink hover:text-text-title transition-colors"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="https://linkedin.com/company/khawatnetwork"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-bg-gray flex items-center justify-center text-text-body hover:bg-accent-pink hover:text-text-title transition-colors"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>

            {/* Office Hours */}
            <div className="mt-10 p-6 bg-bg-soft-purple rounded-2xl">
              <h3 className="font-semibold text-text-title text-sm mb-3">Office Hours</h3>
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-body">Monday - Friday</span>
                  <span className="text-text-title font-medium">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-body">Saturday</span>
                  <span className="text-text-title font-medium">10:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-body">Sunday</span>
                  <span className="text-text-title font-medium">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
