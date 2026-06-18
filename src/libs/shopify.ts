/**
 * Shopify Storefront API integration layer.
 *
 * ## How to integrate Shopify later
 *
 * 1. Install the Shopify client:
 *    `bun add @shopify/storefront-api-client`
 *
 * 2. Add env vars (validated via Env.ts):
 *    SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
 *    SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-public-token
 *
 * 3. Replace the `STUB_*` constants below with real Storefront API queries.
 *    The return shape of every function MUST stay identical — only the data
 *    source changes. Your components will continue to work without modification.
 *
 * Example query to fetch a product by handle:
 * ```ts
 * const client = createStorefrontApiClient({
 *   storeDomain: Env.SHOPIFY_STORE_DOMAIN,
 *   publicAccessToken: Env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
 *   apiVersion: '2024-10',
 * });
 *
 * const { data } = await client.request(GET_PRODUCT_BY_HANDLE, {
 *   variables: { handle },
 * });
 * return data.product;
 * ```
 */

/** Shape that mirrors a Shopify product node (subset we actually use). */
export type ShopifyProduct = {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  price: string;
  compareAtPrice: string | null;
  href: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// STUB DATA  (replace with real Storefront API queries when ready)
// ─────────────────────────────────────────────────────────────────────────────

const STUB_FEATURED_PRODUCT: ShopifyProduct = {
  id: 'stub-dagelijkse-gezondheid',
  handle: 'dagelijkse-gezondheid',
  title: 'Dagelijkse Gezondheid',
  subtitle: 'Voedingssupplement voor honden',
  imageSrc: '/assets/images/homeImage/productOne.png',
  imageAlt: 'Oscar & Henry Dagelijkse Gezondheid supplement jar',
  price: '€39,95',
  compareAtPrice: null,
  href: '/products/dagelijkse-gezondheid/',
};

// ─────────────────────────────────────────────────────────────────────────────
// PUBLIC API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns the featured philosophy-section product.
 * Swap body for a real Storefront API call when Shopify is connected.
 * @returns The featured product data for the philosophy section.
 */
export async function getFeaturedProduct(): Promise<ShopifyProduct> {
  // TODO: replace with Shopify Storefront API call
  return Promise.resolve(STUB_FEATURED_PRODUCT);
}
