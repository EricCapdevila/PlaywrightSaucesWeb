// @ts-check



import { test, expect } from '@playwright/test';
import { SauceDemoPage } from '../pom/SauceDemoPage';


// positive tests

test('login with correct credentials works', async ({ page }) => {
  const site = new SauceDemoPage(page);

  await site.goto();
  await site.fillLoginCredentials('standard_user', 'secret_sauce');
  await site.doLogin();
  await expect(site.error).toHaveCount(0);

});

test('login with correct credentials works', async ({ page }) => {
  const site = new SauceDemoPage(page);

  await site.goto();
  await site.fillLoginCredentials('standard_user', 'secret_sauce');
  await site.doLogin();
  await expect(site.error).toHaveCount(0);

});

//negative tests

test('login with incorrect credentials shows error', async ({ page }) => {
  const site = new SauceDemoPage(page);

  await site.goto();
  await site.fillLoginCredentials('standard_user', 'wrong pass');
  await site.doLogin();
  await expect(site.error).toBeVisible();

});