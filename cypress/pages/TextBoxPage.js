class TextBoxPage {
  visit() {
    cy.visit("/elements");
    cy.contains("Text Box").click();
  }

  getName() {
    return cy.get("#userName");
  }
  getEmail() {
    return cy.get("#userEmail");
  }
  getCurrentAddress() {
    return cy.get("#currentAddress");
  }
  getPermanentAddress() {
    return cy.get("#permanentAddress");
  }
  getSubmit() {
    return cy.get("#submit");
  }

  fillForm(data) {
    this.getName().clear().type(data.name);
    this.getEmail().clear().type(data.email);
    this.getCurrentAddress().clear().type(data.currentAddress);
    this.getPermanentAddress().clear().type(data.permanentAddress);
    this.getSubmit().click();
  }

  getOutput() {
    return cy.get("#output");
  }
}

module.exports = new TextBoxPage();
