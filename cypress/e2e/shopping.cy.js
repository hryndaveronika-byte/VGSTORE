describe('VG STORE — каталог і кошик (E2E)', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/products', { fixture: 'products.json' }).as(
      'products',
    )
  })

  it('показує товари, завантажені через API', () => {
    cy.visit('/shop')
    cy.wait('@products').its('request.method').should('eq', 'GET')
    cy.get('main article').should('have.length', 3)
    cy.contains('h3', 'Hydrating Cleanser').should('be.visible')
    cy.contains('h3', 'Niacinamide Serum').should('be.visible')
  })

  it('додає товар із каталогу в кошик і правильно рахує суму', () => {
    cy.visit('/shop')
    cy.wait('@products')
    cy.get('header').contains('BAG').should('contain.text', '3')
    cy.contains('article', 'Hydrating Cleanser')
      .contains('button', 'ADD TO CART')
      .click()
    cy.get('header').contains('BAG').should('contain.text', '4')
    cy.get('header').contains('BAG').click()
    cy.location('pathname').should('eq', '/cart')
    cy.contains('h3', 'Hydrating Cleanser').should('be.visible')
    cy.contains('4 items in your bag').should('be.visible')
    cy.get('aside').contains('$79.89').should('exist')
  })

  it('видаляє товар з кошика та оновлює підсумок', () => {
    cy.visit('/cart')
    cy.contains('3 items in your bag').should('be.visible')
    cy.contains('h3', 'Niacinamide 10% + Zinc 1%')
      .parent()
      .contains('button', 'Remove')
      .click()
    cy.contains('2 items in your bag').should('be.visible')
    cy.get('header').contains('BAG').should('contain.text', '2')
    cy.get('aside').contains('$55.00').should('exist')
  })

  it('показує порожній кошик після видалення всіх позицій', () => {
    cy.visit('/cart')
    cy.get('main section').contains('button', 'Remove').click()
    cy.get('main section').contains('button', 'Remove').click()
    cy.get('main section').contains('button', 'Remove').click()
    cy.contains('Your bag is empty').should('be.visible')
    cy.get('aside').contains('$0.00').should('exist')
  })

  it('показує помилку, якщо API товарів недоступне', () => {
    cy.intercept('GET', '/api/products', {
      statusCode: 500,
      body: { message: 'Server error' },
    }).as('productsError')
    cy.visit('/shop')
    cy.wait('@productsError')
    cy.get('[role="alert"]').should(
      'contain.text',
      'Не вдалося завантажити товари',
    )
  })
})

describe('VG STORE — сторінка товару (E2E)', () => {
  it('додає кілька одиниць товару до кошика', () => {
    cy.visit('/product')
    cy.contains('button', '+').click()
    cy.contains('button', 'ADD TO BAG').click()
    cy.get('header').contains('BAG').should('contain.text', '5')
    cy.get('header').contains('BAG').click()
    cy.contains('5 items in your bag').should('be.visible')
    cy.get('aside').contains('$84.70').should('exist')
  })
})
