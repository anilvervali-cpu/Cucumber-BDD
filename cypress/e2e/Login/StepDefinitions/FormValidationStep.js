import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import FormValidation from "../../Pages/FormValidation";

Given("I open the login page for Validation", () => {
  //cy.viewport(390, 844); // this is used in the iphone
  cy.viewport(360, 760); // this is used in the samsung s25
  //cy.viewport(768, 1024); //in tab
  FormValidation.openLoginPage();
});

When("I enter invalid username and password", () => {
  FormValidation.enterUsername("wrongUser");
  FormValidation.enterPassword("wrongPass");
});

When("I enter valid username and password", () => {
  FormValidation.enterUsername("rahulshettyacademy");
  FormValidation.enterPassword("learning");

});

When("I click on the login button", () => {
  FormValidation.clickLoginButton();
});

Then('I should see an error message saying {string}', (message) => {
  FormValidation.verifyErrorMessage(message);
});

Then("I should see a success message", () => {
  FormValidation.verifySuccessMessage();
});
