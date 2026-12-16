/** The VT monogram. The same outline is what the hero sculpture resolves into. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 19.5 10" className={className} fill="currentColor" aria-hidden="true">
      <path d="M0 0h2.8l2.6 7.4L8 0h2.8L7 10H3.8zM11.5 0h8v2.6h-3.1V10h-2.8V2.6h-3.09z" />
    </svg>
  );
}
