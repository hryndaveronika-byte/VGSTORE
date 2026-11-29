import Header from './Header'

describe('Header', () => {
  it('shows navigation and initial cart quantity', () => {
    cy.mount(<Header />)
    cy.contains('a', 'VG STORE').should('have.attr', 'href', '/')
    cy.contains('a', 'SHOP').should('have.attr', 'href', '/shop')
    cy.contains('a', 'LOGIN').should('have.attr', 'href', '/login')
    cy.contains('a', 'BAG')
      .should('contain', '3')
      .and('have.attr', 'href', '/cart')
  })
})
