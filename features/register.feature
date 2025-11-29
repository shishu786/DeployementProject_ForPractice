@register
Feature: User Registration

  Scenario: Register a new user using json data
    Given I am on the registration page
    When I fill all the registration fields using json data
    And I submit the registration form
    Then I should be registered successfully
