class DragDropPage {
  visit() {
    cy.visit("/droppable");
  }

  getDrag() {
    return cy.get("#draggable");
  }
  getDrop() {
    return cy.get("#droppable");
  }
}

module.exports = new DragDropPage();
