Feature: Pagination Testing on DataTables

  Background:
    Given I open the DataTables page

  Scenario: Validate pagination data and navigation
    When I verify the first page has correct data count
    When I navigate to the next page
    Then I should see the data updated for the next page
