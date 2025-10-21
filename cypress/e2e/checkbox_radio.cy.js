describe("CheckBox and Radio", () => {
  it("selects checkbox and radio and validates", () => {
    cy.visit("/");
    cy.contains("Elements").click();
    cy.contains("Check Box").click();
    cy.get(".rct-checkbox").first().click();
    cy.get("#result").should("exist");

    // navigate directly to Radio Button section to avoid timing/navigation issues
    cy.visit("/radio-button");
    cy.get('label[for="yesRadio"]', { timeout: 10000 }).click();
    cy.get(".mt-3").should("contain", "Yes");
  });
});
