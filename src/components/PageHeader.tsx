import React from 'react';
import { BreadcrumbItem, Breadcrumbs } from './Breadcrumbs';

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  description,
  breadcrumbs,
  actions,
}) => {
  return (
    <section className="relative border-b border-emerald-950/10 pt-8 pb-12 sm:pt-10 sm:pb-14 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <img
          src="/images/hero-formation-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-100"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-950/10">
          <Breadcrumbs items={breadcrumbs} className="mb-5" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F7FAF7] border border-emerald-950/10 text-[#073317] text-xs font-extrabold uppercase tracking-wider shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#65B32E]" />
                <span>{badge}</span>
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#073317] leading-[1.12] tracking-tight">
                {title}
              </h1>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl border-l-4 border-[#65B32E] pl-4">
                {description}
              </p>
            </div>

            {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
          </div>
        </div>
      </div>
    </section>
  );
};
