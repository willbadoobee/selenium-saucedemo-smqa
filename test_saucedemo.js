const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

(async function runSaucedemoTest() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    await driver.get('https://www.saucedemo.com/');

    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    await driver.wait(until.urlContains('/inventory.html'), 5000);
    const titleEl = await driver.findElement(By.className('title'));
    const pageTitle = await titleEl.getText();
    assert.strictEqual(pageTitle, 'Products', `Expected title Products, got ${pageTitle}`);

    await driver.findElement(By.id('add-to-cart-sauce-labs-backpack')).click();

    const badgeEl = await driver.wait(
      until.elementLocated(By.className('shopping_cart_badge')),
      5000
    );
    const cartCount = await badgeEl.getText();
    assert.strictEqual(cartCount, '1', `Expected cart count 1, got ${cartCount}`);

    await driver.findElement(By.className('shopping_cart_link')).click();
    await driver.wait(until.urlContains('/cart.html'), 5000);

    console.log('TEST RESULT: PASS');
    console.log(`Verified page: ${pageTitle} | Cart item count: ${cartCount}`);

    await driver.sleep(5000);
  } catch (err) {
    console.error('TEST RESULT: FAIL');
    console.error(err);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();