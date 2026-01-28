import js from "@eslint/js";
import typescript from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import prettier from "eslint-plugin-prettier/recommended";

export default [
  js.configs.recommended,
  ...typescript.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  prettier,
  {
    files: ["*.vue", "**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: "@typescript-eslint/parser",
      },
    },
  },
  {
    rules: {
      "@typescript-eslint/no-explicit-any": ["warn", { "ignoreRestArgs": true }],
      "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
      "vue/multi-word-component-names": "off",
    },
  },
  {
    ignores: ["dist", "node_modules", "*.config.js", "*.config.ts", "tests/**", "**/*.test.ts", "**/*.spec.ts"],
  },
];
