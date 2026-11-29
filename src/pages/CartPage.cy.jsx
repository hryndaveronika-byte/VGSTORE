import CartPage from './CartPage'

describe('CartPage', () => {
  it('shows initial products and correct total', () => {
    cy.mount(<CartPage />)
    cy.contains('h1', 'Your Shopping Bag').should('be.visible')
    cy.contains('3 items in your bag').should('be.visible')
    cy.contains('Niacinamide 10% + Zinc 1%').should('exist')
    cy.contains('Soft Pinch Liquid Blush').should('exist')
    cy.contains('No.3 Hair Perfector').should('exist')
    cy.contains('$64.90').should('exist')
    cy.contains('Free').should('exist')
  })

  it('removes products and recalculates the price', () => {
    cy.mount(<CartPage />)
    cy.contains('button', 'Remove').first().click()
    cy.contains('2 items in your bag').should('exist')
    cy.contains('$55.00').should('exist')
  })

  it('uses the singular item label when one product remains', () => {
    cy.mount(<CartPage />)
    cy.contains('button', 'Remove').first().click()
    cy.contains('button', 'Remove').first().click()
    cy.contains('1 item in your bag').should('be.visible')
  })

  it('shows empty state after removing all products', () => {
    cy.mount(<CartPage />)
    cy.contains('button', 'Remove').click()
    cy.contains('button', 'Remove').click()
    cy.contains('button', 'Remove').click()
    cy.contains('Your bag is empty').should('be.visible')
    cy.contains('0 items in your bag').should('be.visible')
    cy.contains('$0.00').should('exist')
  })
})
