/** A small decorative panda that sits at the end of the chat box. */
export default function Panda({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="7.5" cy="8" r="5" fill="#1e293b" />
      <circle cx="24.5" cy="8" r="5" fill="#1e293b" />
      <ellipse cx="16" cy="18" rx="13" ry="11.5" fill="#fff" stroke="#1e293b" strokeWidth="1.2" />
      <ellipse cx="10.8" cy="16.8" rx="3.2" ry="4" transform="rotate(35 10.8 16.8)" fill="#1e293b" />
      <ellipse cx="21.2" cy="16.8" rx="3.2" ry="4" transform="rotate(-35 21.2 16.8)" fill="#1e293b" />
      <circle cx="11.5" cy="16.2" r="1.1" fill="#fff" />
      <circle cx="20.5" cy="16.2" r="1.1" fill="#fff" />
      <ellipse cx="16" cy="21.5" rx="1.8" ry="1.2" fill="#1e293b" />
      <path d="M13.8 24q1.1 1.3 2.2 0q1.1 1.3 2.2 0" fill="none" stroke="#1e293b" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}
