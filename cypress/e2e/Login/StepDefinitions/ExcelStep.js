import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ExcelLoginPom from "../../Pages/ExcelLoginPom";

const excel = new ExcelLoginPom();

Given("I open Rahul Shetty login page", () => {
  excel.open();
});



When("I login using Excel data", () => {

  //Node side se  Excel use karne ke liye
  cy.task("readExcel", { file: "cypress/fixtures/testdata.xlsx" })

    .then((testData) => {

      testData.forEach((row) => {
        cy.log(`Logging in with Username: ${row.username} | Password: ${row.password}`);

        
        // excel.elements.username().clear();
        // excel.elements.password().clear();

        
        excel.login(row.username, row.password);
      });

    });
});



Then("I should see login results", () => {
  excel.elements.Message().should("exist");
});
