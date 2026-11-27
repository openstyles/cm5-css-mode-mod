'use strict';

const globals = require('globals');

module.exports = [
  {
    languageOptions: {
      globals: globals.browser,
      ecmaVersion: 2024,
    },
  },
  {
    files: ['*.{js,mjs}'],
    languageOptions: {
      globals: globals.node,
      ecmaVersion: 2024,
    },
  },
];
