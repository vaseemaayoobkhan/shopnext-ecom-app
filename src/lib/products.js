
const API_URL = "https://dummyjson.com/products";

// Convert DummyJSON product data into the format
// expected by our existing components.
function normalizeProduct(product) {
  return {
    ...product,
    image: product.thumbnail || product.images?.[0] || "",
  };
}

// Fetch all products
export async function getProducts() {
  const response = await fetch(`${API_URL}?limit=100`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const data = await response.json();

  return data.products.map(normalizeProduct);
}

// Fetch featured products for the Home page
export async function getFeaturedProducts() {
  const response = await fetch(`${API_URL}?limit=4`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch featured products: ${response.status}`);
  }

  const data = await response.json();

  return data.products.map(normalizeProduct);
}

// Fetch a single product by ID
export async function getProductById(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Product not found");
  }

  const product = await response.json();

  return normalizeProduct(product);
}
