const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://demoqa.com',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      // Allure plugin wiring (requires @shelex/cypress-allure-plugin installation)
      try {
        require('@shelex/cypress-allure-plugin/plugin')(on, config);
      } catch (e) {
        // plugin not installed in environment
      }
      return config;
    },
  },
});
