# Complete Project and Role Study Guide

**Student:** Shivam Bhardwaj
**Programme:** B.Tech CSE, Semester V
**Project:** Warehouse Inventory & Demand Dashboard
**Assigned role:** Demand Analytics & Client-Side Statistical Forecasting Panel

> This guide describes the repository as inspected on 30 October 2026. The active application is the Vanilla JavaScript dashboard loaded by `index.html` and `src/js/app.js`. A second set of React-named files exists under `src/App.jsx`, `src/pages`, `src/hooks`, and some `src/components` folders, but the configured app entry point does not import them. Many are empty placeholders. They are not treated here as running features.

## How to use this guide

Read Chapters 1–6 to explain the whole product, Chapters 7–12 for your role, and Chapters 13–16 for your demonstration and viva. Technical words and equations stay in English; each section also gives simple Hinglish explanations. A code example describes the checked-in implementation, not a proposed future system.

# Part A — Complete Project Knowledge

## Chapter 1: Project Introduction

### What is the project?

The Warehouse Inventory & Demand Dashboard is a browser-based sample operations dashboard. It presents a bundled catalog of products, stock held at four warehouses, product-level monthly demand history, summary metrics, charts, a forecast, SKU analysis, an inventory ledger, and an animated order-fulfilment simulation.

**Simple Hinglish:** Ye ek browser mein chalne wala dashboard hai jo products ka stock, warehouse-wise quantity, demand history aur basic forecast ek jagah dikhata hai.

### Problem statement

Inventory information is easier to review when product quantities, thresholds, warehouse stock, and recent demand appear together. Reviewing separate lists manually can make it harder to spot low stock, compare locations, and estimate upcoming demand. This project demonstrates a consolidated, interactive view using a sample dataset.

### Objectives

1. Show product stock and stock health in one dashboard.
2. Summarize stock units, estimated inventory value, products, warehouses, and demand.
3. Filter inventory-related views by warehouse, category, stock status, and search text.
4. Visualize warehouse stock/capacity and category or SKU metrics.
5. Aggregate product-level monthly demand and produce a simple statistical projection.
6. Demonstrate data validation, SKU preservation, and client-side processing.
7. Simulate a sample order moving through fulfilment stages.

### Real-world applications and advantages over manual review

In a real operation, a dashboard of this kind could help an inventory planner review reorder risks, compare warehouse utilization, and discuss demand patterns. This repository is a demonstration, not a production-connected inventory system: it uses bundled sample data and does not claim to track live stock. Compared with manually inspecting separate sheets, the application can recompute displayed summaries and charts after filters change.

| Manual review | This dashboard demonstration |
|---|---|
| Repeatedly total quantities by hand | Calculates summaries from product records in JavaScript |
| Compare separate warehouse lists | Shows per-warehouse stock and configured capacity together |
| Search sheets manually | Filters product records by text and other criteria |
| Guess a trend from a few values | Shows a transparent, simple statistical projection and historical error metrics |

The benefit is quicker, repeatable exploration of this sample dataset; accuracy still depends on source data and the simple forecasting assumptions.

## Chapter 2: Complete System Architecture

### Architecture at a glance

```mermaid
flowchart TD
  A[Bundled data/warehouse-data.js] --> B[datasetPreparation.js]
  B --> C[DataRepository in src/js/data.js]
  C --> D[Analytics: src/js/analytics.js and skuAnalytics.js]
  D --> E[Forecast: src/js/forecast.js]
  C --> F[UI components]
  D --> F
  E --> F
  F --> G[HTML containers in index.html]
  F --> H[Chart.js via src/js/charts.js]
  I[User changes filters] --> J[WarehouseApp in src/js/app.js]
  J --> C
  J --> F
```

**Flow in words:** `index.html` supplies page structure and loads `src/js/app.js`. The application reads `data/warehouse-data.js` through `DataRepository`, prepares the records, asks analytics and forecasting functions for results, and renders HTML and Chart.js charts. Filter input events update shared filter state and rerender the dashboard sections.

### Frontend, data, analytics, and dashboard layers

- **Frontend/presentation:** `index.html`, `src/css/style.css`, and files in `src/components/` create the page, cards, tables, controls, and visualization containers.
- **Data layer:** `src/js/data.js` exports `DataRepository` and the singleton `dataRepository`. It initializes the bundled data, holds arrays in memory, offers filtering and accessors, exposes state, and supports local stock/order mutations.
- **Preparation/validation:** `src/js/datasetPreparation.js` normalizes and checks product, warehouse, and order records and produces a validation report.
- **Analytics:** `src/js/analytics.js` calculates dashboard KPIs, warehouse distribution, category distribution, stock health, and historical demand aggregation. `src/js/skuAnalytics.js` calculates SKU-focused statistics.
- **Forecasting:** `src/js/forecast.js` combines least-squares linear regression and a three-period weighted moving average. It also calculates historical walk-forward MAE and MAPE.
- **Charts:** `src/js/charts.js` creates and updates Chart.js visualizations.
- **Orchestration:** `src/js/app.js` reads controls, keeps active filters and horizon, and calls the render functions.

### Backend or client-side?

The active dashboard runs on the client side in the browser. The project has no configured backend server, API integration, or database connection. Vite serves the files during development and bundles them for production; Vite is not an application backend. `loadDataset()` accepts a provided object and has an asynchronous interface, but the default source is still bundled in the browser.

**Hinglish:** Backend/API se live data fetch nahi hota. Sample data browser ke JavaScript modules mein bundled hai; calculations browser mein hote hain.

### How modules communicate

`src/js/app.js` imports render functions. `renderDashboardKPIs()` calls `calculateDashboardKPIs()`, demand charts call analytics functions, `renderForecastSection()` calls both forecast functions, and the inventory/SKU components call their respective analytics. Those analytics query `dataRepository`. The repository is the shared in-memory source of prepared product, warehouse, and order records.

## Chapter 3: Technology Stack

| Technology | Actual use in this repository | Why it is used |
|---|---|---|
| HTML | `index.html` contains the page layout, filters, chart canvases, and render targets | Provides semantic page structure and controls |
| CSS | `src/css/style.css` defines colors, layout, cards, tables, and responsive rules | Controls visual style and adapts layouts to screen size |
| JavaScript ES modules | `src/js/` and `src/components/` contain data, calculations, event handling, and UI rendering | Runs application logic in the browser and separates code into importable files |
| Chart.js 4 | Dependency in `package.json`; instantiated in `src/js/charts.js` | Draws interactive bar, doughnut, and line charts on canvas |
| Vite 5 | `vite.config.js`; `npm run dev`, `npm run build`, `npm run preview` | Serves the project during development and bundles static assets |
| Node.js and npm | Package scripts, native Node test runner, dependency installation | Runs tooling and a portion of the test suite; npm manages packages/scripts |
| Vitest 2 | Forecasting and inventory tests (`tests/forecasting.test.js`, `tests/inventory.test.js`) | Provides `describe`, `it`, assertions, and mocks for those tests |
| Node `node:test` | Dataset, repository, and SKU tests | Uses Node’s built-in test runner and strict assertions without another test framework |
| concurrently | `npm test` starts Vitest and Node tests together | Runs the two existing test commands in parallel |

