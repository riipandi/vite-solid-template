import { globalLayer, globalStyle } from "@vanilla-extract/css";

const base = globalLayer("base");
const utilities = globalLayer("utilities");

globalStyle("*, *::before, *::after", {
  "@layer": {
    [base]: {
      boxSizing: "border-box",
    },
  },
});

globalStyle("html", {
  "@layer": {
    [base]: {
      WebkitFontSmoothing: "antialiased",
      MozOsxFontSmoothing: "grayscale",
      scrollBehavior: "smooth",
    },
  },
});

globalStyle("body", {
  "@layer": {
    [base]: {
      minHeight: "100vh",
      margin: 0,
      padding: 0,
      fontFamily: '"Geom Variable", system-ui, -apple-system, Roboto, Aptos, Helvetica, sans-serif',
      fontStyle: "normal",
      fontWeight: 400,
    },
  },
});

globalStyle(".debug", {
  "@layer": {
    [utilities]: {
      borderWidth: "1px",
      borderStyle: "dashed",
      borderColor: "#f87171",
    },
  },
});
