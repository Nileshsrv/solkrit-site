/** Solkrit hexagonal "S" mark, traced from the brand asset at solkrit.in. */
export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 80 115" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M40 1 80 23.5 62 32 40 20 36.5 23.5 20 33.5 20 56.3 40 68.6 40 92.5 0 68.5 0 23.5ZM40 114 0 91.5 17 83 40 96.5 40 91.5 60 79.5 60 57.5 40.5 46 40 23 80 46.6 80 91.5Z" />
    </svg>
  );
}

/** Mark plus the SOLKRIT wordmark (the brand PNG used as a mask, so it follows the theme colour). */
export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-word" role="img" aria-label="Solkrit" />
    </span>
  );
}
