describe('My First Test', () => {
  it('clicking "type" navigates to a new url', () => {
    cy.visit('https://demoqa.com/')

    cy.contains('Elements').click()

    // Should be on a new URL which includes '/commands/actions'
    // cy.url().should('include', '/elements')
    cy.url().should('eq', 'https://demoqa.com/elements')
    cy.contains('Text Box').click()

    // Get an input, type into it and verify that the value has been updated
    cy.get('#userName').type('John Doe').should('have.value', 'John Doe')
    cy.get('#userEmail').type('gloria@gmail.com').should('have.value', '')
  })
})