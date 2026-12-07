// fictional store catalogue, prices in INR
export const products = [
  { id: 1, name: "Lenovo IdeaPad", category: "laptop", price: 45000, stock: 8, ram: "8GB" },
  { id: 2, name: "ASUS Vivobook", category: "laptop", price: 55000, stock: 5, ram: "16GB" },
  { id: 3, name: "MacBook Air", category: "laptop", price: 90000, stock: 3, ram: "16GB" },
  { id: 4, name: "Dell Inspiron", category: "laptop", price: 60000, stock: 0, ram: "16GB" },
  { id: 5, name: "Logitech Mouse", category: "accessories", price: 1500, stock: 20 },
  { id: 6, name: "Mechanical Keyboard", category: "accessories", price: 3500, stock: 12 }
];

function normalize(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

// "16GB" -> 16, returns null if product has no ram
function ramInGB(ram) {
  if (!ram) return null;
  const num = parseInt(ram, 10);
  return Number.isNaN(num) ? null : num;
}

function withStockInfo(p) {
  return { ...p, inStock: p.stock > 0 };
}

// finds products by name. exact match first, then partial match
function findByName(productName) {
  const query = normalize(productName);
  const exact = products.find((p) => normalize(p.name) === query);
  if (exact) return [exact];
  return products.filter(
    (p) => normalize(p.name).includes(query) || query.includes(normalize(p.name))
  );
}

export function searchProduct(productName) {
  const matches = findByName(productName);
  if (matches.length === 0) {
    return { found: false, message: "Product not found in our store: " + productName };
  }
  if (matches.length > 1) {
    return {
      found: false,
      message: "More than one product matches, please be more specific.",
      matches: matches.map((p) => p.name),
    };
  }
  return { found: true, currency: "INR", product: withStockInfo(matches[0]) };
}

function isBadNumber(value) {
  return value !== undefined && (!Number.isFinite(value) || value < 0);
}

export function filterProducts(category, maxPrice, minRamGB) {
  const cat = normalize(category);

  // gemini does not accept min/positive rules in the tool schema, so checking here
  if (isBadNumber(maxPrice) || isBadNumber(minRamGB)) {
    return { error: "maxPrice and minRamGB must be positive numbers" };
  }

  const result = products.filter((p) => {
    if (p.category !== cat) return false;
    if (maxPrice !== undefined && p.price > maxPrice) return false; // inclusive
    if (minRamGB !== undefined) {
      const ram = ramInGB(p.ram);
      if (ram === null || ram < minRamGB) return false;
    }
    return true;
  });

  return {
    currency: "INR",
    filters: { category: cat, maxPrice: maxPrice ?? null, minRamGB: minRamGB ?? null },
    count: result.length,
    products: result.map(withStockInfo),
  };
}

export function checkStock(productName) {
  const res = searchProduct(productName);
  if (!res.found) return res;
  const p = res.product;
  return {
    found: true,
    name: p.name,
    stock: p.stock,
    available: p.stock > 0,
    message: p.stock > 0 ? p.stock + " units in stock" : "Out of stock",
  };
}

// bonus: total price of selected products and budget check
export function calculateTotal(items, budget) {
  const lines = [];
  let total = 0;

  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, message: "Select at least one product." };
  }
  if (isBadNumber(budget)) {
    return { ok: false, message: "budget must be a positive number" };
  }

  for (const item of items) {
    const quantity = item.quantity === undefined ? 1 : item.quantity;
    if (!Number.isInteger(quantity) || quantity < 1) {
      return { ok: false, message: "quantity must be a whole number of at least 1" };
    }
    const res = searchProduct(item.productName);
    if (!res.found) {
      return { ok: false, message: "Could not find product: " + item.productName };
    }
    const p = res.product;
    const lineTotal = p.price * quantity;
    total += lineTotal;
    const line = { name: p.name, price: p.price, quantity: quantity, lineTotal };
    if (p.stock < quantity) {
      line.warning = "only " + p.stock + " in stock";
    }
    lines.push(line);
  }

  const result = { ok: true, currency: "INR", items: lines, total: total };
  if (budget !== undefined) {
    result.budget = budget;
    result.withinBudget = total <= budget;
    result.difference = budget - total;
  }
  return result;
}
