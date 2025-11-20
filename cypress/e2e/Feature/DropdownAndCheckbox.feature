Feature: Dropdown and Checkbox Testing
  Validate dropdown and checkbox functionalities on the practice page

  Scenario: Select dropdown and toggle checkbox states
    Given I open the Automation Practice page
    When I select "Option2" from the dropdown
    When I check "Option1" and "Option3" checkboxes
    Then those checkboxes should be selected
    When I uncheck "Option1" and "Option3" checkboxes
    Then those checkboxes should not be selected
