import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import TablePage from "../../Pages/CalculationPage";

const cp = new TablePage();
let sum = 0;

Given("I open the Rahul Shetty practice page", () => {
  cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
});

When("I read all course prices from the table", () => {
  sum = 0;

  cp.priceList().each(($el) => {
    const price = Number($el.text().trim());
    sum += price;
  });
});

Then("the total should match the calculated amount", () => {
  
  cy.log("Calculated total: " + sum);


  expect(sum).to.equal(235);  
});