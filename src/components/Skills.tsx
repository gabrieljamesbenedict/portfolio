import { Section } from './Section';
import type { SkillGroup } from '../data/portfolio';

interface SkillsProps {
  groups: SkillGroup[];
}

export function Skills({ groups }: SkillsProps) {
  return (
    <Section id="skills" heading="Skills" index="03">
      <dl className="skills-list">
        {groups.map((group) => (
          <div key={group.category} className="skills-row">
            <dt className="skills-row__category">{group.category}</dt>
            <dd className="skills-row__items">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
