import App from './App'

describe('App', () => {
  it('renders its shared layout and home route', () => {
    cy.mount(<App />)
    cy.contains('header a', 'VG STORE').should('be.visible')
    cy.contains('Shop by category').should('be.visible')
    cy.contains('footer h2', 'VG STORE').should('be.visible')
  })

  it('renders the cart route', () => {
    cy.mount(<App />, { route: '/cart' })
    cy.contains('h1', 'Your Shopping Bag').should('be.visible')
  })
})
