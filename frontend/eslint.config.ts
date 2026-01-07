import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
    rules: {
      quotes: ['error', 'single'] // <- erzwingt einfache Anführungszeichen
    }
  },
  tseslint.configs.recommended,
  {
    // React Flat Config anpassen
    files: ['**/*.{jsx,tsx}'],
    plugins: { react: pluginReact },
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      quotes: ['error', 'single'] // <- auch hier einfache Anführungszeichen
    },
    settings: {
      react: { version: 'detect' } // React Version automatisch erkennen
    }
  }
]);

