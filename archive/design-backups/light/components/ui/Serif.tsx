/** Italic editorial accent used inside headings. */
export function Serif({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <em className={`font-serif font-normal italic ${className}`}>{children}</em>;
}
