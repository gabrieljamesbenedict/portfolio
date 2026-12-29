import { useEffect, useRef, useState } from 'react';
import { Section } from './Section';
import type { ProfileLink } from '../data/portfolio';

interface ContactProps {
  prompt: string;
  email: string;
  profiles: ProfileLink[];
}

function displayUrl(href: string) {
  return href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export function Contact({ prompt, email, profiles }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const otherProfiles = profiles.filter((p) => p.label !== 'Email');

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable; mailto link still works */
    }
  }

  return (
    <Section id="contact" heading="Contact Me" index="05">
      <p className="contact__text">{prompt}</p>
      <dl className="contact__list">
        <div className="skills-row">
          <dt className="skills-row__category">Email</dt>
          <dd className="skills-row__items contact__value">
            <a href={`mailto:${email}`}>{email}</a>
            <button type="button" className="contact__copy" onClick={copyEmail}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email copied to clipboard' : ''}
            </span>
          </dd>
        </div>
        {otherProfiles.map((profile) => (
          <div className="skills-row" key={profile.label}>
            <dt className="skills-row__category">{profile.label}</dt>
            <dd className="skills-row__items contact__value">
              <a
                href={profile.href}
                target={profile.external ? '_blank' : undefined}
                rel={profile.external ? 'noopener noreferrer' : undefined}
              >
                {displayUrl(profile.href)}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
