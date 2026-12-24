import { DOTS_HOLES_PATH, GR_VIEWBOX, G_BAR_PATH, R_BODY_PATH } from './grGeometry';

interface GRMarkProps {
  width?: number;
  color?: string;
  className?: string;
  forceDots?: boolean;
  label?: string;
}

/**
 * Brand Kit compliant GR Logo Mark:
 * - Auto-removes the 3 browser dots whenever width < 80 px (Brand Kit p.3).
 * - Never fills the R cursor negative space; it stays transparent to the surface behind it.
 */
export function GRMark({
  width = 96,
  color = 'currentColor',
  className = '',
  forceDots,
  label = 'GR Stack & Strategy logo',
}: GRMarkProps) {
  const showDots = forceDots ?? width >= 80;
  const height = Math.round((width * 176) / 240);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={GR_VIEWBOX}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      className={className}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <path
        fill={color}
        fillRule="evenodd"
        d={showDots ? `${G_BAR_PATH} ${DOTS_HOLES_PATH}` : G_BAR_PATH}
      />
      <path fill={color} d={R_BODY_PATH} />
    </svg>
  );
}
