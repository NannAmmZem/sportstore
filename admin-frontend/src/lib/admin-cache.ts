import type { Category, Product } from "./types";

const PRODUCTS_TTL_MS = 60_000;
const CATEGORIES_TTL_MS = 5 * 60_000;

let products: Product[] | null = null;
let productsAt = 0;
let productsInflight: Promise<Product[]> | null = null;

let categories: Category[] | null = null;
let categoriesAt = 0;
let categoriesInflight: Promise<Category[]> | null = null;

export function peekProducts() {
  if (products && Date.now() - productsAt < PRODUCTS_TTL_MS) return products;
  return null;
}

export function rememberProducts(list: Product[]) {
  products = list;
  productsAt = Date.now();
}

export function forgetProducts() {
  products = null;
  productsAt = 0;
  productById.clear();
}

const productById = new Map<number, Product>();
const productInflight = new Map<number, Promise<Product>>();

export function peekProduct(id: number) {
  return productById.get(id) ?? null;
}

export function rememberProduct(product: Product) {
  productById.set(product.id, product);
}

export function loadProduct(id: number, fetcher: () => Promise<Product>) {
  const cached = productById.get(id);
  if (cached) return Promise.resolve(cached);
  const pending = productInflight.get(id);
  if (pending) return pending;
  const request = fetcher()
    .then((product) => {
      rememberProduct(product);
      return product;
    })
    .finally(() => {
      productInflight.delete(id);
    });
  productInflight.set(id, request);
  return request;
}

export function loadProducts(fetcher: () => Promise<Product[]>, force = false) {
  const cached = peekProducts();
  if (!force && cached) {
    void (productsInflight || fetcher().then(rememberProducts).catch(() => undefined));
    return Promise.resolve(cached);
  }
  if (!force && productsInflight) return productsInflight;
  productsInflight = fetcher()
    .then((list) => {
      rememberProducts(list);
      return list;
    })
    .finally(() => {
      productsInflight = null;
    });
  return productsInflight;
}

export function peekCategories() {
  if (categories && Date.now() - categoriesAt < CATEGORIES_TTL_MS) return categories;
  return null;
}

export function loadCategories(fetcher: () => Promise<Category[]>) {
  const cached = peekCategories();
  if (cached) return Promise.resolve(cached);
  if (categoriesInflight) return categoriesInflight;
  categoriesInflight = fetcher()
    .then((list) => {
      categories = list;
      categoriesAt = Date.now();
      return list;
    })
    .finally(() => {
      categoriesInflight = null;
    });
  return categoriesInflight;
}
