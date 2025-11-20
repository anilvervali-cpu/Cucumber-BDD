Feature: File Download

  Scenario: Validate CSV file content after download
    Given I am on the file download page
    When I download the CSV file
    Then The CSV file should contain valid data
