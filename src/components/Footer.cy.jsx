import Footer from './Footer'

describe('Footer', () => {
  it('shows brand and store description', () => {
    cy.mount(<Footer />)
    cy.contains('footer h2', 'VG STORE').should('be.visible')
    cy.contains('CURATED COSMETICS & ESSENTIALS').should('be.visible')
  })
})
