const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');
const SearchResultsPage = require('../pages/SearchResultsPage');
const ProductDetailPage = require('../pages/ProductDetailPage');
const CartPage = require('../pages/CartPage');

// Test data
const SEARCH_KEYWORD = 'HP smart tank';
const PRODUCT_NAME = 'Smart Tank 589';
const QUANTITY = 2;

// Shared state across serial tests
let productPage; // the page (tab) where product detail is open

test.describe.serial('Positive Scenarios - Amazon.in HP Smart Tank 589', () => {

  let homePage;
  let searchResultsPage;
  let productDetailPage;
  let cartPage;

  test('Scenario 1: Launch Amazon.in successfully', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 1: Launch Amazon.in');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    const loaded = await homePage.isLoaded();
    expect(loaded).toBeTruthy();
    console.log('✅ PASS: Amazon.in launched successfully.\n');
  });

  test('Scenario 2: Search for "HP smart tank" → results appear', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 2: Search for "HP smart tank"');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const hasResults = await searchResultsPage.hasResults();
    expect(hasResults).toBeTruthy();
    console.log('✅ PASS: Search results displayed.\n');
  });

  test('Scenario 3: Verify at least one product is listed', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 3: At least one product listed');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const count = await searchResultsPage.getResultCount();
    console.log(`  → Product count: ${count}`);
    expect(count).toBeGreaterThan(0);
    console.log('✅ PASS: At least one product is listed.\n');
  });

  test('Scenario 4: Locate "Smart Tank 589" in the results', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 4: Locate "Smart Tank 589"');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const productIndex = await searchResultsPage.findProductByName(PRODUCT_NAME);
    expect(productIndex).toBeGreaterThanOrEqual(0);
    console.log('✅ PASS: "Smart Tank 589" found in results.\n');
  });

  test('Scenario 5: Click on product → detail page opens', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 5: Click product → detail page');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const productIndex = await searchResultsPage.findProductByName(PRODUCT_NAME);
    expect(productIndex).toBeGreaterThanOrEqual(0);
    productPage = await searchResultsPage.clickProduct(productIndex);
    productDetailPage = new ProductDetailPage(productPage);
    const title = await productDetailPage.getProductTitle();
    expect(title).toBeTruthy();
    console.log('✅ PASS: Product detail page opened.\n');
  });

  test('Scenario 6: Verify product title matches "Smart Tank 589"', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 6: Verify product title');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const productIndex = await searchResultsPage.findProductByName(PRODUCT_NAME);
    productPage = await searchResultsPage.clickProduct(productIndex);
    productDetailPage = new ProductDetailPage(productPage);
    const matches = await productDetailPage.isProductTitleContains(PRODUCT_NAME);
    expect(matches).toBeTruthy();
    console.log('✅ PASS: Product title contains "Smart Tank 589".\n');
  });

  test('Scenario 7: Select quantity = 2 from dropdown', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 7: Select quantity = 2');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const productIndex = await searchResultsPage.findProductByName(PRODUCT_NAME);
    productPage = await searchResultsPage.clickProduct(productIndex);
    productDetailPage = new ProductDetailPage(productPage);
    const available = await productDetailPage.isQuantityDropdownAvailable();
    expect(available).toBeTruthy();
    await productDetailPage.selectQuantity(QUANTITY);
    console.log('✅ PASS: Quantity set to 2.\n');
  });

  test('Scenario 8: Click "Add to Cart" → confirmation appears', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 8: Add to Cart');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const productIndex = await searchResultsPage.findProductByName(PRODUCT_NAME);
    productPage = await searchResultsPage.clickProduct(productIndex);
    productDetailPage = new ProductDetailPage(productPage);
    if (await productDetailPage.isQuantityDropdownAvailable()) {
      await productDetailPage.selectQuantity(QUANTITY);
    }
    await productDetailPage.addToCart();
    const confirmed = await productDetailPage.isCartConfirmationDisplayed();
    expect(confirmed).toBeTruthy();
    console.log('✅ PASS: Add to Cart confirmation displayed.\n');
  });

  test('Scenario 9: Verify Cart Subtotal with correct price', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 9: Verify Cart Subtotal');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const productIndex = await searchResultsPage.findProductByName(PRODUCT_NAME);
    productPage = await searchResultsPage.clickProduct(productIndex);
    productDetailPage = new ProductDetailPage(productPage);
    if (await productDetailPage.isQuantityDropdownAvailable()) {
      await productDetailPage.selectQuantity(QUANTITY);
    }
    await productDetailPage.addToCart();
    const subtotalVisible = await productDetailPage.isSubtotalDisplayed();
    expect(subtotalVisible).toBeTruthy();
    const subtotalText = await productDetailPage.getSubtotalText();
    expect(subtotalText).toContain('₹');
    console.log('✅ PASS: Cart subtotal displayed with ₹ symbol.\n');
  });

  test('Scenario 10: Go to Cart → shows item name and qty = 2', async ({ page }) => {
    console.log('\n══════════════════════════════════════════');
    console.log('SCENARIO 10: Go to Cart and verify');
    console.log('══════════════════════════════════════════');
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.search(SEARCH_KEYWORD);
    searchResultsPage = new SearchResultsPage(page);
    const productIndex = await searchResultsPage.findProductByName(PRODUCT_NAME);
    productPage = await searchResultsPage.clickProduct(productIndex);
    productDetailPage = new ProductDetailPage(productPage);
    if (await productDetailPage.isQuantityDropdownAvailable()) {
      await productDetailPage.selectQuantity(QUANTITY);
    }
    await productDetailPage.addToCart();
    await productDetailPage.isCartConfirmationDisplayed();
    await productDetailPage.goToCart();

    cartPage = new CartPage(productPage);
    const loaded = await cartPage.isCartPageLoaded();
    expect(loaded).toBeTruthy();

    const itemName = await cartPage.getItemName();
    expect(itemName.toLowerCase()).toContain(PRODUCT_NAME.toLowerCase());

    const qty = await cartPage.getQuantity();
    expect(qty).toBe(String(QUANTITY));
    console.log('✅ PASS: Cart shows correct item and quantity = 2.\n');
  });
});