import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import AmazonPage from "../../Pages/WaitStrategies";

const amazon = new AmazonPage();

Given("I open the Amazon homepage", () => {
  amazon.openHomePage();
});

When("I search for {string}", (item) => {
  amazon.searchForItem(item);
});

Then("I should see dynamic search results for {string}", () => {
  amazon.waitForDynamicResults();
});
