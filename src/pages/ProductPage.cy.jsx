import ProductPage from './ProductPage'

describe('ProductPage', () => {
  it('displays selected product, price, and controls', () => {
    cy.mount(<ProductPage />)
    cy.contains('h1', 'Niacinamide 10% + Zinc 1%').should('be.visible')
    cy.get('img[alt="Niacinamide Serum"]').should('exist')
    cy.contains('$9.90').should('be.visible')
    cy.contains('button', 'ADD TO BAG').should('be.visible')
    cy.contains('Secure checkout').should('be.visible')
  })
})
