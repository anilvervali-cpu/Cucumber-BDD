Feature: Products API Validation

  Scenario: Validate products API response
    Given I send a request to the products API
    Then I should receive a valid list of products
  