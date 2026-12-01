import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["storybook-static", "node_modules"] },
  ...tseslint.configs.recommended,
  {
    rules: {
      // Prefiks _ oznacza celowo pominięty element przy wycinaniu właściwości z obiektu.
      "@typescript-eslint/no-unused-vars": ["error", { varsIgnorePattern: "^_", ignoreRestSiblings: true }],
    },
  },
);
