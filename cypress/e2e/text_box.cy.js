const textBox = require("../pages/TextBoxPage");

describe("Text Box Form", () => {
  it("fills and verifies the form output", () => {
    cy.fixture("demoqa").then((f) => {
      cy.fillTextBox(f.form);
      cy.get("#output").should("be.visible");
      cy.get("#name").should("contain", f.form.name.split(" ")[0]);
    });
  });
});
