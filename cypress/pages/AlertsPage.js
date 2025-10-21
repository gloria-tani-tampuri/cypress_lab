class AlertsPage {
  visit() {
    cy.visit("/alerts");
  }

  getAlertButton() {
    return cy.get("#alertButton");
  }
  getConfirmButton() {
    return cy.get("#confirmButton");
  }
  getPromptButton() {
    return cy.get("#promtButton");
  }
}

module.exports = new AlertsPage();
