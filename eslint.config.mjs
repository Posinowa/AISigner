import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "src/generated/**",
    ],
  },
  {
    // eslint-config-next 16 ile gelen React Compiler kuralları. Mevcut kodda 29
    // ihlal var; davranışı değiştirebilecek düzeltmeler bağımlılık yükseltmesinden
    // ayrı yapılmalı. O zamana kadar uyarı olarak görünür kalıyorlar.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
    },
  },
];

export default eslintConfig;
