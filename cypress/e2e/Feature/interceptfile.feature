Feature: Network Interception and Modification

  Scenario: Intercept and modify a network request
    Given I open website
    When the book API response
    And I click Books button
    Then I should receive the mocked book response