React is not in `package.json` and is not the active page architecture. JSX/React-named paths are not imported by the active `index.html` entry path. Do not describe React as an implemented runtime technology for this dashboard.

**Basic concepts:** JavaScript is the programming language for browser behavior; an API is a defined way for software systems to exchange data; a database is persistent organized storage. This active project has no connected database or API.

## Chapter 4: Complete Feature Explanation

| Feature | What the checked-in app does | Important boundary |
|---|---|---|
| Inventory overview/KPIs | Displays totals and counts computed from filtered products | Figures reflect bundled in-memory data, not a live warehouse feed |
| Warehouse selection | Changes applicable inventory calculations and the warehouse distribution view | The filter checks warehouse membership in product stock records; with the prepared common warehouse keys, it does not itself split product-level demand |
| Category and global search | Filters product records by category and searchable product fields; shared filters rerender views | SKU Analytics also has a separate table search control |
| Stock health | Classifies stock against product `minStock` and `reorderPoint` | A selected warehouse uses that location’s stock in the inventory health calculations |
| Inventory valuation | Multiplies selected quantity by `unitPrice` and sums | It is a sample-data valuation, not an accounting ledger |
| Warehouse distribution | Shows stock and configured capacity by warehouse, with utilization | It is inventory distribution, not demand distribution |
| SKU analytics | Shows unique SKU counts, price and stock summaries, coverage/risk, category metrics, price tiers, and a sortable/searchable ledger | It is implemented separately in `skuAnalytics.js` and should not be confused with aggregate demand forecast |
| Demand history | Shows the aggregate monthly series for matching products and can overlay one selected SKU | Category and search filters apply; warehouse and stock-status filters are excluded because demand history has no warehouse dimension |
| Demand forecast | Projects aggregate filtered product demand with regression and recency weighting | Warehouse is deliberately excluded from forecast demand filters due to missing warehouse-level history |
| Accuracy metrics | Walk-forward validation calculates MAE and MAPE on the same product-filtered aggregate series | MAPE omits zero actual periods; when there are no nonzero actuals it is unavailable (`null`) |
| Pick/pack workflow | Simulates four stages for a bundled order and updates its local status at completion | It is a timer-driven demonstration, not an integration with fulfilment hardware or a live order service |
| Charts | Uses Chart.js for warehouse, stock health, SKU, and demand visualizations | Chart labels and values depend on the filtered data and calculation functions |

**What is not an active feature:** A standalone alerts page and the React-named pages/components are present as empty or unreferenced files rather than wired dashboard features. The active ledger does show stock-status badges and reorder-related cues. There is no user authentication, persistent order processing, live sync, or server-side reporting.

## Chapter 5: Dataset and Data Management

### Actual data shape

The active source is `data/warehouse-data.js`, which exports `WAREHOUSES`, `CATEGORIES`, `MONTHS`, `PRODUCTS`, and `INITIAL_ORDERS`. It contains four warehouses, five categories, twelve month labels, twelve sample product records (`PRD-101` through `PRD-112`), and sample initial orders. Check the source for current values before quoting a particular order count.

```js
{
  id: 'PRD-101',
  sku: 'ELE-UHD-55',
  name: '55" Ultra HD Smart Display',
  category: 'Electronics',
  unitPrice: 499.99,
  warehouseStock: { 'WH-NORTH': 65, 'WH-SOUTH': 42, 'WH-EAST': 18, 'WH-WEST': 85 },
  historicalDemand: [82, 85, 90, 95, 110, 115, 120, 125, 130, 140, 155, 170]
}
```

The array above maps in order to `Jan` through `Dec` in the current `MONTHS` list. It is a product’s monthly series. `warehouseStock` is a separate object whose keys are warehouse IDs and values are inventory quantities.

| Term | Meaning in this project |
|---|---|
| Product | One catalog record with attributes, warehouse quantities, and demand history |
| SKU | Stock Keeping Unit: a product identifier such as `ELE-UHD-55` |
| Category | Product grouping such as Electronics or Home & Kitchen |
| Warehouse | A location such as WH-NORTH in Chicago; each product has stock quantities by location |
| Historical demand | Monthly unit demand stored on the product, without a warehouse key |
| Initial order | Sample order record with items, target warehouse, priority, and workflow status |

### Loading and preparation

`DataRepository` initializes from the bundled constants and passes them through `prepareDataset()` in `src/js/datasetPreparation.js`. The preparation pipeline normalizes SKUs, parses numeric/currency values, validates mandatory product fields and quantity constraints, checks duplicate identifiers, fills applicable defaults, and returns clean data with an audit report. The repository stores the result in memory. `getProducts(filters)` performs category, warehouse, status, search, and other supported filtering; UI changes call the render functions again.

### Dataset limitations

This is a synthetic/sample dataset, not a connected live database. Historical demand is product-level, and stock is warehouse-level. The data does **not** say which share of a product’s historical demand came from each warehouse. Therefore selecting a warehouse cannot produce a valid warehouse-specific demand forecast or accuracy metric. Do not allocate demand proportionally based on current stock; stock is not evidence of historical sales. The data also has a fixed month sequence and limited history, so it cannot establish long-term seasonality or guarantee future demand.

## Chapter 6: Important Project Concepts

- **Inventory management:** Planning and monitoring quantities held for operations. *Hinglish:* Kitna maal available hai aur kab restock chahiye, uska management.
- **SKU:** A unique stock-keeping code used to identify a catalog item. Example: `ELE-UHD-55`.
- **Stock level:** Units currently recorded as available. Here it can be summed across warehouses or read for one location.
- **Minimum stock:** Safety threshold below which inventory is classified as critical in relevant calculations.
- **Reorder point:** Threshold used to identify low/reorder stock. The data preparation docs describe a default when missing.
- **Stock utilization:** `warehouse stock / warehouse capacity × 100`. It describes physical capacity usage, capped at 100% in the chart calculation.
- **Inventory valuation:** `quantity × unit price`; the dashboard sums this estimate for selected records.
- **Demand:** The quantity of product requested/used in a time period. This sample stores monthly historical demand per product.
- **Demand forecasting:** Estimating future demand from past observations with a model. It is an estimate, not a promise.
- **Data visualization:** Representing values with charts so comparisons and patterns are easier to see.
- **KPI:** Key Performance Indicator; a summary value such as total units or stock value.
- **Client-side processing:** Computation performed by the user’s browser using data delivered with the page.
- **Responsive dashboard:** A dashboard layout that adapts to available screen width; CSS media queries are used here.

