Feature: Login With Custom Command

  Scenario: Successful login using custom command
    Given I open the login page
    When I login with valid Mydata
    Then I should see the products page
