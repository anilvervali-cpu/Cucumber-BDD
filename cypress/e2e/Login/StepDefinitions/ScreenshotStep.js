import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import RSPage from "../../Pages/ScreenshotPage";

// Cypress.on("uncaught:exception", () => {
//   return false;
// });

const rSPage = new RSPage();

Given("I open the practice website", () => {
  rSPage.openPracticePage();
});

When("I scroll to the checkbox section", () => {
  rSPage.scrollToCheckbox();
});

When("I scroll to the dropdown section", () => {
  rSPage.scrollToDropdown();
});

Then("I take a screenshot of the homepage", () => {
  cy.screenshot("homepage");
});

Then("I take a screenshot of the checkbox section", () => {
  cy.get('#checkbox-example').screenshot("checkbox");
});

Then("I take a screenshot of the dropdown section", () => {
  cy.get('#dropdown-class-example').screenshot("dropdown");
});
