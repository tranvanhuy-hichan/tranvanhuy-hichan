'use client';
import { usePortfolio } from '@/lib/portfolio/store';
import { withBase } from '@/lib/site';
import CountUp from '../ui/CountUp';
import { IconDownload, IconMail } from '../icons/Icons';
import { STACK } from './SkillsSection';

/** Dải số liệu (đếm lên khi cuộn tới), thẻ thông tin nhanh cho nhà tuyển dụng và băng chuyền công nghệ. */
export default function StatsSection() {
  const store = usePortfolio();
  const isVi = store.locale === 'vi';
  const p = store.personal;
  const stats: { value: string; label: string }[] = store.stats || [];
  const loop = [...STACK, ...STACK];

  return (
    <section aria-label={isVi ? 'Tổng quan' : 'Overview'} className="relative px-4 sm:px-6 pb-6 sm:pb-10">
      <div className="max-w-[var(--page-max)] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <div key={s.label} data-stagger className="pf-card pf-card-hover px-4 py-3 sm:py-4 text-center fade-up" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="pf-heading pf-gradient-text text-xl sm:text-2xl lg:text-3xl leading-snug pb-0.5 tabular-nums">
                <CountUp value={s.value} />
              </div>
              <p className="mt-0.5 text-xs font-semibold pf-soft">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="pf-card mt-3 px-4 py-3 fade-up hidden sm:flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
            <span className="pf-chip">Software / AI Engineer (Intern – Fresher)</span>
            <span className="pf-chip">{p.location}</span>
          </div>
          <div className="flex gap-2 shrink-0">
            <a href={withBase(p.cv)} download className="pf-btn pf-shine">
              <IconDownload className="w-4 h-4" />
              <span>{store.ui.downloadCv || (isVi ? 'Tải CV' : 'Download CV')}</span>
            </a>
            <a href={`mailto:${p.email}`} className="pf-btn-ghost">
              <IconMail className="w-4 h-4" />
              <span>{isVi ? 'Gửi email' : 'Email me'}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[var(--page-max)] mx-auto mt-6 sm:mt-8 shop-marquee-mask overflow-hidden" aria-hidden="true">
        <div className="animate-shop-marquee gap-2 pr-2">
          {loop.map((s, i) => (
            <span key={`${s.name}-${i}`} className="inline-flex items-center gap-2 rounded bg-[#222] px-3 py-1.5 text-sm font-semibold text-white shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://cdn.simpleicons.org/${s.icon}/${s.color}`} alt="" className="h-4 w-4" loading="lazy" />
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
