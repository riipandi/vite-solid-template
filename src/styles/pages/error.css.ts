import { style } from "@vanilla-extract/css";
import { vars } from "../token.css.ts";

export const page = style({
  display: "flex",
  minHeight: "calc(100vh - 4.5rem)",
  alignItems: "center",
  maxWidth: "68rem",
  marginInline: "auto",
  padding: "clamp(3rem, 9vw, 7rem) clamp(1rem, 4vw, 2rem)",
});

export const content = style({
  maxWidth: "36rem",
});

export const status = style({
  margin: 0,
  color: vars.color.accent,
  fontSize: "clamp(5rem, 15vw, 9rem)",
  fontWeight: 650,
  letterSpacing: "-0.04em",
  lineHeight: 0.85,
});

export const title = style({
  margin: "1.5rem 0 0",
  color: vars.color.text,
  fontSize: "clamp(2rem, 5vw, 3rem)",
  fontWeight: 700,
  letterSpacing: "-0.03em",
  lineHeight: 1.1,
});

export const description = style({
  maxWidth: "56ch",
  margin: "1rem 0 0",
  color: vars.color.muted,
  lineHeight: 1.7,
});

export const docsLink = style({
  color: vars.color.text,
  fontWeight: 600,
  textDecoration: "underline",
  textUnderlineOffset: "0.2em",
  selectors: {
    "&:hover": {
      color: vars.color.accent,
    },
    "&:focus-visible": {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: "3px",
    },
  },
});

export const homeLink = style({
  display: "inline-block",
  marginTop: "1.5rem",
  color: vars.color.accent,
  fontWeight: 600,
  textDecoration: "underline",
  textUnderlineOffset: "0.2em",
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
