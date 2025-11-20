import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I open the ecommerce website", () => {
  cy.log("Opening eCommerce site...");
  cy.visit("https://rahulshettyacademy.com/client");
});

When("I add a {string} to the cart", (productName) => {
  cy.log(`Adding ${productName} to the cart`);
  
  // Login
  cy.get("#userEmail").type("anil.vervali@gmail.com");
  cy.get("#userPassword").type("anil@A19");
  cy.get("#login").click();

  cy.log("Logged in successfully");
  

  // Wait for products to load
  cy.get(".card-body b")

  // Find the product and add it
  cy.get(".card-body").each(($el) => {
    const product = $el.find("b").text().trim();
    if (product === productName) {
  cy.wrap($el).find("button.btn.w-10.rounded").should("be.visible").click();

  


      cy.log(`Added ${productName} to cart`);
    }
  });
});

Then("The cart should show {string}", (productName) => {
  cy.log("Checking cart contents...");
  cy.get("[routerlink*='cart']").click();
  cy.contains("h3", productName).should("be.visible");
  cy.log(`Cart shows: ${productName}`);
});
