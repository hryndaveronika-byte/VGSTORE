import LoginPage from './LoginPage'

describe('LoginPage', () => {
  it('shows the sign-in form to an unauthenticated user', () => {
    cy.intercept('GET', '**/api/auth/me', { statusCode: 401, body: {} }).as(
      'session',
    )
    cy.mount(<LoginPage />)
    cy.wait('@session')
    cy.contains('h1', 'Sign in to VG STORE').should('be.visible')
    cy.get('input#username').should('be.enabled')
    cy.get('input#password').should('be.enabled')
    cy.contains('button', 'SIGN IN').should('be.enabled')
  })

  it('logs in and allows the user to log out', () => {
    cy.intercept('GET', '**/api/auth/me', { statusCode: 401, body: {} })
    cy.intercept('POST', '**/api/auth/login', {
      user: { firstName: 'Veronika' },
    }).as('login')
    cy.intercept('POST', '**/api/auth/logout', {
      statusCode: 200,
      body: {},
    }).as('logout')
    cy.mount(<LoginPage />)
    cy.get('#username').should('be.enabled').type('demo')
    cy.get('#password').type('secret123')
    cy.contains('button', 'SIGN IN').click()
    cy.wait('@login').its('request.body').should('deep.equal', {
      username: 'demo',
      password: 'secret123',
    })
    cy.contains('Welcome, Veronika!').should('be.visible')
    cy.contains('button', 'SIGN OUT').click()
    cy.wait('@logout')
    cy.contains('button', 'SIGN IN').should('be.visible')
  })

  it('displays API authentication errors', () => {
    cy.intercept('GET', '**/api/auth/me', { statusCode: 401, body: {} })
    cy.intercept('POST', '**/api/auth/login', {
      statusCode: 401,
      body: { message: 'Неправильний пароль' },
    }).as('badLogin')
    cy.mount(<LoginPage />)
    cy.get('#username').should('be.enabled').type('demo')
    cy.get('#password').type('wrong')
    cy.contains('button', 'SIGN IN').click()
    cy.wait('@badLogin')
    cy.get('[role="alert"]').should('contain', 'Неправильний пароль')
  })
})
