import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import DropdownCheckboxPage from "../../Pages/DropdownCheckboxPage";


const dropdownCheckboxPage = new DropdownCheckboxPage();

Given("I open the Automation Practice page", () => {
  dropdownCheckboxPage.openPage();
});


When("I select {string} from the dropdown", (option) => {
  dropdownCheckboxPage.selectDropdown(option);
});

When("I check {string} and {string} checkboxes", (option1, option2) => {
  dropdownCheckboxPage.checkOptions(option1, option2);
});

Then("those checkboxes should be selected", () => {
  cy.get("input[value='option1']").should('be.checked');
  cy.get("input[value='option3']").should('be.checked');
});

When("I uncheck {string} and {string} checkboxes", (option1, option2) => {
  dropdownCheckboxPage.uncheckOptions(option1, option2);
});

Then("those checkboxes should not be selected", () => {
  cy.get("input[value='option1']").should('not.be.checked');
  cy.get("input[value='option3']").should('not.be.checked');
});