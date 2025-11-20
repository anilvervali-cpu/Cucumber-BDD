Feature: Customer Table Testing
  Validate the OpenCart admin customer table with POM structure

  Scenario: Verify table rows, columns, data, and pages
    Given I open the customer table page
    When I count the table rows
    Then it should have 7 rows
    When I count the table columns
    Then it should have 10 columns
    When I read all table data
    When I get the total pages
    Then pages should be displayed
