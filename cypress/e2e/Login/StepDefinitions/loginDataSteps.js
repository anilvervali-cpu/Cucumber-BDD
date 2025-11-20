import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I open the login page", () => {
  cy.visit("https://rahulshettyacademy.com/loginpagePractise/");
});

When("I login with username {string} and password {string}", (username, password) => {
  cy.get("#username").clear().type(username);
  cy.get("#password").clear().type(password);
  cy.get("#signInBtn").click();
});

Then("I should see the result {string}", (expected) => {
  if (expected === "success") {
    cy.url().should("include", "shop");
  } else {
    cy.get(".alert-danger")
      .should("be.visible")
      .and("contain", "Incorrect");
  }
});
