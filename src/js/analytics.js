
/**
 * Analytics Engine Module
 * Dynamically computes KPIs, stock health metrics, aggregations, and warehouse statistics.
 */

import { dataRepository } from './data.js';

export function calculateDashboardKPIs(filters = {}) {
  const products = dataRepository.getProducts(filters);
  const warehouses = dataRepository.getWarehouses();
  const orders = dataRepository.getOrders();

  let totalInventoryUnits = 0;
  let totalValuation = 0;
  let lowStockCount = 0;
  let criticalStockCount = 0;
  let totalDemandSum = 0;

  products.forEach(p => {
    const productStock =
      filters.warehouse && filters.warehouse !== 'ALL'
        ? (p.warehouseStock[filters.warehouse] || 0)
        : Object.values(p.warehouseStock).reduce(
            (sum, qty) => sum + qty,
            0
          );

    totalInventoryUnits += productStock;
    totalValuation += productStock * p.unitPrice;

    if (productStock <= p.minStock) {
      criticalStockCount++;
    } else if (productStock <= p.reorderPoint) {
      lowStockCount++;
    }

    const latestDemand =
      p.historicalDemand[p.historicalDemand.length - 1] || 0;

    totalDemandSum += latestDemand;
  });

  const totalProducts = products.length;

  const activeWarehouseCount =
    filters.warehouse && filters.warehouse !== 'ALL'
      ? 1
      : warehouses.length;

  const averageDemandPerProduct =
    totalProducts > 0
      ? Math.round(totalDemandSum / totalProducts)
      : 0;

  const ordersProcessedCount = orders.filter(
    o => o.status === 'Ready' || o.status === 'Packing'
  ).length;

  return {
    totalInventoryUnits,
    totalValuation,
    totalProducts,
    activeWarehouseCount,
    lowStockCount,
    criticalStockCount,
    averageDemandPerProduct,
    totalDemandSum,
    ordersProcessedCount
  };
}

export function calculateWarehouseInventoryDistribution(filters = {}) {
  const allWarehouses = dataRepository.getWarehouses();
  const warehouses = filters.warehouse && filters.warehouse !== 'ALL'
    ? allWarehouses.filter(warehouse => warehouse.id === filters.warehouse)
    : allWarehouses;

  const products = dataRepository.getProducts(filters);

  const distribution = warehouses.map(wh => {
    let totalStock = 0;
    let totalValuation = 0;
    let itemTypesCount = 0;

    products.forEach(p => {
      const qty = p.warehouseStock[wh.id] || 0;

      if (qty > 0) {
        totalStock += qty;
        totalValuation += qty * p.unitPrice;
        itemTypesCount++;
      }
    });

    const utilizationPct = wh.capacity > 0
      ? Math.min(100, Math.round((totalStock / wh.capacity) * 100))
      : 0;

    return {
      id: wh.id,
      name: wh.name,
      location: wh.location,
      color: wh.color,
      totalStock,
      totalValuation,
      itemTypesCount,
      capacity: wh.capacity,
      utilizationPct
    };
  });

  return distribution;
}

export function calculateCategoryDistribution(filters = {}) {
  const products = dataRepository.getProducts(filters);
  const categoryMap = {};

  products.forEach(p => {
    const totalStock =
      filters.warehouse && filters.warehouse !== 'ALL'
        ? (p.warehouseStock[filters.warehouse] || 0)
        : Object.values(p.warehouseStock).reduce(
            (sum, qty) => sum + qty,
            0
          );

    if (!categoryMap[p.category]) {
      categoryMap[p.category] = {
        count: 0,
        stock: 0,
        valuation: 0
      };
    }

    categoryMap[p.category].count += 1;
    categoryMap[p.category].stock += totalStock;
    categoryMap[p.category].valuation += totalStock * p.unitPrice;
  });

  return Object.keys(categoryMap).map(cat => ({
    category: cat,
    count: categoryMap[cat].count,
    stock: categoryMap[cat].stock,
    valuation: categoryMap[cat].valuation
  }));
}

export function calculateStockStatusBreakdown(filters = {}) {
  const products = dataRepository.getProducts(filters);

  let inStock = 0;
  let lowStock = 0;
  let critical = 0;

  products.forEach(p => {
    const totalStock =
      filters.warehouse && filters.warehouse !== 'ALL'
        ? (p.warehouseStock[filters.warehouse] || 0)
        : Object.values(p.warehouseStock).reduce(
            (sum, qty) => sum + qty,
            0
          );

    if (totalStock <= p.minStock) {
      critical++;
    } else if (totalStock <= p.reorderPoint) {
      lowStock++;
    } else {
      inStock++;
    }
  });

  return {
    inStock,
    lowStock,
    critical
  };
}

export function calculateAggregatedHistoricalDemand(filters = {}) {
  const products = dataRepository.getProducts(getDemandFilters(filters));
  const months = dataRepository.getMonths();

  const monthlyTotals = new Array(months.length).fill(0);

  products.forEach(p => {
    if (!Array.isArray(p.historicalDemand)) return;

    p.historicalDemand.forEach((val, idx) => {
      if (idx < monthlyTotals.length && Number.isFinite(val) && val >= 0) {
        monthlyTotals[idx] += val;
      }
    });
  });

  return {
    labels: months,
    values: monthlyTotals,
    productCount: products.length
  };
}

/**
 * Demand is stored per product and month, not per warehouse or stock status.
 * Keep those inventory-only filters out of demand analysis and forecasting.
 */
export function getDemandFilters(filters = {}) {
  const demandFilters = { ...filters };
  delete demandFilters.warehouse;
  delete demandFilters.stockStatus;
  return demandFilters;
}

export function calculateProductHistoricalDemand(filters = {}) {
  const products = dataRepository.getProducts(getDemandFilters(filters));
  const months = dataRepository.getMonths();

  return {
    labels: months,
    products: products
      .filter(product => Array.isArray(product.historicalDemand))
      .map(product => ({
        sku: product.sku,
        name: product.name,
        values: months.map((_, index) => {
          const value = product.historicalDemand[index];
          return Number.isFinite(value) && value >= 0 ? value : 0;
        })
      }))
      .sort((a, b) => a.sku.localeCompare(b.sku))
  };
}
