Feature: End to End E-commerce Validation

   Scenario: Online purchase Product
    Given i am on login page
    When login the application
    When add items to cart
    Then Validate the total Price limit
    Then sumbit and Verify Thank you
