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

  e2e: {},
})
