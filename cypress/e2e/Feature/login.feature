Feature: OrangeHRM Login

  Scenario: Verify successful login
    Given user is on the OrangeHRM login page
    When user enters valid username and password
    Then clicks on login button
    Then user should see the dashboard page
