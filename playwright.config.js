const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://practicetestautomation.com',
    headless: true
  },
  reporter: [['list']]
});