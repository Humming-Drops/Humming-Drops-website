/** The brand's drop shape, used as a quiet list marker. */
export function Drop({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 16" aria-hidden="true" className={className} fill="currentColor">
      <path d="M6 0C6 0 0 6.6 0 10.2A6 5.8 0 0 0 12 10.2C12 6.6 6 0 6 0Z" />
    </svg>
  );
}