# Part B — Individual Role

## Chapter 7: My Responsibilities

Your assigned contribution is the **Demand Analytics & Client-Side Statistical Forecasting Panel**. Relevant active files:

| File | Responsibility |
|---|---|
| `src/js/analytics.js` | `calculateAggregatedHistoricalDemand(filters)` sums matching product demand by month; `calculateProductHistoricalDemand(filters)` provides each SKU’s series; warehouse and stock-status filters are excluded |
| `src/js/forecast.js` | `generateAggregateDemandForecast()` makes projections; helper calculations implement least-squares regression and WMA; `calculateForecastAccuracy()` computes walk-forward MAE/MAPE |
| `src/components/forecast.js` | Calls forecast and accuracy functions, draws the aggregate or selected-SKU forecast, and renders trend, baseline, MAE, and MAPE values |
| `src/components/demand.js` | Renders warehouse and stock-health charts plus aggregate monthly demand and an optional selected-SKU series |
| `src/js/charts.js` | Chart.js wrappers for monthly demand history and the demand forecast chart |
| `src/js/app.js` | Supplies current shared filters and forecast horizon to rendering functions |
| `index.html` | Demand-history and forecast panels, SKU selector, horizon control, and data-scope notes |
| `tests/forecasting.test.js` | Forecast, accuracy, demand filtering, and per-SKU monthly series checks |
| `tests/inventory.test.js` | Inventory analytics/chart data calculations including warehouse distribution |

The most recent forecasting reliability change is commit `7ae0a6ec63328969e85de4eefa43376ed6cce522` (`Improve demand analytics and forecasting reliability`). The current working tree also contains later uncommitted work; the guide’s facts are based on the files inspected, not a claim that every change in the working tree belongs to that commit. Git history has multiple authors on older commits, but no checked-in team roster or verified mapping of all four student names to roles was found.

## Chapter 8: Historical Demand Aggregation

`calculateAggregatedHistoricalDemand(filters)` first calls `dataRepository.getProducts(filters)`, gets the month labels, and creates a zero-filled array with one slot per month. For each selected product, it skips a missing history array and adds only finite, non-negative values at valid month indices. It returns the month labels, aggregate values, and the number of selected products.

Simplified implementation excerpt:

```js
const products = dataRepository.getProducts(filters);
const months = dataRepository.getMonths();
const monthlyTotals = new Array(months.length).fill(0);

products.forEach(product => {
  if (!Array.isArray(product.historicalDemand)) return;
  product.historicalDemand.forEach((value, index) => {
    if (index < monthlyTotals.length && Number.isFinite(value) && value >= 0) {
      monthlyTotals[index] += value;
    }
  });
});
```

Line by line: (1) select products using product filters, (2) get labels, (3) initialize totals to zero, (4) skip malformed/missing series, (5) validate every value and index, (6) add it to that month’s total. Example for one month: product A has 82 units and product B has 140, so the aggregate is `82 + 140 = 222` units. For a category-filtered view, only products in that category are added.

Warehouse caveat: the product filter function historically uses warehouse presence to determine which products are available at that location; it does not assign the product’s monthly demand to that warehouse. The forecast module removes the warehouse field before requesting historical demand. Category and search remain in effect. Thus forecasts and accuracy metrics use the same product-level scope.

**Hinglish:** Har month ke liye matching products ki demand add hoti hai. Warehouse key se historical sales ka hissa nahi milta, isliye warehouse-specific demand nikalna valid nahi hai.

## Chapter 9: Weighted Moving Average

A weighted moving average uses a recent window and assigns larger weight to newer observations. In this code, when three periods are available, the weights from oldest to newest are `0.2`, `0.3`, and `0.5`.

\[
\text{WMA} = \frac{\sum_{i=1}^{n} w_i y_i}{\sum_{i=1}^{n} w_i}
\]

For recent demand `[100, 120, 150]`:

\[
\text{WMA} = 100(0.2) + 120(0.3) + 150(0.5) = 131
\]

The weights total 1.0. Function `calculateWeightedMovingAverage(yValues, windowSize=3)` normalizes invalid/negative observations to zero, selects the last values, then applies the weights. For shorter series, the implementation makes ascending weights `[1, 2, ...]` and normalizes by their total.

**Why use it?** Newer demand can be more representative of current conditions than older values, while older recent periods still contribute.

**Limitations:** It only uses a short window; a sudden promotion, disruption, seasonality, or long-term cycle is not modeled explicitly. WMA here is part of a blended forecast, not a standalone declared production planning method.

**Hinglish:** Recent months ko zyada importance milti hai. 150 sabse recent value hai, isliye use 0.5 weight milta hai.

## Chapter 10: Linear Regression

Linear regression fits a straight line to observed demand over time:

\[
y = mx + b
\]

`x` is the time index, `y` is demand, `m` is the slope (average direction/rate of change per step), and `b` is the intercept (line value at x=0). Least squares chooses `m` and `b` to minimize the sum of squared residuals.

\[
m = \frac{n\sum xy - (\sum x)(\sum y)}{n\sum x^2 - (\sum x)^2}, \qquad
b = \frac{\sum y - m\sum x}{n}
\]

Small example: for demand `[10, 12, 14]` at x `[1,2,3]`, the fitted line is `y = 2x + 8`. Slope is 2 units per period, intercept is 8, and the next value at x=4 is 16.

In `src/js/forecast.js`, `calculateLinearRegression()` calculates the sums, slope, and intercept; `predict(x)` rounds the result and clamps it to at least zero. The forecast evaluates future indices after the observed series.

**Limitations:** A straight line assumes a roughly consistent trend. It can miss seasonality and nonlinear changes; long-range extrapolation can be poor. A forecast is a statistical estimate, not a guaranteed outcome.

**Hinglish:** Regression past values par best-fit straight line banati hai. Slope batata hai demand average kitni badh/ghat rahi hai per month.

## Chapter 11: Forecast Accuracy

The implementation evaluates the aggregated demand series with walk-forward testing. It begins with three months of history, predicts the next month, compares prediction with actual, then advances. With 12 monthly observations it evaluates 9 target months (indices 3 to 11).

