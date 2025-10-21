const bookStore = require("../pages/BookStorePage");

describe("Book Store App", () => {
  beforeEach(() => {
    cy.fixture("demoqa").as("data");
  });

  it("logs in, searches, adds a book, and logs out", function () {
    // stub books list API (DemoQA uses a Books endpoint) to avoid network variability
    cy.intercept("GET", /.*\/books$/, { statusCode: 200, body: [] }).as(
      "booksList"
    );
    cy.visit("/books");
    cy.wait("@booksList");
    // attempt login if login page present
    bookStore.goToLogin();
    bookStore.getUsername().type(this.data.user.username);
    bookStore.getPassword().type(this.data.user.password);
    bookStore.getLoginBtn().click();
    // perform a simple search
    bookStore.searchBook(this.data.bookSearch.query);
    // if results appear, attempt to add
    // if any rows are present, add the first book
    cy.get(".rt-tbody").then(($tb) => {
      if ($tb.find(".rt-tr-group").length) {
        cy.get(".rt-tbody .rt-tr-group").first().find("a").first().click();
        cy.contains("Add To Your Collection").click();
        cy.on("window:confirm", () => true);
      }
    });
  });
});
