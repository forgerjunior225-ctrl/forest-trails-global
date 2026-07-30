import { motion } from "motion/react";

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-14">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-90"
        style={{ backgroundImage: "var(--gradient-sunset)" }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-background/72" />
      <div className="mx-auto max-w-7xl px-5">
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
        >
          {title}
        </motion.h1>
        {subtitle ? (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-3 max-w-2xl text-lg text-muted-foreground"
          >
            {subtitle}
          </motion.p>
        ) : null}
        {children}
      </div>
    </section>
  );
}