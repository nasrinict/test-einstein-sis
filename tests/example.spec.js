// Loads Playwright into your Node.js app
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Go to login page
  await page.goto('https://test-einstein.orbundsis.com/einstein-freshair/touch/index.jsp');
    // Click on username field and enter username
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('test.admin0');
  // press tab, Click on password field and enter password
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Live_test@22!');
  // Select role
  await page.getByLabel('Role').selectOption('4');
  // Click on "Login" button
  await page.getByRole('button', { name: 'Login >>' }).click();
  // Opens Playwright inspector and keeps browser open
   //await page.pause();
  // Simply keeps browser open without playwright inspector
   //await new Promise(() => {});

   await page.getByRole('button', { name: ' Students ' }).click();
  await page.getByRole('link', { name: ' Student records' }).click();
  await page.locator('iframe[name="mainframe"]').contentFrame().getByRole('link', { name: 'AAA BB' }).click();
});