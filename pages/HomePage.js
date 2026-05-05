class HomePage {
  constructor(page) {
    this.page = page;
    this.url = 'https://www.amazon.in';
    this.searchBox = '#twotabsearchtextbox';
    this.searchButton = '#nav-search-submit-button';
  }

  async navigate() {
    console.log('  → Navigating to Amazon.in...');
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await this.page.waitForTimeout(2000);
    console.log('  → Page loaded. Title: ' + await this.page.title());
  }

  async isLoaded() {
    // Wait for the search box to be present as indicator of page load
    try {
      await this.page.waitForSelector(this.searchBox, { timeout: 15000 });
      return true;
    } catch {
      return false;
    }
  }

  async search(keyword) {
    console.log(`  → Typing "${keyword}" in search box...`);
    await this.page.fill(this.searchBox, keyword);
    console.log('  → Clicking search button...');
    await this.page.click(this.searchButton);
    await this.page.waitForLoadState('domcontentloaded');
    console.log('  → Search results page loaded.');
  }
}

module.exports = HomePage;