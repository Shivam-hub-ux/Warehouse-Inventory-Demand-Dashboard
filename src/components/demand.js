/**
 * Demand Analytics Component
 * Renders the historical demand series for all matching products and a selected SKU.
 */

import {
  calculateAggregatedHistoricalDemand,
  calculateProductHistoricalDemand,
  calculateWarehouseInventoryDistribution,
  calculateStockStatusBreakdown
} from '../js/analytics.js';
import { chartManager } from '../js/charts.js';
import { renderForecastSection } from './forecast.js';

export function renderDemandSection(filters = {}) {
  const warehouseDist = calculateWarehouseInventoryDistribution(filters);
  chartManager.renderWarehouseChart('chart-warehouse-dist', warehouseDist);

  const stockStatusData = calculateStockStatusBreakdown(filters);
  chartManager.renderStockStatusChart('chart-stock-status', stockStatusData);

  const { labels, products } = calculateProductHistoricalDemand(filters);
  const aggregate = calculateAggregatedHistoricalDemand(filters);
  const selector = document.getElementById('demand-sku-select');
  const selectedSku = products.some(product => product.sku === selector?.value)
    ? selector.value
    : 'ALL';
  const selectedProduct = products.find(product => product.sku === selectedSku);

  if (selector) {
    selector.replaceChildren(new Option('All matching products', 'ALL'));
    products.forEach(product => {
      selector.add(new Option(`${product.sku} — ${product.name}`, product.sku));
    });
    selector.value = selectedSku;
    selector.onchange = () => {
      renderDemandSection(filters);
      const selectedFilters = selector.value === 'ALL'
        ? filters
        : { ...filters, sku: selector.value };
      const horizon = Number.parseInt(
        document.getElementById('forecast-horizon-select')?.value,
        10
      ) || 3;
      renderForecastSection(selectedFilters, horizon);
    };
  }

  const datasets = [{
    label: 'All matching products',
    data: aggregate.values,
    borderColor: '#2563EB',
    backgroundColor: 'rgba(37, 99, 235, 0.10)',
    fill: true
  }];

  if (selectedProduct) {
    datasets.push({
      label: `${selectedProduct.sku} — ${selectedProduct.name}`,
      data: selectedProduct.values,
      borderColor: '#7C3AED',
      backgroundColor: 'rgba(124, 58, 237, 0.08)',
      fill: false
    });
  }

  chartManager.renderDemandHistoryChart('chart-demand-history', { labels, datasets });
}
