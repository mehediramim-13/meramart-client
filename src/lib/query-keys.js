export const queryKeys = {
  stores: ["stores"],
  categories: ["categories"],
  products: (params) => ["products", params || {}],
  featuredProducts: (limit = 8) => ["products", "featured", limit],
  product: (id) => ["product", String(id)],
  productReviews: (id, page = 1) => ["product-reviews", String(id), page],

  userProfile: ["users", "profile"],
  customerOverview: ["users", "overview"],

  cart: ["cart"],
  wishlist: ["wishlist"],

  myOrders: (params) => ["my-orders", params || {}],
  order: (id) => ["order", String(id)],
  paymentSession: (sessionId) => ["payment-session", String(sessionId)],

  managerOverview: ["manager", "overview"],
  managerProducts: (params) => ["manager", "products", params || {}],
  managerOrders: (params) => ["manager", "orders", params || {}],

  adminOverview: ["admin", "overview"],
  adminUsers: (params) => ["admin", "users", params || {}],
  adminManagers: ["admin", "managers"],
  adminStores: (params) => ["admin", "stores", params || {}],
  adminCategories: ["admin", "categories"],
  adminCoupons: ["admin", "coupons"],
  adminTransactions: (params) => ["admin", "transactions", params || {}],
};
