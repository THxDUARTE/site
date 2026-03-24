import { ScrollReveal } from "./ScrollReveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12">
      {eyebrow && (
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
        </ScrollReveal>
      )}
      <ScrollReveal delay={0.05}>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl" style={{ textWrap: "balance" as any }}>
          {title}
        </h2>
      </ScrollReveal>
      {description && (
        <ScrollReveal delay={0.1}>
          <p className="mt-4 max-w-lg text-muted-foreground">{description}</p>
        </ScrollReveal>
      )}
    </div>
  );
}
