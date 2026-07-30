export function Logo({ className = "size-9" }: { className?: string }) {
  return (
    <span
      className={`${className} grid shrink-0 place-items-center rounded-2xl surface-forest shadow-soft`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path d="M2 19h20L14 6l-4 6-2-2-6 9Z" fill="currentColor" opacity="0.9" />
        <path d="M17.5 3 21 10h-7l3.5-7Z" fill="currentColor" opacity="0.55" />
      </svg>
    </span>
  );
}