const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const { features } = require('node:process');

test('Login test', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('admin123');
    await page.locator('#login').click();
});

// Cucumber - Tool
// BDD (Behaviour Driven Development)
// Plain English Language - Gherkin language


// Gherkin Keywords
feature     Validate the login function for facebook application
Scenario    Verfiy login with valid credentials
Given       As a user open browser and launch facebook url
When        As a user enter username and password    
And         As a user click the login button
Then        As a user i should be displayed with homepage







