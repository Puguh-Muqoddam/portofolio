export default function BrandMark({ className = 'h-7 w-auto', colorizeOnHover = true }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 52 32"
      width="52"
      height="32"
      aria-hidden="true"
      className={`brand-pm-mark ${colorizeOnHover ? 'brand-pm-interactive' : ''} ${className}`}
    >
      {/* Architectural editorial P with subtle crisp serifs */}
      <path
        d="M1.5 5 H13.2 C17.8 5 20.6 7.4 20.6 11.6 C20.6 15.8 17.8 18.2 13.2 18.2 H8.1 V25.1 H11.0 V27 H1.5 V25.1 H4.0 V6.9 H1.5 V5 Z M8.1 7.6 V15.5 H12.6 C15.1 15.5 16.4 14.1 16.4 11.6 C16.4 9.0 15.1 7.6 12.6 7.6 H8.1 Z"
        fill="currentColor"
        fillRule="evenodd"
      />
      {/* Slanted geometric M: right-triangle pillar + two parallel Anthropic-angle bars */}
      <polygon className="pm-stroke-1" points="24,5 33.5,27 24,27" fill="currentColor" />
      <polygon className="pm-stroke-2" points="27.4,5 31.7,5 41.2,27 36.9,27" fill="currentColor" />
      <polygon className="pm-stroke-3" points="35.2,5 39.5,5 49.0,27 44.7,27" fill="currentColor" />
    </svg>
  );
}
