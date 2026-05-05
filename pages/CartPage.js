class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = 'div.sc-list-item';
    this.cartItemTitle = 'span.sc-product-title, .sc-item-content-area .a-truncate-cut, .sc-product-link';
    this.cartQuantity = 'span.sc-action-quantity input, select[name*="quantity"]';
    this.cartSubtotal = '#sc-subtotal-amount-activecart';
  }

  async isCartPageLoaded() {
    try {
      await this.page.waitForSelector(this.cartItems, { timeout: 10000 });
      console.log('  → Shopping Cart page loaded.');
      return true;
    } catch {
      console.log('  → Shopping Cart page did NOT load or is empty.');
      return false;
    }
  }

  async getItemName() {
    const name = (await this.page.locator(this.cartItemTitle).first().innerText()).trim();
    console.log(`  → Cart item name: "${name.substring(0, 80)}..."`);
    return name;
  }

  async getQuantity() {
    const qty = await this.page.locator(this.cartQuantity).first().inputValue();
    console.log(`  → Cart quantity: ${qty}`);
    return qty;
  }

  async getSubtotal() {
    const subtotal = (await this.page.locator(this.cartSubtotal).innerText()).trim();
    console.log(`  → Cart subtotal: ${subtotal}`);
    return subtotal;
  }
}

module.exports = CartPage;