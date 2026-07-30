import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        {eyebrow ? (
          <span className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold tracking-wide text-secondary-foreground uppercase">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        {subtitle ? <p className="mt-3 text-base text-muted-foreground">{subtitle}</p> : null}
      </div>
      {action}
    </Reveal>
  );
}