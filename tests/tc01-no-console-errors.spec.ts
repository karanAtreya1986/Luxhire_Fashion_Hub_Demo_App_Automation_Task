import { test, expect } from '@playwright/test';

test('Check console logs for Clothing page and About page in separate tabs', async ({ browser }) => {

  // ---------- TAB 1: CLOTHING ----------
  const context1 = await browser.newContext();
  const clothingPage = await context1.newPage();
  
  //Creates an empty array to store console errors from the Clothing page.
  const clothingErrors: string[] = [];

  // Listener to act when there is error on console.
  // If any console error comes, store in the clothingErrors array.
  clothingPage.on('console', msg => {
    if (msg.type() === 'error') clothingErrors.push(msg.text());
  });

  await clothingPage.goto('products.html');
  await clothingPage.waitForTimeout(300);

  // ClothingPage must have NO errors.
  // Using soft assertion so test does not stop on failures.
  // Pass the clothingErrors array. Custom error message when there are errors.
  // Asserting if there are errors using the toHaveLength method. 
  expect.soft(clothingErrors, 'Clothing page console errors:\n' + clothingErrors.join('\n'))
    .toHaveLength(0);

  await context1.close();


  // ---------- TAB 2: ABOUT PAGE ----------
  const context2 = await browser.newContext();
  const aboutPage = await context2.newPage();

  //Creates an empty array to store console errors from the About page.
  const aboutErrors: string[] = [];

  // Listener to act when there is error.
  aboutPage.on('console', msg => {
    if (msg.type() === 'error') aboutErrors.push(msg.text());
  });

  await aboutPage.goto('about.html');
  await aboutPage.waitForTimeout(300);

  // About page MUST show at least one console error.
  // Soft check that the About page has at least 1 console error. 
  // If not, show the message 'Expected console error on About page'.
  expect.soft(aboutErrors.length, 'Expected console error on About page').toBeGreaterThan(0);

  await context2.close();
});
