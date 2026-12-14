import test, { expect } from "@playwright/test";

test('login test', async ({page}) => {

    
    await page.goto('http://127.0.0.1:5500/index.html')
    await page.getByRole('button', { name: 'Login' }).click();

});
