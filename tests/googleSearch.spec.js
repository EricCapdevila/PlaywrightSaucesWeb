// @ts-check



import { test, expect } from '@playwright/test';
import { GooglePage } from '../pom/GooglePage';

test('has search box and searches correctly', async ({ page }) => {
  const google = new GooglePage(page);

  await google.goto();
  await google.rejectCookiesIfVisible();
  await google.search('cat');

  // Aquí podrías validar resultados si quisieras
});