import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-shell pt-10 pb-6 md:pt-14">
      <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">{eyebrow}</p>
      <h1 className="mt-2 max-w-3xl text-4xl leading-[1.05] font-extrabold text-balance text-foreground md:text-5xl">
        {title}
      </h1>
      {children ? (
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{children}</p>
      ) : null}
    </section>
  );
}

export function Section({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("page-shell py-6", className)}>
      <h2 className="text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
      {subtitle ? <p className="mt-1 max-w-3xl text-muted-foreground">{subtitle}</p> : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function InfoCard({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={cn("surface-card p-5", className)}>
      <h3 className="text-lg leading-snug font-bold text-foreground">{title}</h3>
      <div className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{children}</div>
    </article>
  );
}

export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