### MAE — Mean Absolute Error

\[
\text{MAE} = \frac{1}{n}\sum_{t=1}^{n}|A_t-F_t|
\]

`A` is actual demand and `F` is forecast. Suppose actuals are `[100, 120]` and predictions `[90, 130]`. Absolute errors are 10 and 10; MAE is `(10+10)/2 = 10 units`. Lower is better for the same demand scale. MAE remains defined when actual demand is zero.

### MAPE — Mean Absolute Percentage Error

\[
\text{MAPE} = \frac{100}{k}\sum_{t:A_t\ne0}\left|\frac{A_t-F_t}{A_t}\right|
\]

For actuals `[100, 200]` and predictions `[90, 220]`, percentage errors are 10% and 10%, so MAPE is 10%. The code excludes zero-actual periods because division by zero is undefined. Those periods still contribute to MAE. If every evaluated actual is zero, `mape` is `null` and the UI shows `N/A`.

### Empty, zero, and short-history cases

- No matching products or no usable demand history: accuracy returns `{ mae: null, mape: null, evaluatedPeriods: 0 }`.
- Fewer than four monthly values: there is not enough history to train on the first three and evaluate a next step, so accuracy is unavailable.
- Zero actual: absolute error is retained; percentage error is omitted.
- All-zero history: forecasts remain finite and non-negative; the trend percentage is zero when the historical average is zero.
- Forecast horizon: finite input is floored and bounded from 0 to 24; invalid input uses the default three months.

An important interpretation: these metrics measure past one-step predictions under this algorithm on the available aggregate series. They do not prove future accuracy or warehouse-level accuracy.

## Chapter 12: Forecast Integration

`src/js/app.js` gathers warehouse, category, stock-status, and search values. When a filter changes, `renderAll()` invokes dashboard, SKU, demand, forecast, and inventory renderers. The demand SKU selector also scopes the forecast panel to that SKU; the horizon selector changes the number of future monthly periods.

`src/components/forecast.js` does two calculations with the same current filter object: `generateAggregateDemandForecast(filters, forecastMonths)` and `calculateForecastAccuracy(filters)`. Demand calculations exclude warehouse and stock-status filters, which do not describe demand. Category and search filters are retained; a selected SKU further narrows the history and forecast. It sends forecast data to the chart manager and displays trend, average monthly demand, MAE, MAPE, and tested periods.

The demand scope note in the forecast panel states that historical demand is product-level; category/search can change the selected product set; warehouse changes inventory views only because warehouse-specific history is unavailable. No demand is split or estimated across warehouses.

# Part C — Practical and Technical Preparation

## Chapter 13: Complete Project Demonstration

Suggested live walkthrough (about 5 minutes):

1. **Introduce the page (30 seconds):** Explain that this is a browser-only demonstration using bundled sample data.
2. **Show global KPIs (40 seconds):** Name a few visible metrics. Explain that value is quantity times unit price.
3. **Select a warehouse (40 seconds):** Point out that inventory quantities and warehouse distribution change. Explain that the history does not identify sales by warehouse.
4. **Select a category and search (40 seconds):** Show how the product subset changes across inventory-oriented and product-demand views.
5. **Explain stock health (30 seconds):** Compare stock with minimum and reorder thresholds.
6. **Open SKU Analytics (50 seconds):** Explain unique SKUs, price summaries, stock risk, and the separate ledger search/sort.
7. **Show demand and forecast (70 seconds):** Identify history, forecast horizon, forecast curve, and accuracy metrics. Explain regression plus weighted recent demand; clarify product-level scope.
8. **Show pick/pack (40 seconds):** Start the simulation and describe Created → Picking → Packing → Ready. State it is local simulation.
9. **Finish with limits (20 seconds):** Sample data, no server/database, and no warehouse-specific demand history.

### Two-minute project introduction

“Good morning. Our project is the Warehouse Inventory & Demand Dashboard. It is a browser-based demonstration that brings sample product inventory, warehouse quantities, stock health, SKU analytics, monthly demand, and a simple forecast into one interface. The data is prepared and checked in the browser, and the dashboard recomputes its visible summaries when filters change. We use JavaScript modules for the data and calculation logic, Chart.js for visualizations, and Vite for development and the production bundle. The forecasting panel combines a linear trend with a weighted moving average that gives more influence to recent months. It also reports MAE and MAPE using past one-step predictions. One key limitation is that demand history is stored per product rather than per warehouse. So warehouse selection affects inventory views; it does not produce a warehouse-specific demand forecast. The system uses bundled sample data and does not connect to a live backend or database.”

### Five-minute complete project explanation

“The dashboard starts from `index.html`, which provides filter controls and containers for cards, charts, and the inventory table. `src/js/app.js` reads the controls and sends the selected filters to rendering components. The bundled records in `data/warehouse-data.js` include products, four warehouses, categories, month labels, stock by warehouse, product-level monthly demand, and sample orders.

Before the data is used, `datasetPreparation.js` normalizes and validates records. The `DataRepository` in `src/js/data.js` keeps prepared records in memory and provides filtering and access methods. Analytics functions calculate the KPIs, stock health, category summaries, and warehouse stock/capacity values. The SKU analytics engine adds price statistics, coverage, and a product ledger. Chart.js displays the calculated data, while HTML tables and KPI cards show exact values.

The demand engine sums each selected product’s monthly history into a monthly aggregate. The forecast calculates a linear trend and a three-month weighted moving average, then blends them to project the selected horizon. For accuracy, it tests one future month at a time using earlier observations, calculating MAE and MAPE. Zero actual values count in MAE but are excluded from MAPE to avoid division by zero.

The warehouse stock field and demand history have different structures. Stock is keyed by warehouse; historical demand is just a monthly array on the product. That means we can calculate product-filtered demand but cannot honestly say how much demand belongs to one warehouse. The project therefore keeps forecast and accuracy at product-level scope and labels that limitation. Finally, the workflow card simulates an order through four stages locally. It does not send a real order. The app is useful to demonstrate inventory concepts, client-side analytics, and basic forecasting, with the main future improvement being real, timestamped data sources and a warehouse dimension in demand history.”

### Five-minute individual-role explanation

“My assigned role is Demand Analytics and Client-Side Statistical Forecasting. My central aggregation function is `calculateAggregatedHistoricalDemand()` in `src/js/analytics.js`. It requests matching products from the repository and adds valid non-negative observations into month totals. For example, if two selected products have January demand 82 and 140, the January aggregate becomes 222.

