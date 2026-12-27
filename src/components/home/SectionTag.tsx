/** Small label with a line, above each section title. */
export function SectionTag({
  children,
  className,
  lineClassName = "bg-gold",
  textClassName = "text-muted-foreground",
}: {
  children: string;
  className: string;
  lineClassName?: string;
  textClassName?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`h-px w-12 ${lineClassName}`} />
      <span className={`text-xs uppercase tracking-[0.3em] ${textClassName}`}>{children}</span>
    </div>
  );
}
