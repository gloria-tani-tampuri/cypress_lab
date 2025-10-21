// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

const bookStore = require("../pages/BookStorePage");
const textBox = require("../pages/TextBoxPage");

// login using BookStorePage
Cypress.Commands.add("loginApp", (username, password) => {
  bookStore.login(username, password);
});

// fill text box form
Cypress.Commands.add("fillTextBox", (data) => {
  textBox.visit();
  textBox.fillForm(data);
});