In `src/js/forecast.js`, the linear regression function estimates a trend by fitting `y = mx + b` to month indices and demand. The weighted moving average gives the last three months weights 0.2, 0.3, and 0.5, so the most recent month matters most. The forecast blends the linear projection and the recent-demand baseline. It clamps predictions to zero or above and supports the selected horizon.

I also explain the accuracy calculations. The code starts with three months of history, predicts a next month, and compares it with the actual. MAE is the average absolute error in units. MAPE is average absolute percentage error. When actual demand is zero, the period is still used for MAE but skipped in MAPE. If history is too short or there are no matching products, the result is shown as unavailable.

The UI integration lives in `src/components/forecast.js`, which calls both calculations and renders the forecast chart and metrics. `src/js/app.js` supplies the shared category/search filters and chosen horizon. Because the dataset stores demand by product and not by warehouse, both forecast and accuracy calculations remove warehouse from their demand filter while keeping product filters. The panel explains this so nobody mistakes inventory selection for warehouse-specific historical demand.

The method is transparent and lightweight, but it does not model seasonality, promotions, or uncertainty from a fitted probabilistic model. Its displayed range is a simple implementation estimate, not a statistically validated guarantee. The appropriate next step would be collecting demand observations tagged by product, warehouse, and date, then evaluating the model on realistic held-out periods.”

## Chapter 14: Testing and Debugging

### Existing test setup and files

`npm test` runs two commands concurrently: Vitest for `tests/forecasting.test.js` and `tests/inventory.test.js`, and Node’s built-in runner for `tests/clientDataLayer.test.js`, `tests/datasetPreparation.test.js`, and `tests/skuAnalytics.test.js`.

| Test file | Main areas checked |
|---|---|
| `tests/forecasting.test.js` | Forecast horizon, empty matches, non-negative projections, bounds, MAE/MAPE, zero demand, short history, invalid horizon, and identical product filters excluding warehouse |
| `tests/inventory.test.js` | KPIs, warehouse filtering and distribution, category totals, stock health, and demand aggregation |
| `tests/clientDataLayer.test.js` | Repository states, load transitions, empty data, filters, sorting, pagination, lookups, subscriptions, and mutations |
| `tests/datasetPreparation.test.js` | SKU normalization, numeric parsing, validation, duplicate detection, and audit reporting |
| `tests/skuAnalytics.test.js` | Median, price/stock stats, supply coverage, risk, category summaries, price tiers, and empty data |

### Commands

```bash
npm test
npm run build
npm run dev
npm run preview
```

`npm run dev` starts the Vite development server; open the local URL printed by Vite (usually `http://localhost:5173`). `npm run build` runs `vite build` and creates the static bundle in `dist/`. The guide author verified on 30 October 2026 that `npm test` passed **51 tests** and `npm run build` succeeded with Vite 5.4.21. These are the actual commands run for the recent forecast-scope UI change; results can change as the repository changes.

### Debugging approach

1. Reproduce using a known filter and note the displayed result.
2. Trace UI event → `src/js/app.js` → render component → analytics function → repository.
3. Inspect the shape of the source records and distinguish `warehouseStock` from `historicalDemand`.
4. Add a focused test for the calculation/filter behavior in its existing test runner.
5. Run `npm test`, then `npm run build`; inspect the browser console if the runtime UI still behaves unexpectedly.

### Git and GitHub workflow

Git records changes in a local repository. A commit is a saved snapshot; a branch is a line of development. `origin` is a configured remote name, and `main` is the shared branch name. `git status` shows staged and unstaged files. `git diff` reviews unstaged changes; `git diff --cached` reviews staged changes. Stage only intended files, review the staged diff, then commit with a clear message. `git push` sends commits to the remote; do not push without authorization. In this work session, no commit or push was made for this guide.

## Chapter 15: Limitations and Future Scope

### Verified current limitations

- The active app uses bundled sample data and has no backend, database, authentication, or live API.
- Historical demand is stored as a product-level array; there is no warehouse key for each demand observation. Warehouse-specific forecasting is unsupported by the current data.
- The history is a short, fixed sequence of monthly observations. It cannot establish robust seasonality or guarantee predictions.
- The regression/WMA blend is a simple transparent method. The fixed error margin shown in the forecast is a heuristic range, not a confidence interval derived from a fitted probability model. The source uses inconsistent confidence labels in the empty and populated responses; do not claim a statistically validated confidence percentage.
- The order pipeline advances a local simulation timer; it is not a real warehouse workflow integration.
- Files named like React pages/hooks/components exist but are not used by the current Vite entry and some are empty. They are not a usable alternate app as inspected.
- The README contains a test-count statement that is stale relative to the current executed suite; use the verified run result above.

### Realistic future scope (not implemented)

1. Store dated demand transactions with both product/SKU and warehouse identifiers.
2. Connect an authenticated backend/API and persistent database, with data access/error controls.
3. Add import workflows with validation feedback and auditable data refresh.
4. Compare forecasting methods on a larger, time-stamped dataset using out-of-sample backtesting.
5. Model seasonality, promotions, lead time, and uncertainty only when supporting data exists.
6. Add permissioned inventory/order updates and operational integrations.
7. Consolidate or remove the unused React-named placeholders after the team chooses a single frontend architecture.

The correct path to warehouse-specific forecasting is to collect historical demand by warehouse. Do not divide product demand according to current stock or any other unsupported proxy.

## Chapter 16: Team Contributions

The request identifies this as a four-member team project, but the checked-in README, synopsis, documentation, and inspected Git history do **not** provide a verified roster that maps four named members to their assigned contributions. Git authorship is not proof of role ownership. Your individual role is supplied by you: **Demand Analytics & Client-Side Statistical Forecasting Panel**. The repository includes the related active files listed in Chapter 7.

For a presentation, use the team’s approved roster or synopsis to fill in the other three members’ names and responsibilities. Do not attribute their work to yourself or infer assignments from filenames. A safe slide layout is:

| Team member | Assigned responsibility | Verification source |
|---|---|---|
| Shivam Bhardwaj | Demand analytics and client-side statistical forecasting | User-provided role; source paths listed in Chapter 7 |
| Member 2 | Fill from approved team synopsis | Not verified in repository |
| Member 3 | Fill from approved team synopsis | Not verified in repository |
| Member 4 | Fill from approved team synopsis | Not verified in repository |

# Part D — Viva Question Bank

Each answer has a short viva-ready English response and a simple Hinglish explanation. Examples refer to this repository where relevant.

## 1. General project questions (20)

