import { test, expect } from '@playwright/test';

test.describe('API Smoke & Validation - JSONPlaceholder', () => {
  test('GET /posts/1 returns 200 and expected JSON shape', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
    });
  });

  test('GET /posts/999999 returns 404', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/999999');
    expect(response.status()).toBe(404);
  });
});
