export const P_GLYPH_PATH =
  'M12 16 H126 C178 16 204 42 204 86 C204 130 178 156 126 156 H76 V202 Q76 212 90 214 H106 V224 H12 V214 H28 Q40 212 40 202 V38 Q40 28 28 26 H12 Z M76 40 V132 H120 C149 132 163 116 163 86 C163 56 149 40 120 40 Z';

export const M_STROKE_1_PATH =
  'M10 21 Q10 15 15 20 L104 218 Q107 224 100 224 H16 Q10 224 10 218 Z';

export const M_STROKE_2_PATH =
  'M50 16 H84 Q89 16 91 21 L179 219 Q181 224 176 224 H142 Q137 224 135 219 L47 21 Q45 16 50 16 Z';

export const M_STROKE_3_PATH =
  'M128 16 H162 Q167 16 169 21 L257 219 Q259 224 254 224 H220 Q215 224 213 219 L125 21 Q123 16 128 16 Z';

export function AnchorP({ className = 'h-[19px] w-auto shrink-0' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 216 240"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className={`brand-pm-mark ${className}`}
    >
      <path d={P_GLYPH_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export function AnchorSlantedM({ className = 'h-[19px] w-auto shrink-0' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 268 240"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className={`brand-pm-mark brand-pm-interactive pm-anchor-m ${className}`}
    >
      <path className="pm-stroke-1" d={M_STROKE_1_PATH} fill="currentColor" />
      <path className="pm-stroke-2" d={M_STROKE_2_PATH} fill="currentColor" />
      <path className="pm-stroke-3" d={M_STROKE_3_PATH} fill="currentColor" />
    </svg>
  );
}

export default function BrandMark({ className = 'h-6 w-auto', colorizeOnHover = true }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 510 240"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className={`brand-pm-mark ${colorizeOnHover ? 'brand-pm-interactive' : ''} ${className}`}
    >
      <path d={P_GLYPH_PATH} fill="currentColor" fillRule="evenodd" />
      <g transform="translate(232, 0)">
        <path className="pm-stroke-1" d={M_STROKE_1_PATH} fill="currentColor" />
        <path className="pm-stroke-2" d={M_STROKE_2_PATH} fill="currentColor" />
        <path className="pm-stroke-3" d={M_STROKE_3_PATH} fill="currentColor" />
      </g>
    </svg>
  );
}
