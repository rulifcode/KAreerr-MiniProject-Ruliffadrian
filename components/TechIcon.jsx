const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

const icons = {
  next: (
    <>
      <circle cx="16" cy="16" r="12" />
      <path d="M11 22V10l10 12V10" />
      <path d="M21 22l-4.5-5.5" />
    </>
  ),
  react: (
    <>
      <circle cx="16" cy="16" r="2.5" />
      <ellipse cx="16" cy="16" rx="12" ry="4.8" />
      <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
    </>
  ),
  javascript: (
    <>
      <rect x="6" y="6" width="20" height="20" rx="3" />
      <path d="M13 13v7c0 2-1.2 3-3 3" />
      <path d="M19 22c2 0 3-1 3-2.5 0-3-5-2-5-5 0-1.3 1-2.2 2.8-2.2 1 0 1.9.3 2.6.8" />
    </>
  ),
  css: (
    <>
      <path d="M8 5h18l-2 21-8 2-8-2L6 5" />
      <path d="M12 11h8l-.4 4H12l.4 4 3.6 1 3.6-1 .2-2" />
    </>
  ),
  html: (
    <>
      <path d="M8 5h18l-2 21-8 2-8-2L6 5" />
      <path d="M12 11h8" />
      <path d="M12.5 16h7l-.5 4-3 1-3-1-.2-2" />
    </>
  ),
  redux: (
    <>
      <path d="M21 8c1.5 1.5 2 3.5 1.5 5.5" />
      <path d="M19 22c-5 1-10-1.5-10-7 0-2 1-3.5 2.5-4.5" />
      <path d="M8 10c-1-4 2-7 6-7 2.5 0 4.5 1 5.5 3" />
      <circle cx="21.5" cy="7" r="1.5" />
      <circle cx="22" cy="15" r="1.5" />
      <circle cx="8" cy="22" r="1.5" />
    </>
  ),
  axios: (
    <>
      <path d="M16 6v20" />
      <path d="M10 12l6-6 6 6" />
      <path d="M8 20h16" />
      <path d="M6 24h4" />
    </>
  ),
  shadcn: (
    <>
      <rect x="5" y="5" width="22" height="22" rx="4" />
      <path d="M10 16h8" />
      <path d="M10 12h5" />
      <path d="M10 20h3" />
    </>
  ),
  mui: (
    <>
      <path d="M5 20V10l8-5 4 2.5" />
      <path d="M13 15V7l8 5v8" />
      <path d="M5 20l8 5 8-5" />
    </>
  ),
  framer: (
    <>
      <path d="M6 6h14v7H6z" />
      <path d="M6 13h7l7 7H6z" />
      <path d="M6 20h7v7" />
    </>
  ),
};

export default function TechIcon({ name }) {
  return <svg {...iconProps}>{icons[name]}</svg>;
}