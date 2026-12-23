
import { test, expect } from '@playwright/test';

test('API Testing - GET Request', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    console.log('Status Code:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(responseBody).toHaveProperty('id', 1);
    expect(responseBody).toHaveProperty('title');
});

test('API Testing - POST Request', async ({ request }) => {

    const response = await request.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
            data: {
                title: 'Playwright API Testing',
                body: 'Learning POST request using Playwright',
                userId: 1
            }
        }
    );

    console.log('Status Code:', response.status());

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(responseBody.title).toBe('Playwright API Testing');
    expect(responseBody.userId).toBe(1);
});

test('API Testing - PUT Request', async ({ request }) => {

    const response = await request.put(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                id: 1,
                title: 'Updated using Playwright',
                body: 'Testing PUT API request',
                userId: 1
            }
        }
    );

    console.log('Status Code:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(responseBody.title).toBe('Updated using Playwright');
    expect(responseBody.id).toBe(1);
});

test('API Testing - PATCH Request', async ({ request }) => {

    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                title: 'Only Title Updated using PATCH'
            }
        }
    );

    console.log('Status Code:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(responseBody.title).toBe('Only Title Updated using PATCH');
    expect(responseBody.id).toBe(1);
});

test('API Testing - DELETE Request', async ({ request }) => {

    const response = await request.delete(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    console.log('Status Code:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

});

test('API Testing - Invalid ID', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/999999'
    );

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(response.status()).toBe(404);

});

test('API Testing - POST with Missing Title', async ({ request }) => {

    const response = await request.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
            data: {
                body: 'Testing missing mandatory field',
                userId: 1
            }
        }
    );

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(response.status()).toBe(201);

    expect(responseBody).not.toHaveProperty('title');

});


test('API Testing - Response Time', async ({ request }) => {

    const responseTimes = [];

    // Run the API 3 times
    for (let i = 0; i < 3; i++) {

        const startTime = Date.now();

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/posts/1'
        );

        const endTime = Date.now();

        const responseTime = endTime - startTime;

        responseTimes.push(responseTime);

        console.log(`Request ${i + 1}: ${responseTime} ms`);

        expect(response.status()).toBe(200);
    }

    const averageTime =
        responseTimes.reduce((sum, time) => sum + time, 0) /
        responseTimes.length;

    console.log('Average Response Time:', averageTime, 'ms');

    expect(averageTime).toBeLessThan(3000);
});

test('API Testing - Bearer Token Authentication', async ({ request }) => {

    const token = 'demo-token-123';

    const response = await request.get(
        'https://httpbin.org/bearer',
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(response.status()).toBe(200);
    expect(responseBody.authenticated).toBe(true);
    expect(responseBody.token).toBe(token);

});


test('API Testing - Invalid Bearer Token', async ({ request }) => {

    const response = await request.get(
        'https://httpbin.org/bearer',
        {
            headers: {
                Authorization: 'Bearer invalid-token-123'
            }
        }
    );

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(response.status()).toBe(200);
    expect(responseBody.authenticated).toBe(true);
    expect(responseBody.token).toBe('invalid-token-123');

});



