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

Cypress.Commands.add("loginpage",(username,password)=>{

cy.visit("https://rahulshettyacademy.com/loginpagePractise/");

 cy.get("#username").type(username);
  cy.get("#password").type(password);
  cy.get("#signInBtn").click();

  cy.url().should("include", "shop");
});


Cypress.Commands.add("loginSession", (username, password) => {
  cy.session([username, password], () => {
    cy.loginpage(username, password);
  });
});

Cypress.Commands.add("customlogin",(username,password) => {

  cy.visit("https://rahulshettyacademy.com/loginpagePractise/");
  cy.get("#username").type(username);
  cy.get("#password").type(password);
  cy.get("#signInBtn").click();


});

// Cypress.Commands.add('clickLinkSameTab', (selector) => {
//   cy.get(selector)
//     .invoke('removeAttr', 'target')
//     .click();
// });
