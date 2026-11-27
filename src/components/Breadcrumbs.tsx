import React from 'react';
import {ChevronRight} from 'lucide-react';
import {Link} from '../lib/router.tsx';

export interface Crumb {
  name: string;
  path: string;
}

export function Breadcrumbs({items, light = false}: {items: Crumb[]; light?: boolean}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          light ? 'text-white/80' : 'text-[#52606D]'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />}
              {isLast ? (
                <span className={light ? 'text-white' : 'text-[#0B253A]'} aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={`hover:underline underline-offset-4 ${
                    light ? 'hover:text-white' : 'hover:text-[#0E4D7A]'
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
