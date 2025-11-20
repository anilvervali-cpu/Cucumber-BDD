import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I open website", () => {
  cy.visit("https://rahulshettyacademy.com/angularAppdemo/");
});

When("the book API response", () => {
  cy.fixture("intercept").then((data) => {
    cy.intercept(
      {
        method: "GET",
        url: "https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty",
      },
      {
        statusCode: 200,
        body: data
      }
    ).as("getBook");
  });
});

When("I click Books button", () => {
  cy.get("button.btn.btn-primary").click();
});

Then("I should receive the mocked book response", () => {
  cy.wait("@getBook").then(({ response }) => {
    cy.get("tbody tr").should("have.length", response.body.length);
  });

  cy.get("p").should("have.text", "Oops only 1 Book available");
});