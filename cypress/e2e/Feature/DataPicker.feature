Feature: Date Picker Selection

  Scenario: Select a date 5 days from today
    Given I am on the date picker page
    When I select a date 5 days from today
    Then the selected date should be visible in the input box
