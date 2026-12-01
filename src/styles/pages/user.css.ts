import { style } from "@vanilla-extract/css";
import { vars } from "../token.css.ts";

export const page = style({
  maxWidth: "52rem",
  minHeight: "calc(100vh - 4.5rem)",
  marginInline: "auto",
  padding: "clamp(3rem, 8vw, 6rem) clamp(1rem, 4vw, 2rem)",
});

export const heading = style({
  margin: "0 0 1.75rem",
  color: vars.color.text,
  fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
  fontWeight: 700,
  letterSpacing: "-0.03em",
  lineHeight: 1.1,
});

export const list = style({
  margin: 0,
  padding: 0,
  listStyle: "none",
  borderTop: `1px solid ${vars.color.border}`,
});

export const userLink = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingBlock: "1.1rem",
  borderBottom: `1px solid ${vars.color.border}`,
  color: vars.color.text,
  fontSize: "1rem",
  fontWeight: 600,
  textDecoration: "none",
  transition: "color 150ms ease, padding 150ms ease",
  selectors: {
    "&:hover": {
      paddingInline: "0.35rem",
      color: vars.color.accent,
    },
    "&:focus-visible": {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: "2px",
    },
  },
});

export const profile = style({
  display: "grid",
  gridTemplateColumns: "auto minmax(0, 1fr)",
  alignItems: "center",
  gap: "1rem",
  paddingBlock: "1.5rem",
  borderTop: `1px solid ${vars.color.border}`,
  borderBottom: `1px solid ${vars.color.border}`,
});

export const userId = style({
  minWidth: "2.5rem",
  color: vars.color.muted,
  fontSize: "0.875rem",
  fontVariantNumeric: "tabular-nums",
});

export const name = style({
  margin: 0,
  color: vars.color.text,
  fontSize: "clamp(1.5rem, 4vw, 2rem)",
  fontWeight: 700,
  letterSpacing: "-0.025em",
  lineHeight: 1.2,
});

export const role = style({
  margin: "0.5rem 0 0",
  color: vars.color.muted,
  fontSize: "1rem",
  lineHeight: 1.6,
});

export const nextLink = style({
  display: "inline-block",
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
