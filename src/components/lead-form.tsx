'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, Field, Input, Textarea } from '@cornelprime/ui';
import { env } from '@/lib/env';

const PROJECT_TYPES = [
  'Product engineering', 'Backend / API', 'Cloud & DevOps', 'AI & data',
  'Architecture review', 'Training', 'Something else',
];
const BUDGET_BANDS = [
  'Under ₦2.5M', '₦2.5M – ₦10M', '₦10M – ₦25M', 'Over ₦25M', 'Not sure yet',
];
const TIMELINES = ['As soon as possible', '1–3 months', '3–6 months', 'Just exploring'];

type State = { status: 'idle' | 'sending' | 'sent' | 'error'; message?: string };

export function LeadForm({ defaultService }: { defaultService?: string }) {
  const [state, setState] = useState<State>({ status: 'idle' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Time on screen before submit — a form completed in under two seconds was
  // not completed by a person. Seeded in an effect rather than during render:
  // Date.now() is impure, and a re-render would silently reset the baseline.
  const mountedAt = useRef<number>(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: 'sending' });
    setErrors({});

    const form = new FormData(e.currentTarget);
    const payload = {
      type: 'PROJECT' as const,
      site: 'COMPANY' as const,
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      company: String(form.get('company') ?? '') || undefined,
      phone: String(form.get('phone') ?? '') || undefined,
      projectType: String(form.get('projectType') ?? '') || undefined,
      budgetBand: String(form.get('budgetBand') ?? '') || undefined,
      timeline: String(form.get('timeline') ?? '') || undefined,
      message: String(form.get('message') ?? ''),
      website: String(form.get('website') ?? ''),
      // 0 means the effect has not run yet; send nothing rather than a bogus
      // elapsed time that would trip the server's bot heuristic.
      elapsedMs: mountedAt.current > 0 ? Date.now() - mountedAt.current : undefined,
    };

    try {
      const res = await fetch(`${env.apiUrl}/api/v1/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setState({ status: 'sent' });
        return;
      }

      const body = (await res.json().catch(() => null)) as {
        error?: { message?: string; details?: { field?: string; message: string }[] };
      } | null;

      if (res.status === 429) {
        setState({
          status: 'error',
          message: 'You have sent several messages recently. Please try again a little later, or email us directly.',
        });
        return;
      }

      if (body?.error?.details?.length) {
        const next: Record<string, string> = {};
        for (const d of body.error.details) {
          const field = d.field ?? d.message.split(' ')[0];
          if (field) next[field] = d.message;
        }
        setErrors(next);
        setState({ status: 'error', message: 'Please check the highlighted fields.' });
        return;
      }

      setState({
        status: 'error',
        message: body?.error?.message ?? 'Something went wrong sending your message. Please email us instead.',
      });
    } catch {
      setState({
        status: 'error',
        message: 'We could not reach the server. Check your connection, or email us directly.',
      });
    }
  }

  if (state.status === 'sent') {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-lg)] border border-[var(--color-success)] bg-[color-mix(in_srgb,var(--color-success)_8%,transparent)] p-8"
      >
        <h2 className="font-display text-[length:var(--text-h2)]">Message received</h2>
        <p className="mt-2 text-[var(--fg-muted)]">
          Thank you. We reply within one business day — usually sooner. If it&rsquo;s urgent,
          email us directly and say so in the subject line.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {/* Honeypot: off-screen rather than display:none, which some bots detect. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website (leave this empty)</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" required error={errors.name}>
          {(p) => <Input {...p} name="name" autoComplete="name" placeholder="Ada Obi" />}
        </Field>
        <Field label="Email" required error={errors.email}>
          {(p) => <Input {...p} name="email" type="email" autoComplete="email" placeholder="ada@company.com" />}
        </Field>
        <Field label="Company" error={errors.company}>
          {(p) => <Input {...p} name="company" autoComplete="organization" />}
        </Field>
        <Field label="Phone" hint="Optional — if you would rather we call." error={errors.phone}>
          {(p) => <Input {...p} name="phone" type="tel" autoComplete="tel" />}
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="What kind of work?">
          {(p) => (
            <select {...p} name="projectType" className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-raised)] px-3 text-[0.9375rem]">
              <option value="">Select…</option>
              {PROJECT_TYPES.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          )}
        </Field>
        <Field label="Budget" hint="Helps us scope honestly.">
          {(p) => (
            <select {...p} name="budgetBand" className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-raised)] px-3 text-[0.9375rem]">
              <option value="">Select…</option>
              {BUDGET_BANDS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          )}
        </Field>
        <Field label="Timeline">
          {(p) => (
            <select {...p} name="timeline" className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-raised)] px-3 text-[0.9375rem]">
              <option value="">Select…</option>
              {TIMELINES.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          )}
        </Field>
      </div>

      <Field
        label="What are you building?"
        required
        hint="The problem, not the solution. What is broken, and what would good look like?"
        error={errors.message}
      >
        {(p) => (
          <Textarea
            {...p}
            name="message"
            rows={7}
            defaultValue={defaultService ? `I am interested in your ${defaultService.replace(/-/g, ' ')} work.\n\n` : ''}
          />
        )}
      </Field>

      {state.status === 'error' && state.message && (
        <p role="alert" className="rounded-[var(--radius-md)] border border-[var(--color-danger)] bg-[color-mix(in_srgb,var(--color-danger)_8%,transparent)] px-4 py-3 text-[0.875rem] text-[var(--color-danger)]">
          {state.message}
        </p>
      )}

      <div className="flex items-center gap-4">
        <Button type="submit" variant="accent" size="lg" loading={state.status === 'sending'}>
          {state.status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
        <p className="text-[0.8125rem] text-[var(--fg-muted)]">We reply within one business day.</p>
      </div>
    </form>
  );
}
