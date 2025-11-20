import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

before(function(){
cy.fixture('Custom').then((CustomData)=>
{
  data = CustomData;
})
})

Given("I open the login pages", () => {
  cy.visit("https://rahulshettyacademy.com/loginpagePractise/");
});

When("I login with valid Mydata", () => {
  
  cy.customlogin(data.username, data.password);
});

Then("I should see the products page", () => {
  cy.get(".navbar-brand").should("contain", "ProtoCommerce");
});
