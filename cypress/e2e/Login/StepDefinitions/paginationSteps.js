import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import PaginationPage from "../../Pages/PaginationPage";

const pg = new PaginationPage()

let initialData = [];

Given("I open the DataTables page", () => {
  pg.visit();
});

When("I verify the first page has correct data count", () => {
  pg.verifyRowsCount(10);
  pg.getRowData().then((data) => {
    initialData = data;
  });
});

When("I navigate to the next page", () => {
  pg.clickNextPage();
});

Then("I should see the data updated for the next page", () => {
  pg.verifyRowsCount(10);
  pg.verifyPageChanged(initialData);
});
