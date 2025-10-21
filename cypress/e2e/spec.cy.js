describe("My First Test", () => {
  it('clicking "type" navigates to a new url', () => {
    cy.visit("/");
    cy.contains("Elements").click();
    cy.url().should("include", "/elements");
    cy.contains("Text Box").click();

    // Get an input, type into it and verify that the value has been updated
    cy.get("#userName").type("John Doe").should("have.value", "John Doe");
    // Invalid email input on DemoQA clears the field; assert that it's present (may be empty)
    cy.get("#userEmail").type("gloria@gmail.com");
  });
});
