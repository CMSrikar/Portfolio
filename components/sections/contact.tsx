'use client';

import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  MapPin,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { profile } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    const subject = encodeURIComponent(form.subject || 'Portfolio Contact');
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
    }, 800);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 · CONTACT"
          title={<>Let&apos;s build together</>}
          subtitle="Have an opportunity or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info side */}
          <ContactInfo />

          {/* Form side */}
          <ContactForm
            form={form}
            status={status}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </section>
  );
}

function ContactInfo() {
  const { ref, visible } = useReveal();
  const links = [
    {
      icon: Mail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@CMSrikar',
      href: profile.github,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Chandra Mouli Srikar',
      href: profile.linkedin,
    },
  ];

  return (
    <div
      ref={ref}
      className={cn(
        'reveal flex flex-col gap-4 lg:col-span-2',
        visible && 'is-visible'
      )}
    >
      <div className="glass-strong rounded-3xl p-8 shadow-card">
        <h3 className="font-display text-xl font-bold">Get in touch</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          I&apos;m actively seeking software engineering internships and
          full-time opportunities. Whether it&apos;s a project, collaboration,
          or a role — let&apos;s talk.
        </p>

        <div className="mt-6 space-y-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 transition-all hover:border-primary hover:bg-primary/5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <l.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{l.label}</p>
                <p className="truncate text-sm font-medium text-foreground">
                  {l.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0 text-primary" />
          {profile.location}
        </div>
      </div>
    </div>
  );
}

function ContactForm({
  form,
  status,
  onChange,
  onSubmit,
}: {
  form: { name: string; email: string; subject: string; message: string };
  status: 'idle' | 'sending' | 'sent';
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={cn(
        'reveal lg:col-span-3',
        visible && 'is-visible'
      )}
    >
      <form
        onSubmit={onSubmit}
        className="glass-strong rounded-3xl p-8 shadow-card"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <Input
              name="name"
              value={form.name}
              onChange={onChange}
              required
              placeholder="Your name"
              className="h-11"
            />
          </Field>
          <Field label="Email">
            <Input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
              placeholder="you@example.com"
              className="h-11"
            />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Subject">
            <Input
              name="subject"
              value={form.subject}
              onChange={onChange}
              required
              placeholder="What's this about?"
              className="h-11"
            />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Message">
            <Textarea
              name="message"
              value={form.message}
              onChange={onChange}
              required
              placeholder="Tell me about the opportunity or project…"
              className="min-h-[140px] resize-none"
            />
          </Field>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={status === 'sending'}
          className="mt-6 w-full shadow-glow"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
            </>
          ) : status === 'sent' ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4" /> Message ready!
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" /> Send Message
            </>
          )}
        </Button>

        {status === 'sent' && (
          <p className="mt-3 text-center text-sm text-emerald-500">
            Your email client should now be open. Thanks for reaching out!
          </p>
        )}
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </Label>
      {children}
    </div>
  );
}
