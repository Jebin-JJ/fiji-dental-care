import * as React from 'react';

/**
 * Line icons for dental treatments. Lucide has no tooth glyphs, so these are
 * drawn on the same 24px grid with the same stroke language (1.5, round caps)
 * and sit happily alongside Lucide icons.
 */
type IconProps = React.SVGProps<SVGSVGElement> & { strokeWidth?: number };

function Base({ children, strokeWidth = 1.5, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

const TOOTH =
  'M7.5 3.5c-2.2 0-3.8 1.7-3.8 4.2 0 2 .8 3.4 1.3 5 .6 2 .7 4.3 1.3 6.2.3 1 .9 1.6 1.6 1.6.9 0 1.3-.8 1.6-2l.7-3c.2-.8.6-1.3 1.3-1.3h.6c.7 0 1.1.5 1.3 1.3l.7 3c.3 1.2.7 2 1.6 2 .7 0 1.3-.6 1.6-1.6.6-1.9.7-4.2 1.3-6.2.5-1.6 1.3-3 1.3-5 0-2.5-1.6-4.2-3.8-4.2-1.6 0-2.6.9-4.5.9s-2.9-.9-4.5-.9Z';

/** A single molar — general dentistry, "every smile". */
export function ToothIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d={TOOTH} />
    </Base>
  );
}

/** Crown, abutment and threaded post — dental implants. */
export function ImplantIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 2.5h8a2 2 0 0 1 2 2V6a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 6V4.5a2 2 0 0 1 2-2Z" />
      <path d="M10 8.5v2h4v-2" />
      <path d="M10 10.5h4l-.6 8.6L12 21.5l-1.4-2.4Z" />
      <path d="M9.9 13.3h4.2M10.1 16h3.8M10.4 18.6h3.2" />
    </Base>
  );
}

/** Molar wearing a cap line — crowns, bridges, prosthodontics. */
export function CrownIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d={TOOTH} />
      <path d="M4.6 10.2c2.3.9 4.8 1.3 7.4 1.3s5.1-.4 7.4-1.3" />
    </Base>
  );
}

/** Molar with a sparkle — cosmetic dentistry, veneers, whitening. */
export function SparkleToothIcon(props: IconProps) {
  return (
    <Base {...props}>
      <g transform="translate(0.6 2.6) scale(0.84)">
        <path d={TOOTH} />
      </g>
      <path d="M19.5 1.8v4.4M17.3 4h4.4" />
    </Base>
  );
}

/** Molar showing pulp chamber and canals — root canal treatment. */
export function RootCanalIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d={TOOTH} />
      <path d="M9.4 8.6c1.7.7 3.5.7 5.2 0" />
      <path d="M10.4 10.5l-.7 6.2M13.6 10.5l.7 6.2" />
    </Base>
  );
}

/** Smiling molar — paediatric dentistry. */
export function HappyToothIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d={TOOTH} />
      <path d="M9.6 10.2c1.3 1.1 3.5 1.1 4.8 0" />
      <path d="M9.8 7.4h.01M14.2 7.4h.01" strokeWidth={2.2} />
    </Base>
  );
}

/** An adult and a child's tooth side by side — care for the whole family. */
export function FamilyTeethIcon(props: IconProps) {
  return (
    <Base {...props}>
      <g transform="translate(-1.9 0.3) scale(0.78)">
        <path d={TOOTH} vectorEffect="non-scaling-stroke" />
      </g>
      <g transform="translate(12 9.7) scale(0.55)">
        <path d={TOOTH} vectorEffect="non-scaling-stroke" />
      </g>
    </Base>
  );
}
