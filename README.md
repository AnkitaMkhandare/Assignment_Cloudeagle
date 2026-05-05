# Assignment_CloudEagle – Amazon.in HP Smart Tank 589 Automation

## 🎯 Overview
End-to-end QA automation suite for Amazon.in HP Smart Tank 589 printer flow using **Playwright + JavaScript** with **Google Chrome**. Implements **Page Object Model (POM)** with 10 positive test scenarios covering the complete purchase flow.

---

## 📁 Project Structure

```
Assignment_CloudEagle/
├── pages/                          # Page Object Model classes
│   ├── HomePage.js                 # Amazon homepage - navigation & search
│   ├── SearchResultsPage.js        # Search results - product listing & selection
│   ├── ProductDetailPage.js        # Product detail - title, qty, add to cart
│   └── CartPage.js                 # Shopping cart - item & quantity verification
├── tests/
│   └── positive-scenarios.spec.js  # 10 positive test scenarios
├── playwright.config.js            # Playwright configuration (Chrome, screenshots)
├── package.json                    # Node.js dependencies
└── README.md
```

---

## ✅ Positive Scenarios (10)

| # | Scenario | Expected Result | Status |
|---|----------|----------------|--------|
| 1 | Launch Amazon.in | Homepage loads successfully | ✅ PASS |
| 2 | Search "HP smart tank" | Search results displayed | ✅ PASS |
| 3 | Verify product listing | At least one product listed | ✅ PASS |
| 4 | Locate "Smart Tank 589" | Product found in results | ✅ PASS |
| 5 | Click product | Product detail page opens in new tab | ✅ PASS |
| 6 | Verify product title | Title contains "Smart Tank 589" | ✅ PASS |
| 7 | Select quantity = 2 | Quantity dropdown set to 2 | ✅ PASS |
| 8 | Add to Cart | Confirmation message displayed | ✅ PASS |
| 9 | Verify Cart Subtotal | Subtotal displayed with ₹ symbol | ✅ PASS |
| 10 | Go to Cart | Cart shows correct item name and qty = 2 | ✅ PASS |

**Result: 10/10 passed (~5 min)**

---

## 🚀 How to Run

### Prerequisites
- Node.js (v16+)
- Google Chrome

### Setup & Run
```bash
npm install
npx playwright install chromium
npx playwright test
```

### View HTML Report
```bash
npx playwright show-report
```

---

## 🏗️ Architecture

### Page Object Model (POM)
- **HomePage**: `navigate()`, `search(keyword)`
- **SearchResultsPage**: `getResultCount()`, `findProductByName()`, `clickProduct()`
- **ProductDetailPage**: `getProductTitle()`, `selectQuantity()`, `addToCart()`, `goToCart()`
- **CartPage**: `isCartPageLoaded()`, `getItemName()`, `getQuantity()`

### Best Practices
- Dynamic waits (`waitForSelector`) — no fixed sleeps
- Robust locators: `span#productTitle`, `a:has(h2)`, `data-component-type`
- Ad filtering in search results (`AdHolder` detection)
- New tab handling via `page.waitForEvent('popup')`
- Screenshots on every test, HTML reporting

---

## ⚙️ Configuration

| Setting | Value |
|---------|-------|
| Browser | Google Chrome |
| Viewport | 1920 × 1080 |
| Screenshots | On (every test) |
| Test Timeout | 120s |
| Reporter | List + HTML |

---

## 🐛 Issues Fixed During Development

| Issue | Fix |
|-------|-----|
| Homepage title loads async | Wait for search box instead |
| Search results include ads | Filter `AdHolder` items |
| Product link selector mismatch | `a:has(h2)` with fallback chain |
| `#productTitle` strict mode error | Use `span#productTitle` |