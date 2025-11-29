@aboutus @ui
Feature: Validate About Us page after login
  As a logged-in user
  I want to view the About Us page
  So that I can verify the application information

  Background:
    Given I am on the login page
    When I enter valid username "shishu786" and password "ZXCcxz@786"
    And I click the login button
    Then I should be redirected to the dashboard page

  Scenario: Validate About Us page content
    When I navigate to the About Us page
    Then I should see the About Us title
    And I should verify the About Us content is visible
