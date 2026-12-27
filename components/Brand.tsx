interface BrandProps {
  href?: string;
}

export function Brand({ href = "#top" }: BrandProps) {
  return (
    <a className="brand" href={href} aria-label="Lectern home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 28 28" fill="none">
          <path d="M5 23h18M14 23V10M4.5 10h19L14 3.5 4.5 10ZM9 13.5h10V18H9z" />
        </svg>
      </span>
      <span className="brand-word">Lectern</span>
    </a>
  );
}
