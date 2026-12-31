// Server-safe admin building blocks (no hooks), usable from Server and Client Components.
// Interactive pieces (dialogs, drawers, labelled filters) live in ./ui.tsx.

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Loader2,
  RefreshCw,
  type LucideIcon,
} from 'lucide-react';

/* ───────────── Buttons ───────────── */

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'danger'
  | 'danger-outline'
  | 'link'
  // Legacy names used by older screens, mapped onto the admin styles
  | 'default'
  | 'premium'
  | 'outline'
  | 'destructive';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'default' | 'sm' | 'lg' | 'icon';
  loading?: boolean;
}

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-[#C99B4E] text-[#2B1A12] hover:bg-[#D7AC62] border border-[#B8893D] shadow-sm',
  default: 'bg-[#C99B4E] text-[#2B1A12] hover:bg-[#D7AC62] border border-[#B8893D] shadow-sm',
  premium: 'bg-[#C99B4E] text-[#2B1A12] hover:bg-[#D7AC62] border border-[#B8893D] shadow-sm',
  secondary: 'bg-white text-[#2B1A12] border border-[#E6D9C5] hover:border-[#C99B4E] hover:bg-[#FBF6EC]',
  outline: 'bg-white text-[#2B1A12] border border-[#E6D9C5] hover:border-[#C99B4E] hover:bg-[#FBF6EC]',
  ghost: 'bg-transparent text-[#49372B] hover:bg-[#F1E7D6] hover:text-[#2B1A12]',
  danger: 'bg-[#C74747] text-white hover:bg-[#B23C3C] border border-[#B23C3C]',
  destructive: 'bg-[#C74747] text-white hover:bg-[#B23C3C] border border-[#B23C3C]',
  'danger-outline': 'bg-white text-[#B23C3C] border border-[#EBC9C4] hover:bg-[#FBEDEB] hover:border-[#C74747]',
  link: 'bg-transparent text-[#8F6526] hover:underline underline-offset-4 px-0 h-auto',
};

const sizeClass = {
  default: 'h-10 px-4 text-sm gap-2',
  sm: 'h-8 px-3 text-[13px] gap-1.5',
  lg: 'h-12 px-6 text-base gap-2',
  icon: 'h-9 w-9 p-0',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', loading, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      suppressHydrationWarning
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-semibold whitespace-nowrap transition-colors cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variant !== 'link' && sizeClass[size],
        variantClass[variant],
        className,
      )}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
      {children}
    </button>
  ),
);
Button.displayName = 'AdminButton';

/** Link styled as a button. */
export function ButtonLink({
  href,
  variant = 'secondary',
  size = 'default',
  className,
  children,
  ...rest
}: { href: string; variant?: ButtonVariant; size?: ButtonProps['size'] } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  'href'
>) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = cn(
    'inline-flex items-center justify-center rounded-lg font-semibold whitespace-nowrap transition-colors',
    variant !== 'link' && sizeClass[size],
    variantClass[variant],
    className,
  );
  if (external) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

/** Icon-only button. Always needs a label, shown as a tooltip and read by screen readers. */
export function IconButton({
  label,
  icon: Icon,
  tone = 'default',
  className,
  ...props
}: { label: string; icon: LucideIcon; tone?: 'default' | 'danger' } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed',
        tone === 'danger'
          ? 'border-[#EBC9C4] text-[#B23C3C] bg-white hover:bg-[#FBEDEB]'
          : 'border-[#E6D9C5] text-[#49372B] bg-white hover:border-[#C99B4E] hover:text-[#2B1A12]',
        className,
      )}
      {...props}
    >
      <Icon className="w-4 h-4" aria-hidden />
    </button>
  );
}

/* ───────────── Page structure ───────────── */

