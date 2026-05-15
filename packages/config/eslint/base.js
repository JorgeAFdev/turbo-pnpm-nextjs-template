import prettier from "eslint-config-prettier";
import { globalIgnores } from "eslint/config";

export default [
  prettier,
  globalIgnores([
    "**/.next/**",
    "**/out/**",
    "**/dist/**",
    "**/build/**",
    "**/node_modules/**",
    "**/next-env.d.ts",
  ]),
];
