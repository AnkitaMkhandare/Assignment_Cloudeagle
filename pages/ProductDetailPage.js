class ProductDetailPage {
  constructor(page) {
    this.page = page;
    this.productTitle = 'span#productTitle';
    this.quantityDropdown = '#quantity';
    this.addToCartButton = '#add-to-cart-button';
    this.cartConfirmation = '#NATC_SMART_WAGON_CONF_MSG_SUCCESS, #sw-atc-confirmation, #attachDisplayAddBase498';
    this.subtotalSelector = '#sw-subtotal, #NATC_SMART_WAGON_CONF_MSG_SUCCESS';
    this.goToCartButton = '#sw-gtc, a#hlb-view-cart-announce, a[href*="/cart"]';
  }

  async getProductTitle() {
    await this.page.waitForSelector(this.productTitle, { timeout: 10000 });
    const title = (await this.page.locator(this.productTitle).innerText()).trim();
    console.log(`  → Product title: "${title}"`);
    return title;
  }

  async isProductTitleContains(expected) {
    const title = await this.getProductTitle();
    return title.toLowerCase().includes(expected.toLowerCase());
  }

  async isQuantityDropdownAvailable() {
    const count = await this.page.locator(this.quantityDropdown).count();
    console.log(`  → Quantity dropdown available: ${count > 0}`);
    return count > 0;
  }

  async selectQuantity(qty) {
    console.log(`  → Selecting quantity: ${qty}...`);
    await this.page.locator(this.quantityDropdown).selectOption(String(qty));
    console.log(`  → Quantity set to ${qty}.`);
  }

  async addToCart() {
    console.log('  → Clicking "Add to Cart" button...');
    await this.page.click(this.addToCartButton);
    await this.page.waitForLoadState('domcontentloaded');
    console.log('  → Add to Cart clicked.');
  }

  async isCartConfirmationDisplayed() {
    try {
      await this.page.waitForSelector(this.cartConfirmation, { timeout: 10000 });
      console.log('  → Cart confirmation message displayed.');
      return true;
    } catch {
      console.log('  → Cart confirmation NOT displayed.');
      return false;
    }
  }

  async isSubtotalDisplayed() {
    try {
      await this.page.waitForSelector('#sw-subtotal', { timeout: 5000 });
      const visible = await this.page.locator('#sw-subtotal').isVisible();
      console.log(`  → Subtotal visible: ${visible}`);
      return visible;
    } catch {
      return false;
    }
  }

  async getSubtotalText() {
    const text = await this.page.locator('#sw-subtotal').innerText();
    console.log(`  → Subtotal text: "${text}"`);
    return text;
  }

  async goToCart() {
    console.log('  → Clicking "Go to Cart" button...');
    await this.page.click(this.goToCartButton);
    await this.page.waitForLoadState('domcontentloaded');
    console.log('  → Navigated to cart page.');
  }
}

module.exports = ProductDetailPage;