1. **What is your project?** — It is a browser-based warehouse inventory and demand dashboard using bundled sample data. **Hinglish:** Browser mein inventory aur demand dekhne ka sample dashboard.
2. **What problem does it address?** — It puts product stock, warehouse distribution, health, and demand summaries in one interface. **Hinglish:** Alag-alag stock details ko ek jagah dekhna easy hota hai.
3. **What are the main objectives?** — Filter inventory, view KPIs and charts, inspect SKU analytics, and demonstrate a basic demand forecast. **Hinglish:** Stock filter, KPI, chart aur basic forecast dikhana.
4. **Who can use such a dashboard?** — Inventory planners or operations staff could use a production version to review stock patterns. **Hinglish:** Inventory planner stock aur risk review kar sakta hai.
5. **What is a dashboard?** — A dashboard is a screen that combines important metrics and visual summaries. **Hinglish:** Important numbers aur charts ka single screen.
6. **What is frontend?** — Frontend is the user-facing part of an application. **Hinglish:** Jo page user browser mein dekhta aur use karta hai.
7. **What is backend?** — Backend is server-side logic and services that applications may use to store or process data. This project has no configured backend. **Hinglish:** Server wala part hota hai; is project mein connected backend nahi hai.
8. **What is a database?** — A database persistently organizes and stores data. This app instead loads bundled records into browser memory. **Hinglish:** Data permanently rakhne ka structured system; yahan connected database nahi hai.
9. **What is an API?** — An API defines how software components or systems exchange requests and responses. No live API is connected here. **Hinglish:** Software ke beech baat karne ka defined interface; yahan API call nahi hai.
10. **What is JavaScript?** — It is the programming language used here for browser behavior, data filtering, calculations, and rendering. **Hinglish:** Dashboard ki interaction aur calculation chalane wali language.
11. **What is a KPI?** — A Key Performance Indicator is a summary measure used to monitor a goal or condition. **Hinglish:** Performance samajhne ka important number, jaise total stock.
12. **What does client-side mean?** — The user’s browser performs the calculation. **Hinglish:** Calculation user ke browser par hoti hai, server par nahi.
13. **Does the dashboard show live warehouse data?** — No; it reads bundled sample data. **Hinglish:** Nahi, data sample aur project ke saath bundled hai.
14. **What are the main modules?** — Data preparation/repository, analytics, forecasting, chart/UI components, and app orchestration. **Hinglish:** Data, calculation, forecast, UI/chart aur event handling modules.
15. **What does a chart add?** — It helps compare values and notice patterns visually. **Hinglish:** Numbers ka comparison jaldi samajh aata hai.
16. **What is responsive design?** — A layout that adjusts to screen size, supported here by CSS media queries. **Hinglish:** Mobile ya chhoti screen ke hisaab se layout adjust hota hai.
17. **How do filters help?** — They restrict the records used by applicable inventory and product analytics. **Hinglish:** Sirf selected category/search ke matching products dikhte hain.
18. **What is the main advantage over manual review?** — The same calculations are repeatable and update when filters change. **Hinglish:** Har baar manual total nahi; filters par result recalculate hota hai.
19. **Is this a production inventory system?** — No, it is a sample-data demonstration without live integrations. **Hinglish:** Nahi, ye academic/demo project hai, live operations system nahi.
20. **What did you personally work on?** — Demand aggregation and the client-side forecasting panel, according to my assigned role. **Hinglish:** Mera assigned kaam demand analytics aur forecast panel tha.

## 2. Inventory management and warehouse questions (20)

21. **What is inventory management?** — Monitoring stock and planning replenishment so operations have suitable quantities. **Hinglish:** Stock ko track karna aur time par replenish karna.
22. **What is an SKU?** — A Stock Keeping Unit is a code identifying a product variant/item, such as `ELE-UHD-55`. **Hinglish:** Product pehchanne ka unique stock code.
23. **What is a product in this data?** — A record with product identity, category, price, warehouse quantities, and monthly demand history. **Hinglish:** Product ki details aur related stock/demand wala record.
24. **What is stock level?** — The quantity recorded as currently held. **Hinglish:** Abhi available units ki quantity.
25. **What is minimum stock?** — A lower safety threshold used by the app to identify critical stock. **Hinglish:** Safety limit; isse neeche stock critical ho sakta hai.
26. **What is reorder point?** — A threshold that indicates stock may need replenishment. **Hinglish:** Wo level jahan replenishment par dhyan dena chahiye.
27. **What is stock utilization?** — Stock divided by configured warehouse capacity, expressed as a percentage. **Hinglish:** Warehouse ki capacity ka kitna percent occupied hai.
28. **How does the app calculate inventory valuation?** — It multiplies quantity by unit price and sums across selected records. **Hinglish:** Units × price, phir sabka total.
29. **How many warehouses are in the sample?** — Four: North/Chicago, South/Dallas, East/New York, and West/Los Angeles. **Hinglish:** Sample mein chaar locations hain.
30. **How does warehouse filtering work?** — Inventory analytics use the selected warehouse’s stock quantity; repository filtering checks product records with that warehouse key. **Hinglish:** Selected location ki stock quantity se inventory view banta hai.
31. **Does warehouse selection change demand history?** — Not into warehouse-specific history; warehouse is removed from forecast demand filters. **Hinglish:** Nahi, demand history warehouse ke hisaab se stored nahi hai.
32. **How is stock health classified?** — The code compares relevant stock to minimum and reorder thresholds. **Hinglish:** Stock ko minStock/reorderPoint se compare karte hain.
33. **What is a stockout?** — A condition where needed stock is unavailable; this project shows threshold/risk indicators, not live stockout events. **Hinglish:** Demand fulfill karne ko stock na ho.
34. **What is inventory turnover?** — In general, it measures how often inventory is sold/replaced over a period. This dashboard does not calculate a full turnover ratio. **Hinglish:** Ek period mein stock kitni baar sell/replace hua; app ye full metric nahi nikalta.
35. **What is months of supply?** — Approximate available stock divided by a demand rate; the SKU module uses latest monthly demand and returns unavailable for zero demand. **Hinglish:** Current stock demand ke hisaab se lagbhag kitne mahine chalega.
36. **What is inventory valuation useful for?** — It approximates the monetary value of held units using sample unit prices. **Hinglish:** Stock ki approximate price value samajhne ke liye.
37. **What does a warehouse capacity mean here?** — A configured maximum unit capacity used for the utilization comparison. **Hinglish:** Warehouse ke liye data mein di hui total capacity.
38. **What is a category?** — A grouping such as Electronics or Industrial Tools. **Hinglish:** Similar products ka group.
39. **Can warehouse capacity utilization exceed 100% in the chart?** — The calculation caps the displayed percentage at 100%. **Hinglish:** Chart percentage ko 100% par cap karta hai.
40. **What is the limitation of the warehouse data?** — Stock is warehouse-specific, but historical demand is only product-specific. **Hinglish:** Stock location-wise hai, demand history location-wise nahi.

