class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.resultsContainer = 'div.s-main-slot';
    this.resultItems = "[data-component-type='s-search-result']";
  }

  async hasResults() {
    await this.page.waitForSelector(this.resultsContainer, { timeout: 10000 });
    const count = await this.page.locator(this.resultItems).count();
    console.log(`  → Found ${count} search result items.`);
    return count > 0;
  }

  async getResultCount() {
    return await this.page.locator(this.resultItems).count();
  }

  async findProductByName(productName) {
    await this.page.waitForSelector(this.resultsContainer, { timeout: 15000 });
    await this.page.waitForTimeout(2000);
    const products = this.page.locator(this.resultItems);
    const count = await products.count();
    console.log(`  → Scanning ${count} products for "${productName}"...`);
    for (let i = 0; i < count; i++) {
      const product = products.nth(i);
      const isVisible = await product.isVisible().catch(() => false);
      if (!isVisible) continue;
      // Skip ad items
      const classes = await product.getAttribute('class').catch(() => '');
      if (classes.includes('AdHolder')) {
        console.log(`  → Skipping ad at position ${i + 1}.`);
        continue;
      }
      const text = await product.innerText().catch(() => '');
      if (text.toLowerCase().includes(productName.toLowerCase())) {
        console.log(`  → Found "${productName}" at position ${i + 1}.`);
        return i;
      }
    }
    console.log(`  → "${productName}" not found in results.`);
    return -1;
  }

  async clickProduct(index) {
    const product = this.page.locator(this.resultItems).nth(index);
    
    // Amazon structure: h2 heading with brand, then sibling <a> with product title containing h2
    // Use the link that contains a h2 heading inside it
    let link = product.locator('a:has(h2)').first();
    if (await link.count() === 0) {
      link = product.locator('h2 a').first();
    }
    if (await link.count() === 0) {
      link = product.locator('a.a-link-normal').first();
    }
    
    await link.waitFor({ state: 'visible', timeout: 15000 });
    const productText = await link.innerText().catch(() => 'Unknown');
    console.log(`  → Clicking on product: "${productText.substring(0, 60)}..."`);
    
    // Product links on Amazon open in new tab
    const pagePromise = this.page.context().waitForEvent('page', { timeout: 10000 }).catch(() => null);
    await link.click();
    const newPage = await pagePromise;

    if (newPage) {
      await newPage.waitForLoadState('domcontentloaded');
      console.log('  → Product opened in new tab.');
      return newPage;
    }
    await this.page.waitForLoadState('domcontentloaded');
    console.log('  → Product page loaded in same tab.');
    return this.page;
  }
}

module.exports = SearchResultsPage;