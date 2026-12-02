import { expect, test } from '@playwright/test';

test.describe('Parcours E2E EHS LYNX AFRIK', () => {
  test('la page d’accueil, les services, le catalogue et LYNX Academy répondent correctement', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Risques');

    await page.goto('/services');
    await expect(page.getByText('Hygiène industrielle')).toBeVisible();

    await page.goto('/produits');
    await expect(page.getByText('SV 973A')).toBeVisible();

    await page.goto('/lynx-academy');
    await expect(page.getByText('OHTA 201')).toBeVisible();
  });
});
