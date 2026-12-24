export const GR_VIEWBOX = '0 0 240 176';

/**
 * Shared exact coordinates for the GR Stack & Strategy logo mark:
 * - Browser top bar + hanging stub + G body (clockwise outer boundary)
 * - Three circular dot cutouts (ONLY rendered at width >= 80px per Brand Kit p.3)
 * - R body forming the unfilled negative-space UP-LEFT cursor arrow (NEVER filled)
 */
export const G_BAR_PATH =
  'M 18 8 H 222 A 10 10 0 0 1 232 18 V 21 A 10 10 0 0 1 222 31 H 100 ' +
  'V 49 A 8 8 0 0 1 92 57 H 85 A 8 8 0 0 1 77 49 V 31 H 52 ' +
  'A 21 21 0 0 0 31 52 V 114 A 31 31 0 0 0 62 145 H 77 V 119 H 53 ' +
  'A 7 7 0 0 1 46 112 V 103 A 7 7 0 0 1 53 96 H 93 A 7 7 0 0 1 100 103 ' +
  'V 161 A 7 7 0 0 1 93 168 H 62 A 54 54 0 0 1 8 114 V 18 A 10 10 0 0 1 18 8 Z';

export const DOTS_HOLES_PATH =
  'M 21 15.2 A 4.3 4.3 0 1 0 21 23.8 A 4.3 4.3 0 1 0 21 15.2 Z ' +
  'M 35 15.2 A 4.3 4.3 0 1 0 35 23.8 A 4.3 4.3 0 1 0 35 15.2 Z ' +
  'M 49 15.2 A 4.3 4.3 0 1 0 49 23.8 A 4.3 4.3 0 1 0 49 15.2 Z';

export const DOT_CENTERS: ReadonlyArray<{ x: number; y: number; r: number }> = [
  { x: 21, y: 19.5, r: 4.3 },
  { x: 35, y: 19.5, r: 4.3 },
  { x: 49, y: 19.5, r: 4.3 },
];

export const R_BODY_PATH =
  'M 123 45 H 184 A 29 29 0 0 1 213 74 A 28 28 0 0 1 196 100 ' +
  'L 224 126 A 11.2 11.2 0 0 1 209 142.5 L 176 113 A 10.5 10.5 0 0 1 174 96 ' +
  'L 185 85 A 12 12 0 0 0 185 68 H 139 V 131 L 157 115.5 ' +
  'A 10.8 10.8 0 0 1 171.2 131.8 L 136 162.5 A 12 12 0 0 1 116 153.5 ' +
  'V 52 A 7 7 0 0 1 123 45 Z';