## 3. Technology stack, frontend, and JavaScript questions (15)

41. **Why use HTML?** — It structures the dashboard, controls, and rendering areas. **Hinglish:** Page ke elements ka structure banata hai.
42. **Why use CSS?** — It styles cards, charts, tables, filters, and responsive layouts. **Hinglish:** Page ko style aur responsive banata hai.
43. **Why use JavaScript?** — It handles events, filters, calculations, and dynamic rendering. **Hinglish:** Click/input par logic aur output chalata hai.
44. **What is an ES module?** — A JavaScript file can export functionality and import it elsewhere. **Hinglish:** Code ko alag files mein rakh kar import/export karna.
45. **What is Chart.js used for?** — It draws dashboard charts, including warehouse distribution and demand forecast. **Hinglish:** Data ko charts mein dikhane ke liye.
46. **What is Vite?** — The project’s development server and production bundler. **Hinglish:** Development mein app chalata aur production files bundle karta hai.
47. **What is Node.js used for here?** — It runs project scripts and the Node-native tests. **Hinglish:** Test aur build-related commands chalane ka runtime.
48. **What is npm?** — Node’s package manager and script runner. **Hinglish:** Packages install aur scripts run karne ka tool.
49. **What is a promise?** — A JavaScript object representing a result that may become available asynchronously. **Hinglish:** Aisa result jo baad mein resolve ya fail ho sakta hai.
50. **What is an event listener?** — A callback that runs when an event such as a click or change occurs. **Hinglish:** User ke action par chalne wala handler.
51. **What is an array?** — An ordered collection of values; demand history is a monthly number array. **Hinglish:** Order mein rakhe values ka collection.
52. **What is an object?** — A collection of named properties; `warehouseStock` maps warehouse IDs to quantities. **Hinglish:** Key aur value se bana data structure.
53. **What is a module import?** — It makes an export from another file available in the current file. **Hinglish:** Doosri file ka function yahan use karna.
54. **Is React used in the running dashboard?** — No; the active entry is Vanilla JavaScript. React-named placeholders are not wired into the entry path. **Hinglish:** Nahi, current app HTML aur Vanilla JS se chalti hai.
55. **What does a build do?** — Vite transforms and bundles source assets into a deployable static output in `dist/`. **Hinglish:** Source ko production-ready static files mein convert karta hai.

## 4. My role: forecasting and statistics questions (20)

56. **What is demand forecasting?** — Estimating future demand from historical observations. **Hinglish:** Purani demand dekhkar future demand ka estimate.
57. **What history is used?** — Product-level monthly `historicalDemand` values from the bundled records. **Hinglish:** Har product ki monthly demand array.
58. **How is demand aggregated?** — Matching product values are summed for each month. **Hinglish:** Har month mein selected products ki values add hoti hain.
59. **What is a time series?** — Observations ordered over time, such as monthly demand. **Hinglish:** Time order mein values, jaise Jan se Dec demand.
60. **What is a moving average?** — An average over a recent window of observations. **Hinglish:** Recent periods ka average/trend smoother.
61. **What is WMA?** — Weighted Moving Average gives different importance to observations. **Hinglish:** Sab months ko equal weight nahi milta.
62. **What are the three-period weights?** — Oldest to newest: 0.2, 0.3, and 0.5. **Hinglish:** Sabse recent month ko 0.5, sabse zyada weight.
63. **Why use WMA?** — It lets recent demand influence the baseline more strongly. **Hinglish:** Current pattern ko zyada importance dene ke liye.
64. **What is linear regression?** — It fits a line relating time index `x` to demand `y`. **Hinglish:** Time aur demand ke beech best-fit straight line.
65. **What does slope mean?** — Estimated change in demand for one time step. **Hinglish:** Har month demand average kitni badh ya ghat rahi.
66. **What does intercept mean?** — The fitted line’s value at time index zero. **Hinglish:** Line ka starting/base value at x=0.
67. **What is the hybrid forecast?** — It blends a linear projection with the recent WMA baseline and trend adjustment. **Hinglish:** Regression aur recent weighted average ka mix.
68. **Why choose this algorithm?** — It is simple to explain and implement for a small academic demo; it is not claimed to be universally best. **Hinglish:** Beginner-friendly aur transparent method hai, har dataset ke liye best nahi.
69. **What is MAE?** — Mean absolute difference between actual and predicted values, in demand units. **Hinglish:** Forecast average kitne units se miss hua.
70. **What is MAPE?** — Average absolute error as a percentage of nonzero actual demand. **Hinglish:** Actual ke comparison mein average percentage error.
71. **Why omit zero actuals from MAPE?** — Dividing by zero is undefined; those periods still count in MAE. **Hinglish:** Zero se percentage divide nahi hota, par MAE mein period rehta hai.
72. **What is walk-forward validation?** — Train on earlier observations, predict the next one, then move forward. **Hinglish:** Past data se next month predict, phir window aage badhao.
73. **What if history has fewer than four months?** — Accuracy is unavailable because this implementation needs three training observations and one target. **Hinglish:** Train karne aur test karne ke liye data kam hai.
74. **What happens with empty matching data?** — Forecast series is empty and accuracy metrics are unavailable. **Hinglish:** Match na mile to forecast nahi, metrics N/A.
75. **Can this project forecast one warehouse’s demand?** — Not validly with current data; demand has no warehouse dimension. **Hinglish:** Nahi, warehouse-wise past demand data hi nahi hai.

## 5. Dataset and data processing questions (10)

76. **Where does the active dataset come from?** — `data/warehouse-data.js`. **Hinglish:** Main bundled sample data isi file se aata hai.
77. **What does one product record contain?** — Identity, SKU, name, category, price/thresholds, warehouse stock, and demand history. **Hinglish:** Product detail, location-wise stock aur monthly history.
78. **What does `warehouseStock` represent?** — Warehouse IDs mapped to the product’s stock quantity there. **Hinglish:** Har warehouse mein kitne units hain.
79. **What does `historicalDemand` represent?** — An ordered monthly demand array attached to the product. **Hinglish:** Product ki month-wise demand; warehouse key nahi hoti.
80. **What is data validation?** — Checking and normalizing records against expected fields and rules. **Hinglish:** Data sahi format aur allowed values mein hai ya nahi check karna.
81. **Why preserve SKU as a string?** — Numeric conversion can remove meaningful leading zeros. **Hinglish:** `00123` ko number banane par zeros gayab ho jayenge.
82. **What does normalization do?** — It standardizes data such as trimming and uppercasing SKU strings. **Hinglish:** Values ko consistent format mein lana.
83. **What happens to invalid records?** — The preparation pipeline can reject them and report errors/warnings. **Hinglish:** Galat record reject hota aur report mein reason aata hai.
84. **How does search work?** — Repository search checks product name, SKU, category, and ID fields. **Hinglish:** Naam, SKU, category ya ID text se match.
85. **Can current stock tell us historical demand by warehouse?** — No; present stock is not a record of past sales. **Hinglish:** Aaj ka stock purani warehouse sales ka proof nahi.

