import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { PageId } from '../data/types';

export interface BreadcrumbItem {
  label: string;
  page?: PageId;
  seasonYear?: number;
}

export const Breadcrumbs: React.FC<{
  items: BreadcrumbItem[];
  onNavigate: (page: PageId, seasonYear?: number) => void;
}> = ({ items, onNavigate }) => {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-[#071226]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-2.5 text-xs text-[#B6C0D1] sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1 font-medium text-[#F9CD05] transition-colors hover:text-[#FFE159]"
        >
          <Home className="h-3.5 w-3.5" />
          Home
        </button>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              <ChevronRight className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
              {item.page && !isLast ? (
                <button
                  type="button"
                  onClick={() => onNavigate(item.page!, item.seasonYear)}
                  className="font-medium text-[#F7F1E1] transition-colors hover:text-[#F9CD05]"
                >
                  {item.label}
                </button>
              ) : (
                <span className="font-semibold text-[#F9CD05]" aria-current="page">
                  {item.label}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
