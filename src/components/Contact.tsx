import { Section } from './Section';
import type { ProfileLink } from '../data/portfolio';

interface ContactProps {
  prompt: string;
  email: string;
  profiles: ProfileLink[];
}

export function Contact({ prompt, email, profiles }: ContactProps) {
  const secondaryProfiles = profiles.filter((p) => p.label !== 'Email');

  return (
    <Section id="contact" heading="Contact Me" index="05">
      <p className="contact__text">{prompt}</p>
      <a href={`mailto:${email}`} className="contact__email">
        {email}
      </a>
      <ul className="contact__profiles" aria-label="Additional contact links">
        {secondaryProfiles.map((profile) => (
          <li key={profile.label}>
            <a
              href={profile.href}
              target={profile.external ? '_blank' : undefined}
              rel={profile.external ? 'noopener noreferrer' : undefined}
            >
              {profile.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
