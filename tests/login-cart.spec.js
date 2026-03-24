const { test, expect } = require('@playwright/test');

test('login, add iphone X to cart, and verify it in checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('Learning@830$3mK2');
  await page.locator('#signInBtn').click();

  await expect(page).toHaveURL(/.*\/angularpractice\/shop/);

  const iphoneCard = page.locator('.card').filter({ hasText: 'iphone X' });
  await iphoneCard.locator('button').filter({ hasText: 'Add' }).click();

  const checkoutButton = page.getByText(/Checkout\s*\(\s*1\s*\)/).first();
  await expect(checkoutButton).toBeVisible();
  await checkoutButton.click();

  const cartRow = page.locator('h4.media-heading').filter({ hasText: 'iphone X' });
  await expect(cartRow).toHaveCount(1);
  await expect(cartRow).toContainText('iphone X');
});