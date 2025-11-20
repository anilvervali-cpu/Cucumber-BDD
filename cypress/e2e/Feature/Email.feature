Feature: Email Verification

  Scenario: Verify email through MailHog
    Given I open signup page
    When I trigger email
    Then I should get verification email
    And I open the verification link
