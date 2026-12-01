import { style } from "@vanilla-extract/css";
import { vars } from "../token.css.ts";

export const page = style({
  maxWidth: "68rem",
  minHeight: "calc(100vh - 4.5rem)",
  marginInline: "auto",
  padding: "clamp(3rem, 9vw, 7rem) clamp(1rem, 4vw, 2rem)",
});

export const hero = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) minmax(10rem, 0.55fr)",
  alignItems: "center",
  gap: "clamp(2rem, 7vw, 6rem)",
  paddingBottom: "clamp(2.5rem, 6vw, 4rem)",
  borderBottom: `1px solid ${vars.color.border}`,
  "@media": {
    "screen and (max-width: 46rem)": {
      gridTemplateColumns: "1fr",
      gap: "2.5rem",
    },
  },
});

export const content = style({
  maxWidth: "38rem",
});

export const title = style({
  margin: 0,
  color: vars.color.text,
  fontSize: "clamp(3rem, 8vw, 6rem)",
  fontWeight: 700,
  letterSpacing: "-0.035em",
  lineHeight: 1,
});

export const description = style({
  maxWidth: "62ch",
  margin: "1.25rem 0 0",
  color: vars.color.muted,
  fontSize: "1rem",
  lineHeight: 1.7,
});

export const code = style({
  padding: "0.1em 0.3em",
  borderRadius: "0.25rem",
  backgroundColor: vars.color.accentSoft,
  color: vars.color.accent,
  fontSize: "0.88em",
});

export const learnLink = style({
  display: "inline-flex",
  alignItems: "center",
  marginTop: "1.5rem",
  color: vars.color.accent,
  fontWeight: 600,
  textDecoration: "underline",
  textUnderlineOffset: "0.2em",
  transition: "color 150ms ease",
  selectors: {
    "&:hover": {
      color: vars.color.accentHover,
    },
    "&:focus-visible": {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: "3px",
    },
  },
});

export const artwork = style({
  display: "grid",
  placeItems: "center",
  "@media": {
    "screen and (max-width: 46rem)": {
      gridRow: 1,
    },
  },
});

export const logo = style({
  display: "block",
  width: "min(100%, 10rem)",
  height: "auto",
});

export const counterButton = style({
  marginTop: "2rem",
  padding: "0.65rem 0.9rem",
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.control,
  backgroundColor: "transparent",
  color: vars.color.text,
  font: "inherit",
  fontSize: "0.925rem",
  fontWeight: 600,
  cursor: "pointer",
  transition: "background-color 150ms ease, border-color 150ms ease",
  selectors: {
    "&:hover": {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accentSoft,
    },
    "&:focus-visible": {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: "2px",
    },
  },
});
