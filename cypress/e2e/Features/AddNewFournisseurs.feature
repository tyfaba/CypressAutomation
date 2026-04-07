Feature: Add new Fournisseurs

    Feature Description
    Background:
        Given I am on the login page
        When  I enter valid credentials
        Then I should be redirected to the dashboard page
    
    Scenario: Add a new fournisseurs
        Given I navigate to Add new Fournisseurs page
        Then I should be able to add a new Fournisseurs with valid details