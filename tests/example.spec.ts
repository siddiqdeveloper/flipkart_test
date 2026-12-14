import { test, expect } from '@playwright/test';
test('separate contexts have separate pages', async ({ browser }) => {
 const contextA = await browser.newContext();
 const contextB = await browser.newContext();



 const pageA = await contextA.newPage();
 const pageB = await contextB.newPage();
 await pageA.goto('https://www.swastikonlinestore.com/desktops');
 await pageB.goto('https://www.swastikonlinestore.com/product/hp-laserjet-tank-mfp-2606sdw-printerl');

 await contextA.close();
 await contextB.close();
});
