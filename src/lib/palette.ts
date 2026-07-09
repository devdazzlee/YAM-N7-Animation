/** COMBO 01 — Tiffany #21F1A8 + Dark Gray #171717 */
export const PALETTE = {
  dark: "#171717",
  darkDeep: "#0f0f0f",
  darkMid: "#1c1f1e",
  tiffany: "#21F1A8",
  tiffanySoft: "#5dffc4",
  tiffanyDim: "#14966d",
} as const;

/** Subtle chapter shifts — all within the same combo family */
export const SCENE_CHAPTERS = [
  { fog: PALETTE.dark, light: PALETTE.tiffany, accent: PALETTE.tiffanySoft },
  { fog: PALETTE.darkMid, light: PALETTE.tiffany, accent: PALETTE.tiffany },
  { fog: PALETTE.darkDeep, light: PALETTE.tiffanySoft, accent: PALETTE.tiffany },
  { fog: "#121614", light: PALETTE.tiffany, accent: PALETTE.tiffanyDim },
  { fog: PALETTE.dark, light: PALETTE.tiffanySoft, accent: PALETTE.tiffany },
] as const;
