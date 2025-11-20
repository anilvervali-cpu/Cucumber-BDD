import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";
import ProductsAPI from "../../Pages/ApiValidationPom";

const api = new ProductsAPI();
let apiResponse = [];

Given("I send a request to the products API", () => {
  api.getProducts().then((products) => {
    apiResponse = products;
  });
});

Then("I should receive a valid list of products", () => {
  expect(apiResponse.length).to.be.lessThan(31);
  cy.log("Number of products: " + apiResponse.length);

  apiResponse.forEach((product) => {
    api.validateProductStructure(product);
  });
});
