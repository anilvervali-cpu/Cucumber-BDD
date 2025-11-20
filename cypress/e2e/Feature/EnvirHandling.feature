Feature: OrangeHRM Login

  Scenario: Login using QA environment credentials
    Given I open OrangeHRM login page
    When I login using QA environment credentials
    Then I should see OrangeHRM dashboard
