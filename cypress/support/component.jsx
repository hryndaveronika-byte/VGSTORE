import { mount } from 'cypress/react'
import { MemoryRouter } from 'react-router'
import { CartProvider } from '../../src/context/CartProvider'
import './commands'
import '@cypress/code-coverage/support'

// Wrap every component with the same providers used by the actual application.
Cypress.Commands.add('mount', (component, options = {}) => {
  const { route = '/', ...mountOptions } = options
  return mount(
    <MemoryRouter initialEntries={[route]}>
      <CartProvider>{component}</CartProvider>
    </MemoryRouter>,
    mountOptions,
  )
})
