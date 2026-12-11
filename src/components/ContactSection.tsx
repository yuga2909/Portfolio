import { Check, Copy, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { type FormEvent, useState } from 'react';
import { CONTACT_INFO, PORTFOLIO_PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [formNotice, setFormNotice] = useState<'idle' | 'validation-error' | 'pending-backend'>('idle');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard write unavailable in non-HTTPS or restricted iframe
    }
  };

  const handleCopyDraft = async () => {
    const formatted = [
      `To: ${PORTFOLIO_PROFILE.name}`,
      `From: ${form.name || 'Visitor'} (${form.email || 'no email provided'})`,
      `Subject: ${form.subject || 'Portfolio Inquiry'}`,
      '',
      form.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Clipboard write unavailable
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setFormNotice('validation-error');
      return;
    }
    setFormNotice('pending-backend');
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-800">Contact</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl [text-wrap:balance]">
            Start a Conversation About AI, Software, or Collaboration
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-700/20 bg-blue-700/10 text-blue-800">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-500">Phone</p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="mt-1 block font-mono text-base font-semibold text-stone-950 tabular-nums transition-colors hover:text-blue-800"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-300 bg-[#f4efe6] px-3 text-xs font-medium text-stone-800 transition-colors hover:border-blue-700/40 hover:text-blue-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-700/20 bg-indigo-700/10 text-indigo-800">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500">Email</p>
                  <p className="mt-1 font-mono text-sm font-medium text-stone-900 break-all">
                    {CONTACT_INFO.emailPlaceholder}
                  </p>
                  {CONTACT_INFO.isEmailPlaceholder && (
                    <p className="mt-1.5 text-xs text-stone-500">
                      Editable placeholder in portfolio configuration until your final email is added.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-300 bg-[#f4efe6] text-stone-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500">Location</p>
                  <p className="mt-1 text-sm font-medium text-stone-900">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-surface rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-stone-700"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (formNotice !== 'idle') setFormNotice('idle');
                    }}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-lg border border-stone-300 bg-[#fcfaf5] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-stone-700"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (formNotice !== 'idle') setFormNotice('idle');
                    }}
                    placeholder="you@domain.com"
                    className="mt-2 w-full rounded-lg border border-stone-300 bg-[#fcfaf5] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-blue-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-stone-700"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (formNotice !== 'idle') setFormNotice('idle');
                  }}
                  placeholder="Internship inquiry, project collaboration, or general message"
                  className="mt-2 w-full rounded-lg border border-stone-300 bg-[#fcfaf5] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-stone-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (formNotice !== 'idle') setFormNotice('idle');
                  }}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-lg border border-stone-300 bg-[#fcfaf5] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-blue-700 focus:outline-none"
                />
              </div>

              {formNotice === 'validation-error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-700/30 bg-amber-100/70 px-4 py-3 text-xs text-amber-950"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
                  <span>Please complete all fields before submitting the form.</span>
                </div>
              )}

              {formNotice === 'pending-backend' && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-3 rounded-xl border border-blue-700/25 bg-blue-50/80 px-4 py-3.5 text-xs text-stone-800 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" aria-hidden="true" />
                    <span>
                      Automated email submission requires backend integration (such as Formspree, EmailJS, or a custom API). You can copy your drafted message below or reach out via phone.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-blue-700/30 bg-white px-3 py-1.5 text-xs font-medium text-blue-900 hover:bg-blue-50 whitespace-nowrap"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-stone-500">
                  Form delivery is awaiting backend integration.
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-stone-900 px-6 py-2.5 text-sm font-semibold text-[#faf7f0] shadow-sm transition-all duration-200 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
