@login
Feature: Login Feature
    As a user
    I want to log in to the application
    So that I can access my account
    
    Scenario Outline: Successful login with valid credentials
        Given I am on the login page
        When I enter valid username "<username>" and password "<password>"
        And I click the login button
        Then I should be redirected to the dashboard page

        Examples:
          | username | password   |
          | shishu786 | shishu123|
