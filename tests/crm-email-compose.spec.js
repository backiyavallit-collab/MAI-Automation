
import { test, expect } from '@playwright/test';

test('MAI CRM - Login and Compose Email', async ({ page }) => {

    test.setTimeout(120000);

    // STEP 1: Open CRM login page
    await page.goto(
        'https://qa-admin.myproject.ai/sign-in?redirectAfterLogin=%2F'
    );

    // STEP 2: Enter QA email
    await page.getByRole('textbox', {
        name: 'Mail Address *'
    }).fill('backiyavalli.t@maicorporation.co.in');

    // STEP 3: Accept terms and continue
    await page.getByRole('checkbox', {
        name: "By signing up you accept MAI'"
    }).check();

    await page.getByRole('button', {
        name: 'Next'
    }).click();

    // STEP 4: Enter OTP
    const otpField = page.locator(
        'input[inputmode="numeric"][maxlength="4"]'
    );

    await expect(otpField).toBeVisible({ timeout: 30000 });
    await otpField.fill('3280');

    // STEP 5: Verify successful login
    const searchModules = page.getByRole('textbox', {
        name: 'Search modules'
    });

    await expect(searchModules).toBeVisible({
        timeout: 30000
    });

    // STEP 6: Navigate to Contacts
    await searchModules.fill('contact');

    await page.getByRole('link', {
        name: 'Contacts'
    }).click();

    // Handle cookie popup
    const acceptCookies = page.getByText('Accept', {
        exact: true
    });

    if (await acceptCookies.isVisible().catch(() => false)) {
        await acceptCookies.click();
    }

    // STEP 7: Open Raheswaran R contact
    const contactRow = page.getByRole('row').filter({
        hasText: 'Raheswaran R'
    });

    await expect(contactRow).toBeVisible({
        timeout: 15000
    });

    await contactRow.getByRole('button', {
        name: 'Raheswaran R, show profile'
    }).click();

    // Open contact in CRM
    const profileDialog = page.getByRole('dialog', {
        name: 'Raheswaran R'
    });

    await profileDialog.getByRole('link', {
        name: 'Open in CRM'
    }).click();

    // STEP 8: Open Email section
    const emailButton = page.getByRole('main')
        .getByRole('button', {
            name: 'Email',
            exact: true
        })
        .first();

    await expect(emailButton).toBeVisible({
        timeout: 15000
    });

    await emailButton.click();

    // STEP 9: Locate Compose button
    const composeButton = page.getByRole('button', {
        name: 'Compose',
        exact: true
    });

    await expect(composeButton).toBeVisible({
        timeout: 15000
    });

    // STEP 10: Identify the already-open New Message composer
    const composeWindow = page.locator(
        'section[data-window-kind="compose"][data-window-state="normal"]'
    );

    await expect(composeWindow).toBeVisible({
        timeout: 20000
    });

    console.log('New Message composer detected.');

    // STEP 11: Verify recipient
    const recipient = composeWindow.getByRole('textbox', {
        name: 'To'
    });

    await expect(recipient).toBeVisible();

    console.log('Recipient field is visible.');

    // STEP 12: Locate subject and enter unique subject
    const subject = composeWindow.getByRole('textbox', {
        name: 'Subject'
    });

    await expect(subject).toBeVisible();

    const emailSubject =
        `Playwright Automation Test Email ${Date.now()}`;

    await subject.fill(emailSubject);

    await expect(subject).toHaveValue(emailSubject);

    console.log('Subject entered and verified:', emailSubject);

    // STEP 13: Enter email body
    const emailBody = composeWindow.getByRole('textbox', {
        name: 'Write your email'
    });

    await expect(emailBody).toBeVisible();

    const emailContent =
        'Hello Raheswaran, this is an automated test email from MAI CRM.';

    await emailBody.fill(emailContent);

    // STEP 14: Verify email content
    await expect(emailBody).toContainText(emailContent);
    await expect(subject).toHaveValue(emailSubject);

    console.log('Subject and email body verified successfully.');

    // STEP 15: Wait for actual Send API response
    const sendApiResponsePromise = page.waitForResponse(
        response =>
            response.url().includes(
                '/api/maiAdmin/composeEmail/sendComposedEmail'
            ) &&
            response.request().method() === 'POST',
        { timeout: 30000 }
    );

    // STEP 16: Click Send
    const sendButton = composeWindow.getByRole('button', {
        name: 'Send',
        exact: true
    });

    await expect(sendButton).toBeVisible();

    await sendButton.click();

    console.log('Send button clicked.');

    // STEP 17: Capture actual API response
    const sendApiResponse = await sendApiResponsePromise;

    console.log('========== SEND API RESULT ==========');
    console.log('API URL:', sendApiResponse.url());
    console.log('HTTP STATUS:', sendApiResponse.status());

    expect(sendApiResponse.status()).toBe(200);

    const responseBody = await sendApiResponse.json();

    console.log('RESPONSE BODY:', JSON.stringify(responseBody));

    expect(responseBody.success).toBe(true);
    expect(responseBody.list.successful).toBe(1);
    expect(responseBody.list.failed).toBe(0);

    console.log('Email successfully sent through API.');

    // STEP 18: Click Sent filter
    const sentButton = page.locator(
        'button[data-person-filter="sent"]'
    );

    await expect(sentButton).toBeVisible({
        timeout: 15000
    });

    await sentButton.click();

    console.log('Sent filter clicked successfully.');

    // STEP 19: Verify the exact unique subject in Sent
    const sentEmailSubject = page.getByText(
        emailSubject,
        { exact: true }
    );

    await expect(sentEmailSubject).toBeVisible({
        timeout: 30000
    });

    // console.log(
    //     'Email successfully verified in Sent section:',
    //     emailSubject
    // );

});
