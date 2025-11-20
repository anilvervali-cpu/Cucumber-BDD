Feature: Data Driven Login Test

  Scenario Outline: Login with multiple user credentials
    Given I open the login page
    When I login with username "<username>" and password "<password>"
    Then I should see the result "<expected>"

    Examples:
      | username           | password     | expected     |
      | rahulshettyacademy | learning     | success      |
      | invalidUser        | learning     | failure      |
      | rahulshettyacademy | wrongpass    | failure      |
