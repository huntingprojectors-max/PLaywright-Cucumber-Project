Feature: Validate the login function for application

  Scenario: Verfiy login with valid credentials
    Given As a user launch url
    When As a user enter username "Codfis"
    Then User prints username

  Scenario: Verfiy login with valid credentials
    Given As a user launch url
    When As a user enter username "Amazon"
    Then User prints username
