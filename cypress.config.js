import { defineConfig } from 'cypress'
import { devServer } from '@cypress/vite-dev-server'

export default defineConfig({
  component: {
    devServer(config) {
      return devServer({
        ...config,
        framework: 'react',
        bundler: 'vite',
      })
    },
    specPattern: 'src/**/*.cy.jsx',
    supportFile: 'cypress/support/component.jsx',
  },

  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
  },
})
