Feature: Login using Excel data

  Scenario: Validate login using data from Excel
    Given I open Rahul Shetty login page
    When I login using Excel data
    Then I should see login results
