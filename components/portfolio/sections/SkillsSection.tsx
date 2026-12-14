'use client';
import SectionTitle from '../ui/SectionTitle';
import { usePortfolio } from '@/lib/portfolio/store';

/** Cùng danh sách và kiểu hiển thị với phần Tech Stack trong README: một hàng huy hiệu tối, logo + tên. */
export const STACK: { name: string; icon: string; color: string }[] = [
  { name: 'Java', icon: 'openjdk', color: 'ffffff' },
  { name: 'TypeScript', icon: 'typescript', color: '3178C6' },
  { name: 'Python', icon: 'python', color: '3776AB' },
  { name: 'Spring Boot', icon: 'springboot', color: '6DB33F' },
  { name: 'Frappe', icon: 'frappe', color: '0089FF' },
  { name: 'Next.js', icon: 'nextdotjs', color: 'ffffff' },
  { name: 'React', icon: 'react', color: '61DAFB' },
  { name: 'Capacitor', icon: 'capacitor', color: '119EFF' },
  { name: 'PostgreSQL', icon: 'postgresql', color: '6F9BEF' },
  { name: 'PostGIS', icon: 'postgresql', color: '5B8DB8' },
  { name: 'Redis', icon: 'redis', color: 'FF4438' },
  { name: 'Linux', icon: 'linux', color: 'FCC624' },
  { name: 'Docker', icon: 'docker', color: '2496ED' },
  { name: 'GitHub Actions', icon: 'githubactions', color: '2088FF' },
  { name: 'Agentic AI', icon: 'probot', color: '10A37F' },
];

export default function SkillsSection() {
  const store = usePortfolio();
  return (
    <section id="skills" className="relative py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-[var(--page-max)] mx-auto">
        <SectionTitle
          title={store.ui.skillsTitle || 'Tech Stack'}
          subtitle={store.ui.skillsSubtitle || 'Technologies & Tools'}
          description={store.ui.skillsDesc || 'Production-tested technologies, frameworks, databases, and infrastructure I work with'}
        />
        <ul className="flex flex-wrap justify-center gap-2 fade-up">
          {STACK.map((s, i) => (
            <li
              key={`${s.name}-${i}`}
              className="inline-flex items-center gap-2 rounded bg-[#222] px-3 py-1.5 text-sm font-semibold text-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://cdn.simpleicons.org/${s.icon}/${s.color}`} alt="" className="h-4 w-4 shrink-0" loading="lazy" />
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
