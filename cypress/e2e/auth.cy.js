describe('VG STORE — авторизація (E2E)', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/auth/me', {
      statusCode: 401,
      body: { message: 'Unauthorized' },
    }).as('session')
  })

  it('показує поля форми авторизації', () => {
    cy.visit('/login')
    cy.wait('@session')
    cy.get('input[name="username"], #username').should('be.visible')
    cy.get('#password').should('have.attr', 'type', 'password')
    cy.contains('button', 'SIGN IN').should('be.visible')
  })

  it('показує повідомлення при неправильних даних', () => {
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 401,
      body: { message: 'Неправильне ім’я користувача або пароль' },
    }).as('loginFail')
    cy.visit('/login')
    cy.get('#username').type('wronguser')
    cy.get('#password').type('wrongpassword')
    cy.contains('button', 'SIGN IN').click()
    cy.wait('@loginFail').its('request.body.username').should('eq', 'wronguser')
    cy.get('[role="alert"]').should(
      'contain.text',
      'Неправильне ім’я користувача або пароль',
    )
  })

  it('успішно входить та виходить із системи', () => {
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: { user: { id: 1, username: 'demo', firstName: 'Veronika' } },
    }).as('login')
    cy.intercept('POST', '/api/auth/logout', { statusCode: 204, body: '' }).as(
      'logout',
    )
    cy.visit('/login')
    cy.get('#username').type('demo')
    cy.get('#password').type('test-password')
    cy.contains('button', 'SIGN IN').click()
    cy.wait('@login')
    cy.contains('Welcome, Veronika!').should('be.visible')
    cy.contains('button', 'SIGN OUT').click()
    cy.wait('@logout')
    cy.contains('button', 'SIGN IN').should('be.visible')
  })
})
