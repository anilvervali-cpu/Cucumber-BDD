import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import OrangeLoginPage from "../../Pages/EnvirHandlingPom";

const orange = new OrangeLoginPage();

Given("I open OrangeHRM login page", () => {
  orange.open();
});

When("I login using QA environment credentials", () => {
  orange.login(Cypress.env("username"), Cypress.env("password"));
});

Then("I should see OrangeHRM dashboard", () => {
  orange.elements.dashboard().should("be.visible");
});
