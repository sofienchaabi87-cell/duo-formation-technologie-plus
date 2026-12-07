import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  return (
    <nav aria-label="Fil d'Ariane" className={`flex items-center ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-500">
        <li className="flex items-center">
          <Link
            to={APP_ROUTES.home}
            className="inline-flex items-center gap-1.5 text-gray-600 hover:text-[#073317] transition-colors rounded-lg px-2 py-1 hover:bg-emerald-50"
          >
            <Home className="w-3.5 h-3.5 text-[#65B32E]" />
            <span>Accueil</span>
          </Link>
        </li>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" aria-hidden="true" />
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="px-2 py-1 rounded-lg bg-emerald-50/80 text-[#073317] font-bold"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="px-2 py-1 rounded-lg text-gray-600 hover:text-[#073317] hover:bg-emerald-50 transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
