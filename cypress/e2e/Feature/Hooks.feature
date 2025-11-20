Feature: Ecommerce shopping flow

  Background:
    Given I open the ecommerce website

  Scenario: Add a product to the cart
    When I add a "ZARA COAT 3" to the cart
    Then The cart should show "ZARA COAT 3"