## 6. Testing and debugging questions (10)

86. **What test frameworks are used?** — Vitest and Node’s built-in `node:test`. **Hinglish:** Kuch tests Vitest, kuch Node ke native runner se.
87. **How do you run tests?** — Run `npm test`. **Hinglish:** Terminal mein `npm test`.
88. **How do you run a production build?** — Run `npm run build`. **Hinglish:** Bundle validate karne ke liye `npm run build`.
89. **What does a unit test check?** — A focused function or module behavior for known inputs. **Hinglish:** Chhote code part ka expected result check.
90. **How are edge cases tested?** — Tests cover empty results, zero demand, short history, invalid horizon, and filters. **Hinglish:** Boundary cases par expected behavior check hota hai.
91. **Why mock the repository?** — To provide controlled inputs and verify the function’s behavior and filter calls. **Hinglish:** Fixed test data dene aur calls verify karne ke liye.
92. **What does a passing build prove?** — Vite successfully compiled/bundled the project; it does not prove every UI behavior is correct. **Hinglish:** Build syntax/bundle pass, lekin har behavior perfect hone ka proof nahi.
93. **How would you debug a wrong forecast?** — Trace filters, aggregated monthly values, algorithm inputs, then rendered metrics. **Hinglish:** Pehle filters, phir monthly totals, phir formula aur UI check.
94. **What is Git status for?** — It shows branch and staged/unstaged/untracked changes. **Hinglish:** Kaunse files badle aur staged hain, ye dikhata hai.
95. **What should be checked before commit?** — Review the full diff, stage only intended files, and inspect the staged diff. **Hinglish:** Commit se pehle exact changes review aur stage verify karo.

## 7. Architecture, limitations, and future scope questions (5)

96. **How does data flow through the app?** — Bundled source → validation/repository → analytics/forecast → UI components and charts. **Hinglish:** Data load, validate, calculate, phir screen par render.
97. **What is the largest forecasting limitation?** — No warehouse-specific historical demand observations. **Hinglish:** Demand history warehouse-wise nahi hai.
98. **Why not split demand by current warehouse stock?** — Current stock does not show where historical sales happened; splitting would invent data. **Hinglish:** Stock ratio past sales ka evidence nahi hota.
99. **What is a sensible future enhancement?** — Capture date, product, warehouse, and quantity in demand history, then backtest forecasting methods. **Hinglish:** Warehouse-tagged dated sales collect karke forecast validate karo.
100. **What is the most important limitation to disclose in a viva?** — This is a client-side sample-data prototype; its simple forecasts are product-level estimates, not live or warehouse-specific predictions. **Hinglish:** Sample data aur product-level estimate hai, live warehouse prediction nahi.

# Part E — Presentation Preparation

## Suggested live demo sequence

1. Open the dashboard and point out that the system is online-ready but the data is bundled locally.
2. Show the four warehouse selector, category selector, stock status, and search field.
3. Select a warehouse and note the warehouse inventory chart and table values.
4. Select a category or search `ELE-UHD-55`; explain product filtering.
5. Show KPI and SKU analytics, including stock health and unit valuation.
6. Show the historical demand chart and forecast horizon; explain the demand-scope note before discussing values.
7. Point out MAE, MAPE, and evaluated historical periods; explain why a zero actual is skipped only in MAPE.
8. Clear filters and show the sample workflow; start the local pick/pack simulation.
9. Close with limitations and the data needed for warehouse-specific forecasting.

## Common teacher questions and confident response pattern

Use a three-part answer: **definition → project example → limitation**. For example: “MAE is average absolute forecast error in units. Our forecast module computes it in walk-forward evaluation on aggregated product demand. It measures past one-step errors and does not guarantee future accuracy.”

If asked about a feature that is not implemented, say so directly and explain what data or component would be required. If asked about another member’s contribution, refer to the approved team synopsis rather than guessing.

## Repository inspection and evidence notes

Files inspected for this guide include:

- Project/configuration: `README.md`, `package.json`, `package-lock.json` (package scripts/config were reviewed), `vite.config.js`, `index.html`.
- Documentation: `docs/architecture.md`, `docs/dataset.md`, `docs/forecasting.md` (empty at inspection), and `assets/README.md` listing.
- Main data and algorithms: `data/warehouse-data.js`, `src/js/data.js`, `src/js/datasetPreparation.js`, `src/js/analytics.js`, `src/js/forecast.js`, `src/js/skuAnalytics.js`, `src/js/charts.js`.
- Active UI modules/styles: `src/js/app.js`, `src/components/dashboard.js`, `src/components/inventory.js`, `src/components/demand.js`, `src/components/forecast.js`, `src/components/skuAnalytics.js`, `src/components/workflow.js`, `src/css/style.css`.
- Other folders and app structure: file inventory under `src/`, `src/data/`, `src/services/`, `src/hooks/`, `src/pages/`, `src/styles/`, and `src/components/`; the React-named files inspected are empty/unreferenced by the active app entry.
- Tests: `tests/forecasting.test.js`, `tests/inventory.test.js`, `tests/clientDataLayer.test.js`, `tests/datasetPreparation.test.js`, `tests/skuAnalytics.test.js`.
- Git: status before/after document creation and recent history (`git log`).

### Information not verified in repository

- The four-member roster and the other three members’ names/assigned responsibilities. The user supplied only Shivam’s role; no verified team mapping was found.
- An external project synopsis beyond the README and docs present in the repository.
- Any live production dataset, real order processing, backend/API, or database deployment.
- Statistical calibration of the displayed forecast range/confidence wording.

### Git preservation record

Status immediately before creating this document was:

```text
## main...origin/main
 M index.html
M  package-lock.json
M  package.json
 M src/components/demand.js
 M src/js/analytics.js
 M src/js/forecast.js
 M tests/forecasting.test.js
```

After creation, the expected additional change is the new untracked guide `docs/COMPLETE_PROJECT_AND_ROLE_GUIDE.md`. Existing staged package changes and unstaged application/test changes were preserved. No source, dataset, package, or test file was edited for the study guide. No commit or push was performed.
