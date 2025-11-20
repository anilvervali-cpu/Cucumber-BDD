Feature: Visual Testing for Rahul Shetty Practice Website

  Scenario: Capture homepage visual screenshot
    Given I open the practice website
    Then I take a screenshot of the homepage

  Scenario: Capture checkbox section visual screenshot
    Given I open the practice website
    When I scroll to the checkbox section
    Then I take a screenshot of the checkbox section

  Scenario: Capture dropdown section visual screenshot
    Given I open the practice website
    When I scroll to the dropdown section
    Then I take a screenshot of the dropdown section
