

const {Given, When, Then, Before, After} = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

let browser;
let page;



Before(async function () {
  // browser = await chromium.launch({headless: false});
  // page = await browser.newPage();

  console.log('BROWSER OPENED');


});

Given('As a user launch url', async function () {
  //await page.goto('https://the-internet.herokuapp.com/login');
  console.log('URL launched');

  // User name = codfis
});

When('As a user enter username {string}', function (user) {

  this.username = user;

  console.log("Entering username : ", user);
});

Then('User prints username', function () {
  console.log("Printing username : ", this.username);
});


After(async function () {
  //await browser.close();
  console.log('BROWSER CLOSED');
  console.log('====================');
});