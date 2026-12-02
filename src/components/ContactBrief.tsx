import { useState, type FormEvent } from 'react';
import { contact, contactSection } from '../content/site';

const f = contactSection.form;

/**
 * Brief builder. Composes a mailto: link with the fields in the body.
 * Without JavaScript the form falls back to a plain mailto: post.
 * To use Formspree or Web3Forms instead, see README ("Contact form").
 */
export function ContactBrief() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const company = get('company');
    const need = get('need');
    const body = [
      `${f.nameLabel}: ${get('name')}`,
      `${f.companyLabel}: ${company || '-'}`,
      `${f.needLabel}: ${need}`,
      '',
      f.descriptionLabel,
      get('description') || '-',
    ].join('\n');
    const subject = `${f.subject}: ${need}${company ? ` / ${company}` : ''}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="brief" action={`mailto:${contact.email}`} method="post" encType="text/plain" onSubmit={onSubmit}>
      <div className="field brief__half">
        <label className="label" htmlFor="brief-name">
          {f.nameLabel}
        </label>
        <input id="brief-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field brief__half">
        <label className="label" htmlFor="brief-company">
          {f.companyLabel}
        </label>
        <input id="brief-company" name="company" type="text" autoComplete="organization" />
      </div>
      <div className="field">
        <label className="label" htmlFor="brief-need">
          {f.needLabel}
        </label>
        <select id="brief-need" name="need" required defaultValue="">
          <option value="" disabled>
            {f.needPlaceholder}
          </option>
          {f.needOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label className="label" htmlFor="brief-description">
          {f.descriptionLabel}
        </label>
        <textarea id="brief-description" name="description" rows={3} aria-describedby="brief-hint" />
        <span id="brief-hint" className="field__hint">
          {f.descriptionHint}
        </span>
      </div>
      <div className="brief__actions">
        <button className="btn btn--primary" type="submit">
          {f.submit}
          <span className="btn__arrow" aria-hidden="true">
            →
          </span>
        </button>
        <p className="field__hint" role="status">
          {sent ? f.sentNote : ''}
        </p>
      </div>
    </form>
  );
}
