import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { format, addDays } from "date-fns";
import DatePickerPage from "../../Pages/DatePickerPage";

const datePickerPage = new DatePickerPage();

Given("I am on the date picker page", () => {
  cy.visit("https://demoqa.com/date-picker");
});

When("I select a date 5 days from today", () => {
  const targetDate = addDays(new Date(), 5); // +5 days
  const day = format(targetDate, "d");       // only date: 1–31
  const month = format(targetDate, "MMMM");  // e.g., January
  const year = format(targetDate, "yyyy");   // e.g., 2025

  datePickerPage.openDatePicker();
  datePickerPage.selectMonth(month);
  datePickerPage.selectYear(year);
  datePickerPage.selectDay(day);
});

Then("the selected date should be visible in the input box", () => {
  const expectedDate = format(addDays(new Date(), 5), "MM/dd/yyyy");
  datePickerPage.getInput().should("have.value", expectedDate);
});
