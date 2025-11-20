import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import EmailPage from "../../Pages/EmailPage";


Given("I open signup page", () => {
  EmailPage.openSignup();
});

When("I trigger email", () => {
  EmailPage.clickSend();
});
Then("I should get verification email", () => {
  cy.request("http://localhost:8025/api/v2/messages")
    .its("body.items")
    .should("have.length.at.least", 1);
});

Then("I open the verification link", () => {
  cy.request("http://localhost:8025/api/v2/messages")
    .then((res) => {
      const email = res.body.items[0];
      const body = email.Content.Body;
      const link = body.match(/http:\/\/localhost:4000\/verify\.html/)[0];
      cy.visit(link);
    });
});

