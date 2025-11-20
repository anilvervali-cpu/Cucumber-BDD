import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import DynamicTablePag from "../../Pages/DynamicTablePage";
const dynamicTablePage = new DynamicTablePag(); 

let totalRows = 0;
let totalColumns = 0;
let totalPages = 0;

Given("I open the customer table page", () => {
  dynamicTablePage.openCustomerPage();
});

When("I count the table rows", () => {
  dynamicTablePage.countRows().then((rows) => {
    totalRows = rows;
    cy.log(`Found ${rows} rows`);
  });
});

Then("it should have 7 rows", () => {
  expect(totalRows).to.equal(7);
});

When("I count the table columns", () => {
  dynamicTablePage.countColumns().then((cols) => {
    totalColumns = cols;
    cy.log(`Found ${cols} columns`);
  });
});

Then("it should have 10 columns", () => {
  expect(totalColumns).to.equal(10);
});

When("I read all table data", () => {
  dynamicTablePage.readAllTableData();
});
When("I get the total pages", () => {
  dynamicTablePage.getTotalPages();
});

Then("pages should be displayed", () => {
  const totalPages = Cypress.env("totalPages");
  expect(totalPages).to.be.greaterThan(0);
});
