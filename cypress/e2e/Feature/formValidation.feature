Feature: Form Validation

  Scenario: Validate error message for invalid credentials
    Given I open the login page for Validation
    When I enter invalid username and password
    And I click on the login button
    Then I should see an error message saying "Incorrect username/password."


  Scenario: Submit the form with valid data
    Given I open the login page for Validation
    When I enter valid username and password
    And I click on the login button
    Then I should see a success message

 