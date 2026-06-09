const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'nf8wpe',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
