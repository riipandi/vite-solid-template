import { defineConfig } from "oxlint";
import solidV2 from "eslint-plugin-solid/configs/v2";

export default defineConfig({
  jsPlugins: ["eslint-plugin-solid", "@stylexjs/eslint-plugin"],
  ignorePatterns: ["**/*.gen.*", "dist"],
  settings: solidV2.settings,
  rules: {
    "@stylexjs/valid-styles": "error",
    "@stylexjs/no-unused": "error",
    "@stylexjs/valid-shorthands": "warn",
    "@stylexjs/sort-keys": "warn",
    ...solidV2.rules,
  },
});
