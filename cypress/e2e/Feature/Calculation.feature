Feature: Validate UI Calculations on Rahul Shetty Website

  Scenario: Validate sum of course prices in the table
    Given I open the Rahul Shetty practice page
    When I read all course prices from the table
    Then the total should match the calculated amount
