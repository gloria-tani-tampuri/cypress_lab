const alerts = require("../pages/AlertsPage");

describe("Alerts & Frames", () => {
  it("handles alert popups", () => {
    alerts.visit();
    cy.on("window:alert", (txt) => {
      expect(txt).to.contains("You clicked a button");
    });
    alerts.getAlertButton().click();
  });
});
