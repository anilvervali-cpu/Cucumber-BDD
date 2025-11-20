Feature: Amazon Search Functionality By using Wait Strategies 

  Scenario: Validate search results load dynamically on Amazon
    Given I open the Amazon homepage
    When I search for "laptop"
    Then I should see dynamic search results for "laptop"
