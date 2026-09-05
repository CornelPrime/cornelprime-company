'use client';

import { useRef, useState } from 'react';
import { Button, Field, Input, Textarea } from '@cornelprime/ui';
import { env } from '@/lib/env';

type State = { status: 'idle' | 'uploading' | 'sending' | 'sent' | 'error'; message?: string };

interface PresignResponse { assetId: string; uploadUrl: string }

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export function ApplicationForm({ slug, title }: { slug: string; title: string }) {
  const [state, setState] = useState<State>({ status: 'idle' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [cvName, setCvName] = useState<string>();
  const fileRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    const form = new FormData(e.currentTarget);
    const file = fileRef.current?.files?.[0];

    if (!file) {
      setErrors({ cv: 'Attach your CV to apply.' });
      return;
    }
    if (!ACCEPTED.includes(file.type)) {
      setErrors({ cv: 'Your CV must be a PDF or Word document.' });
      return;
    }
    if (file.size > MAX_BYTES) {
      setErrors({ cv: `That file is ${Math.round(file.size / 1048576)}MB. The limit is 5MB.` });
      return;
    }

    try {
      // The CV goes straight to private storage. It never passes through the
      // API, and it is never publicly addressable.
      setState({ status: 'uploading' });
      const presignRes = await fetch(`${env.apiUrl}/api/v1/uploads/cv/presign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, mimeType: file.type, sizeBytes: file.size }),
      });
      if (!presignRes.ok) throw new Error('We could not start the upload. Please try again.');
      const { data: presign } = (await presignRes.json()) as { data: PresignResponse };

      const put = await fetch(presign.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      });
      if (!put.ok) throw new Error('Your CV could not be uploaded. Please try again.');

      await fetch(`${env.apiUrl}/api/v1/uploads/cv/${presign.assetId}/commit`, { method: 'POST' });

      setState({ status: 'sending' });
      const res = await fetch(`${env.apiUrl}/api/v1/jobs/${slug}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: String(form.get('fullName') ?? ''),
          email: String(form.get('email') ?? ''),
          phone: String(form.get('phone') ?? '') || undefined,
          coverLetter: String(form.get('coverLetter') ?? '') || undefined,
          portfolioUrl: String(form.get('portfolioUrl') ?? '') || undefined,
          linkedinUrl: String(form.get('linkedinUrl') ?? '') || undefined,
          cvAssetId: presign.assetId,
          website: String(form.get('website') ?? ''),
        }),
      });

      if (res.ok) { setState({ status: 'sent' }); return; }

      const body = (await res.json().catch(() => null)) as {
        error?: { message?: string; details?: { field?: string; message: string }[] };
      } | null;

      if (res.status === 429) {
        setState({ status: 'error', message: 'You have submitted several applications recently. Please try again later.' });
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
      setState({ status: 'error', message: body?.error?.message ?? 'Your application could not be sent.' });
    } catch (err) {
      setState({
        status: 'error',
        message: err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      });
    }
  }

  if (state.status === 'sent') {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-lg)] border border-[var(--color-success)] bg-[color-mix(in_srgb,var(--color-success)_8%,transparent)] p-8"
      >
        <h2 className="font-display text-[length:var(--text-h2)]">Application received</h2>
        <p className="mt-2 text-[var(--fg-muted)]">
          Thank you for applying for {title}. We read every application ourselves and will be
          in touch either way.
        </p>
      </div>
    );
  }

  const busy = state.status === 'uploading' || state.status === 'sending';

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website-hp">Website (leave empty)</label>
        <input id="website-hp" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required error={errors.fullName}>
          {(p) => <Input {...p} name="fullName" autoComplete="name" />}
        </Field>
        <Field label="Email" required error={errors.email}>
          {(p) => <Input {...p} name="email" type="email" autoComplete="email" />}
        </Field>
        <Field label="Phone" error={errors.phone}>
          {(p) => <Input {...p} name="phone" type="tel" autoComplete="tel" />}
        </Field>
        <Field label="LinkedIn" error={errors.linkedinUrl}>
          {(p) => <Input {...p} name="linkedinUrl" type="url" placeholder="linkedin.com/in/yourname" />}
        </Field>
      </div>

      <Field label="Portfolio or GitHub" error={errors.portfolioUrl}>
        {(p) => <Input {...p} name="portfolioUrl" type="url" placeholder="github.com/yourname" />}
      </Field>

      <Field
        label="CV"
        required
        hint="PDF or Word, up to 5MB. Stored privately and readable only by us."
        error={errors.cv}
      >
        {(p) => (
          <div className="flex items-center gap-3">
            <input
              {...p}
              ref={fileRef}
              type="file"
              name="cv"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setCvName(e.target.files?.[0]?.name)}
              className="block w-full text-[0.875rem] file:mr-3 file:rounded-[var(--radius-md)] file:border-0 file:bg-[var(--accent)] file:px-3 file:py-2 file:text-[var(--accent-fg)]"
            />
          </div>
        )}
      </Field>
      {cvName && <p className="-mt-3 text-[0.75rem] text-[var(--fg-muted)]">Selected: {cvName}</p>}

      <Field
        label="Anything you want us to read first"
        hint="Optional. The applications that get read are the ones that say something specific."
        error={errors.coverLetter}
      >
        {(p) => <Textarea {...p} name="coverLetter" rows={6} />}
      </Field>

      {state.status === 'error' && state.message && (
        <p role="alert" className="rounded-[var(--radius-md)] border border-[var(--color-danger)] bg-[color-mix(in_srgb,var(--color-danger)_8%,transparent)] px-4 py-3 text-[0.875rem] text-[var(--color-danger)]">
          {state.message}
        </p>
      )}

      <div className="flex items-center gap-4">
        <Button type="submit" variant="accent" size="lg" loading={busy}>
          {state.status === 'uploading' ? 'Uploading CV…' : state.status === 'sending' ? 'Sending…' : 'Apply'}
        </Button>
        <p className="text-[0.8125rem] text-[var(--fg-muted)]">
          We read every application ourselves.
        </p>
      </div>
    </form>
  );
}
