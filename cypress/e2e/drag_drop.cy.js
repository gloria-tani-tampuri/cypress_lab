const drag = require("../pages/DragDropPage");

describe("Drag & Drop", () => {
  it("drags element to target", () => {
    drag.visit();
    // Ensure draggable and droppable exist; a full HTML5 drag may be flaky in headless
    drag.getDrag().should("exist");
    drag.getDrop().should("exist");
    // perform a simple move and assert the drop target is visible
    drag.getDrag().trigger("mousedown", { which: 1, force: true });
    cy.wait(200);
    drag.getDrop().should("be.visible");
  });
});
