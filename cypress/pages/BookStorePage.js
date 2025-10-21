class BookStorePage {
  visit() {
    cy.visit("/books");
  }

  goToLogin() {
    cy.contains("Login").click();
  }

  getUsername() {
    return cy.get("#userName");
  }
  getPassword() {
    return cy.get("#password");
  }
  getLoginBtn() {
    return cy.get("#login");
  }

  login(user, pass) {
    this.visit();
    this.goToLogin();
    this.getUsername().clear().type(user);
    this.getPassword().clear().type(pass);
    this.getLoginBtn().click();
  }

  searchBook(query) {
    cy.get("#searchBox").clear().type(query);
  }

  addFirstBookToCollection() {
    cy.get(".rt-tbody .rt-tr-group").first().find("a").first().click();
    cy.contains("Add To Your Collection").click();
  }
}

module.exports = new BookStorePage();
