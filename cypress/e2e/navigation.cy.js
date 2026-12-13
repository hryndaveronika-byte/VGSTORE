describe('VG STORE — сторінки та навігація (E2E)', () => {
  it('відкриває головну сторінку з назвою магазину та категоріями', () => {
    cy.visit('/')
    cy.contains('header', 'VG STORE').should('be.visible')
    cy.get('main h1').should('contain.text', 'Everything you need for')
    cy.contains('h2', 'Shop by category').should('be.visible')
  })

  it('переходить меню між головною, товаром та кошиком', () => {
    cy.visit('/')
    cy.get('header').contains('PRODUCT').click()
    cy.location('pathname').should('eq', '/product')
    cy.get('main h1').should('contain.text', 'Niacinamide 10% + Zinc 1%')
    cy.get('header').contains('BAG').click()
    cy.location('pathname').should('eq', '/cart')
    cy.contains('h1', 'Your Shopping Bag').should('be.visible')
    cy.get('header').contains('HOME').click()
    cy.location('pathname').should('eq', '/')
  })

  it('відкриває сторінку входу через меню', () => {
    cy.intercept('GET', '/api/auth/me', {
      statusCode: 401,
      body: { message: 'Unauthorized' },
    })
    cy.visit('/')
    cy.get('header').contains('LOGIN').click()
    cy.location('pathname').should('eq', '/login')
    cy.contains('h1', 'Sign in to VG STORE').should('be.visible')
  })
})