export function PageHeader({
  title,
  description,
  actions,
  back,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        {back && (
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#76685C] hover:text-[#2B1A12] mb-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden /> {back.label}
          </Link>
        )}
        <h1 className="font-serif text-[1.75rem] leading-tight text-[#2B1A12]">{title}</h1>
        {description && <p className="mt-1 text-[15px] text-[#76685C] max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

export function Card({
  className,
  children,
  as: Tag = 'section',
  ...rest
}: { as?: 'section' | 'div' | 'article' } & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={cn('bg-white border border-[#E6D9C5] rounded-xl', className)} {...rest}>
      {children}
    </Tag>
  );
}

export function CardHeader({
  title,
  description,
  action,
  icon: Icon,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-3">
      <div className="min-w-0">
        <h2 className="text-base font-semibold text-[#2B1A12] font-sans flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4 text-[#8F6526]" aria-hidden />}
          {title}
        </h2>
        {description && <p className="text-sm text-[#76685C] mt-0.5">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/* ───────────── Summary cards ───────────── */

type Tone = 'neutral' | 'gold' | 'warning' | 'success' | 'error';

const toneDot: Record<Tone, string> = {
  neutral: 'bg-[#2B1A12]',
  gold: 'bg-[#C99B4E]',
  warning: 'bg-[#D18B28]',
  success: 'bg-[#21865A]',
  error: 'bg-[#C74747]',
};

const toneIcon: Record<Tone, string> = {
  neutral: 'bg-[#F1E7D6] text-[#2B1A12]',
  gold: 'bg-[#F6EBD6] text-[#8F6526]',
  warning: 'bg-[#FBEFD9] text-[#9A5F10]',
  success: 'bg-[#E3F3EA] text-[#1A6E49]',
  error: 'bg-[#FBEDEB] text-[#A83838]',
};

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = 'neutral',
  href,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  icon: LucideIcon;
  tone?: Tone;
  href?: string;
}) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[#49372B]">{label}</span>
        <span className={cn('w-8 h-8 rounded-lg flex items-center justify-center', toneIcon[tone])}>
          <Icon className="w-4 h-4" aria-hidden />
        </span>
      </div>
      <p className="mt-3 text-3xl font-semibold tabular-nums text-[#2B1A12] leading-none">{value}</p>
      {hint && <p className="mt-2 text-[13px] text-[#76685C]">{hint}</p>}
    </>
  );
  const cls =
    'block bg-white border border-[#E6D9C5] rounded-xl p-4 transition-colors';
  return href ? (
    <Link href={href} className={cn(cls, 'hover:border-[#C99B4E]')}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/* ───────────── Status badges ───────────── */

// One colour language across modules:
// amber = waiting on the clinic, gold = in hand, green = done, red = cancelled.
const statusTone: Record<string, Tone> = {
  Pending: 'warning',
  New: 'warning',
  Confirmed: 'gold',
  'In Progress': 'gold',
  Scheduled: 'gold',
  Completed: 'success',
  Resolved: 'success',
  Published: 'success',
  Active: 'success',
  Sent: 'success',
  Cancelled: 'error',
  Failed: 'error',
  Draft: 'neutral',
  Archived: 'neutral',
  Inactive: 'neutral',
  Expired: 'neutral',
  NotConfigured: 'neutral',
  Skipped: 'neutral',
};

const badgeTone: Record<Tone, string> = {
  neutral: 'bg-[#F1ECE4] text-[#5A4A3E] border-[#E2D8C9]',
  gold: 'bg-[#F6EBD6] text-[#7A5520] border-[#E9D3A9]',
  warning: 'bg-[#FDF1DC] text-[#8E560E] border-[#F2D7A6]',
  success: 'bg-[#E3F3EA] text-[#17654A] border-[#BFE3CF]',
  error: 'bg-[#FBEDEB] text-[#A33636] border-[#F0CBC6]',
};

const statusLabel: Record<string, string> = { NotConfigured: 'Not configured' };

export function StatusBadge({ status, label, className }: { status: string; label?: string; className?: string }) {
  const tone = statusTone[status] ?? 'neutral';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-semibold whitespace-nowrap',
        badgeTone[tone],
        className,
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', toneDot[tone])} aria-hidden />
      {label ?? statusLabel[status] ?? status}
    </span>
  );
}

export function statusToneOf(status: string): Tone {
  return statusTone[status] ?? 'neutral';
}
export { toneDot };

/* ───────────── Form controls ───────────── */

const controlBase =
  'w-full rounded-lg border border-[#E6D9C5] bg-white text-[15px] text-[#2B1A12] placeholder:text-[#9C8E80] ' +
  'focus:outline-none focus:border-[#C99B4E] focus:ring-2 focus:ring-[#C99B4E]/25 disabled:bg-[#F7F2EA] disabled:text-[#76685C]';

export const inputClass = cn(controlBase, 'h-10 px-3');

export function Field({
  label,
  hint,
  error,
  htmlFor,
  required,
  children,
  className,
}: {
  label: string;
  hint?: React.ReactNode;
  error?: string | null;
  htmlFor?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-[#2B1A12]">
        {label}
        {required && <span className="text-[#C74747]"> *</span>}
      </label>
      {children}
      {error ? (
        <p className="text-[13px] text-[#A33636]">{error}</p>
      ) : (
        hint && <p className="text-[13px] text-[#76685C]">{hint}</p>
      )}
    </div>
  );
}

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} className={cn(inputClass, className)} {...props} />,
);
Input.displayName = 'AdminInput';

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(controlBase, 'px-3 py-2.5 min-h-[110px] leading-relaxed', className)} {...props} />
  ),
);
Textarea.displayName = 'AdminTextarea';

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(controlBase, 'h-10 pl-3 pr-8 cursor-pointer', className)} {...props}>
      {children}
    </select>
  );
}

