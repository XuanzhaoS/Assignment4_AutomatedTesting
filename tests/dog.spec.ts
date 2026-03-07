import { test, expect } from '@playwright/test';

test.describe('API and E2E Tests', () => {

  test('should return a random dog image successfully', async ({ request }) => {

    const response = await request.get('http://localhost:3001/api/dogs/random');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data).toBeDefined();
    expect(body.data).toHaveProperty('imageUrl');
    expect(typeof body.data.imageUrl).toBe('string');
  });


  test('should return 404 and error message for invalid route', async ({ request }) => {

    const response = await request.get('http://localhost:3001/api/dogs/invalid');
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.error).toBeDefined();
    expect(body.error).toBe('Route not found'); 
  });

  test('should retrieve dog image successfully on page load', async ({ page }) => {

    const responsePromise = page.waitForResponse('**/api/dogs/random');

    await page.goto('/');
    await responsePromise;

    const image = page.getByRole('img');
    await expect(image).toHaveAttribute('src', /^https:\/\//);
  });


  test('should retrieve dog image successfully when button is clicked', async ({ page }) => {
    await page.goto('/');

    const button = page.getByRole('button');
    await expect(button).toBeVisible();

    const responsePromise = page.waitForResponse('**/api/dogs/random');
    await button.click();
    await responsePromise;

    const image = page.getByRole('img');
    await expect(image).toHaveAttribute('src', /^https:\/\//);
  });

  test('should show error message when API call fails', async ({ page }) => {

    await page.route('**/api/dogs/random', async (route) => {
      await route.abort();
    });

    await page.goto('/');

    const errorElement = page.getByText(/error/i);
    await expect(errorElement).toBeVisible();
  });

});