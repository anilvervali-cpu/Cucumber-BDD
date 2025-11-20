import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import DownloadPage from "../../Pages/DownloadPage";



const downloadPage = new DownloadPage();

Given("I am on the file download page", () => {
  downloadPage.openDownloadPage();
});

When("I download the CSV file", () => {
  downloadPage.clickDownloadCSV();
});

Then("The CSV file should contain valid data", () => {
  const csvPath = "cypress/downloads/addresses.csv";

  cy.readFile(csvPath).then((text) => {
     const csvText = text; 
   expect(csvText).to.include('John')
expect(csvText).to.include('Doe')

  });
});
