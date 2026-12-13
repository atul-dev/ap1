import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Confidence, UsageLabel } from '../../types/content';

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(' ');
}

type Variant = 'primary' | 'secondary' | 'ghost' | 'accent' | 'danger';
const variants: Record<Variant, string> = {
  primary: 'bg-pine-700 text-white hover:bg-pine-800 shadow-sm shadow-pine-900/20',
  accent: 'bg-marigold-400 text-stone-900 hover:bg-marigold-300 shadow-sm shadow-marigold-700/20',
  secondary: 'bg-white text-pine-800 ring-1 ring-stone-200 hover:bg-stone-100',
  ghost: 'text-pine-700 hover:bg-pine-50',
  danger: 'bg-buransh-500 text-white hover:bg-buransh-600',
};
const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 min-h-11';

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button {...props} className={cx(base, variants[variant], className)} />;
}

export function ButtonLink({
  to,
  variant = 'primary',
  className,
  children,
}: {
  to: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={cx(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200/70', className)}>{children}</div>;
}

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-6 sm:mb-8">
      {eyebrow && <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-marigold-600">{eyebrow}</p>}
      <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-stone-600">{children}</div>}
    </header>
  );
}

export function ProgressBar({ value, className, label }: { value: number; className?: string; label?: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div
      className={cx('h-2.5 w-full overflow-hidden rounded-full bg-stone-200', className)}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className="h-full rounded-full bg-gradient-to-r from-pine-500 to-pine-400 transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function ProgressRing({ value, size = 56, children }: { value: number; size?: number; children?: ReactNode }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={6} className="fill-none stroke-stone-200" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={6}
          strokeLinecap="round"
          className="fill-none stroke-pine-500 transition-all"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
        />
      </svg>
      <span className="absolute text-xs font-semibold text-stone-700">{children}</span>
    </div>
  );
}

const confidenceStyle: Record<Confidence, string> = {
  high: 'bg-pine-50 text-pine-700 ring-pine-200',
  medium: 'bg-marigold-50 text-marigold-700 ring-marigold-200',
  low: 'bg-buransh-50 text-buransh-600 ring-buransh-100',
};
const confidenceText: Record<Confidence, string> = {
  high: 'Well attested',
  medium: 'Attested',
  low: 'Needs checking',
};

export function ConfidenceBadge({ level }: { level: Confidence }) {
  return (
    <span
      className={cx('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1', confidenceStyle[level])}
      title={`Source confidence: ${level}`}
    >
      {confidenceText[level]}
    </span>
  );
}

export const labelText: Record<UsageLabel, string> = {
  common: 'Commonly understood',
  alternative: 'Alternative form',
  'region-specific': 'Region-specific',
  traditional: 'Traditional',
  informal: 'Informal',
  respectful: 'Respectful',
  loanword: 'Loanword',
};

export function LabelBadge({ label, dialect }: { label: UsageLabel; dialect?: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-semibold text-sky-500 ring-1 ring-sky-300/60">
      {labelText[label]}
      {dialect ? ` · ${dialect}` : ''}
    </span>
  );
}

export function VerifiedBadge({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="inline-flex items-center rounded-full bg-pine-700 px-2 py-0.5 text-[11px] font-semibold text-white">
      ✓ Speaker-verified
    </span>
  ) : (
    <span
      className="inline-flex items-center rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-500 ring-1 ring-stone-200"
      title="Taken from published sources; not yet checked by a native speaker for this course."
    >
      Not yet verified
    </span>
  );
}

export function EmptyState({
  title,
  children,
  icon = '🏔️',
  as: Heading = 'h3',
}: {
  title: string;
  children?: ReactNode;
  icon?: string;
  /** Heading level; use h1 when the empty state is the whole page. */
  as?: 'h1' | 'h2' | 'h3';
}) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-stone-200 bg-white/60 p-8 text-center">
      <div className="mb-2 text-3xl" aria-hidden>
        {icon}
      </div>
      <Heading className="text-lg font-semibold">{title}</Heading>
      {children && <div className="mx-auto mt-2 max-w-md text-sm text-stone-600">{children}</div>}
    </div>
  );
}

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'caution' | 'tip'; children: ReactNode }) {
  const styles = {
    info: 'bg-sky-100/60 text-stone-700 ring-sky-300/50',
    caution: 'bg-marigold-50 text-stone-700 ring-marigold-200',
    tip: 'bg-pine-50 text-stone-700 ring-pine-200',
  } as const;
  const icon = { info: 'ℹ️', caution: '⚠️', tip: '💡' } as const;
  return (
    <div className={cx('flex gap-3 rounded-xl p-4 text-sm leading-relaxed ring-1', styles[tone])}>
      <span aria-hidden>{icon[tone]}</span>
      <div>{children}</div>
    </div>
  );
}
