Feature: Handle links that open in new tabs or windows

  Scenario: Remove target attribute and open link in same tab
    Given I open the multiple windows demo page
    When I remove target attribute from the new-window link and click it
    Then I should stay in the same browser tab and load the new page
