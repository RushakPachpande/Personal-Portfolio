import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

import { ChevronDown } from 'lucide-react';
type AdminSectionProps = {
  title: string;
  description?: string;
  className?: string;
  collapsible?: boolean;
  children: ReactNode;
};

export function AdminSection({
  title,
  description,
  collapsible = false,
  className,
  children,
}: AdminSectionProps) {
  const [open, setOpen] = useState(!collapsible);
  return (
    <section
      className={cn(
        'glass @container/section flex min-w-0 flex-col gap-4 rounded-2xl p-3.5 @min-[36rem]/editor:p-5',
        className
      )}
    >
      <div>
        <h2 className="font-display text-lg font-semibold">
          {collapsible ? (
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-between gap-2 text-left"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {title}
              <ChevronDown
                className={cn('size-5 shrink-0', open && 'rotate-180')}
              />
            </button>
          ) : (
            title
          )}
        </h2>
        {description && open && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {open && children}
    </section>
  );
}

type PageHeaderProps = {
  title: string;
  description: string;
  actions?: ReactNode;
};

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 @min-[38rem]/editor:flex-row @min-[38rem]/editor:items-end @min-[38rem]/editor:justify-between">
      <div>
        <p className="font-mono text-xs tracking-[0.2em] text-soft-cyan uppercase">
          Studio
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          {description}
        </p>
      </div>
      {actions}
    </div>
  );
}
