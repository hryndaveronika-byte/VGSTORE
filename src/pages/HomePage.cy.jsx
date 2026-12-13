import HomePage from './HomePage'

describe('HomePage', () => {
  it('renders the hero and four beauty categories', () => {
    cy.mount(<HomePage />)
    cy.contains('Everything you need for').should('be.visible')
    cy.contains('button', 'SHOP NOW').should('be.visible')
    cy.contains('Shop by category').should('be.visible')
    cy.get('img[alt="Beauty products"]').should('exist')
    ;['SKINCARE', 'MAKEUP', 'HAIRCARE', 'FRAGRANCE'].forEach((category) => {
      cy.contains(category).should('be.visible')
    })
  })
})
