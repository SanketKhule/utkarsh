type SectionLabelProps = {
  index: string;
  label: string;
  className?: string;
};

export function SectionLabel({ index, label, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-accent ${className}`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
      <span>
        {index} — {label}
      </span>
    </p>
  );
}