export function SegmentedTabs<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; count?: number }[];
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer',
              active
                ? 'bg-[#2B1A12] text-white border-[#2B1A12]'
                : 'bg-white text-[#49372B] border-[#E6D9C5] hover:border-[#C99B4E]',
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span
                className={cn(
                  'min-w-5 px-1.5 rounded-full text-xs tabular-nums',
                  active ? 'bg-white/15 text-[#E8C77E]' : 'bg-[#F4ECDF] text-[#76685C]',
                )}
              >
                {o.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ───────────── Tables ───────────── */

export function DataTable({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full text-left text-sm border-collapse">{children}</table>
    </div>
  );
}

export function Th({
  children,
  className,
  sortable,
  sorted,
  onSort,
}: {
  children?: React.ReactNode;
  className?: string;
  sortable?: boolean;
  sorted?: 'asc' | 'desc' | false;
  onSort?: () => void;
}) {
  return (
    <th
      scope="col"
      aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined}
      className={cn(
        'px-4 py-3 text-[13px] font-semibold text-[#76685C] bg-[#FBF7F0] border-b border-[#E6D9C5] whitespace-nowrap',
        className,
      )}
    >
      {sortable ? (
        <button type="button" onClick={onSort} className="inline-flex items-center gap-1 hover:text-[#2B1A12] cursor-pointer">
          {children}
          <span aria-hidden className="text-[10px]">
            {sorted === 'asc' ? '▲' : sorted === 'desc' ? '▼' : '↕'}
          </span>
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export function Td({ children, className, ...rest }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={cn('px-4 py-3.5 border-b border-[#F0E7DA] align-middle text-[#49372B]', className)} {...rest}>
      {children}
    </td>
  );
}

export function Pagination({
  page,
  pageSize,
  total,
  onPage,
}: {
  page: number;
  pageSize: number;
  total: number;
  onPage: (p: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (total === 0) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-[#76685C]">
      <span>
        Showing <strong className="text-[#2B1A12] font-semibold">{from}–{to}</strong> of {total}
      </span>
      {pages > 1 && (
        <div className="flex items-center gap-1.5">
          <IconButton label="Previous page" icon={ChevronLeft} disabled={page <= 1} onClick={() => onPage(page - 1)} />
          <span className="px-2 tabular-nums">
            Page {page} of {pages}
          </span>
          <IconButton label="Next page" icon={ChevronRight} disabled={page >= pages} onClick={() => onPage(page + 1)} />
        </div>
      )}
    </div>
  );
}

/* ───────────── States ───────────── */

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center text-center px-6 py-12">
      <span className="w-11 h-11 rounded-full bg-[#F4ECDF] text-[#8F6526] flex items-center justify-center">
        <Icon className="w-5 h-5" aria-hidden />
      </span>
      <p className="mt-3 font-semibold text-[#2B1A12]">{title}</p>
      {description && <p className="mt-1 text-sm text-[#76685C] max-w-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-xl border border-[#F0CBC6] bg-[#FBEDEB] p-4 text-sm text-[#7E2A2A]">
      <AlertTriangle className="w-5 h-5 shrink-0 text-[#C74747]" aria-hidden />
      <div className="flex-1">
        <p className="font-semibold">Something went wrong</p>
        <p className="mt-0.5">{message}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          <RefreshCw className="w-3.5 h-3.5" /> Try again
        </Button>
      )}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-md bg-[#EFE6D8]', className)} />;
}

export function LoadingRows({ rows = 5 }: { rows?: number }) {
  return (
    <div className="p-4 space-y-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-4 w-1/5" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      ))}
    </div>
  );
}

export function Notice({
  tone = 'neutral',
  children,
  icon: Icon,
}: {
  tone?: Tone;
  children: React.ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className={cn('flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm', badgeTone[tone])}>
      {Icon && <Icon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />}
      <div className="flex-1">{children}</div>
    </div>
  );
}

/** Label/value row for detail panels. */
export function DetailRow({ label, children, icon: Icon }: { label: string; children: React.ReactNode; icon?: LucideIcon }) {
  return (
    <div className="flex gap-3 py-2.5 border-b border-[#F0E7DA] last:border-b-0">
      {Icon && <Icon className="w-4 h-4 mt-0.5 shrink-0 text-[#8F6526]" aria-hidden />}
      <dt className="w-36 shrink-0 text-sm text-[#76685C]">{label}</dt>
      <dd className="flex-1 min-w-0 text-sm text-[#2B1A12] break-words">{children}</dd>
    </div>
  );
}
