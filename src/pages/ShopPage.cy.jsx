import ShopPage from './ShopPage'

const sampleProducts = [
  {
    id: 101,
    image: '/images/ordinary.jpg.jpg',
    brand: 'THE ORDINARY',
    title: 'Test Serum',
    price: 12.5,
    description: 'Gentle everyday skincare',
  },
]

describe('ShopPage', () => {
  it('loads products from the API and renders their cards', () => {
    cy.intercept('GET', '**/api/products', { products: sampleProducts }).as(
      'products',
    )
    cy.mount(<ShopPage />)
    cy.wait('@products')
    cy.contains('h1', 'Shop').should('be.visible')
    cy.contains('h3', 'Test Serum').should('be.visible')
    cy.contains('$12.50').should('be.visible')
  })

  it('shows a helpful error when product loading fails', () => {
    cy.intercept('GET', '**/api/products', { statusCode: 500, body: {} }).as(
      'productsFail',
    )
    cy.mount(<ShopPage />)
    cy.wait('@productsFail')
    cy.get('[role="alert"]').should('contain', 'Не вдалося завантажити товари')
  })

  it('handles an empty product collection', () => {
    cy.intercept('GET', '**/api/products', { products: [] }).as('emptyProducts')
    cy.mount(<ShopPage />)
    cy.wait('@emptyProducts')
    cy.get('article').should('have.length', 0)
  })
})
