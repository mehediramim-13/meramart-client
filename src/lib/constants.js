export const ROLES = Object.freeze({
  ADMIN: "admin",
  MANAGER: "manager",
  CUSTOMER: "customer",
});

export const ROLE_LABELS = Object.freeze({
  admin: "Administrator",
  manager: "Store Manager",
  customer: "Customer",
});

export function getRoleDashboardPath(role) {
  if (role === ROLES.ADMIN) return "/dashboard/admin";
  if (role === ROLES.MANAGER) return "/dashboard/manager";
  return "/dashboard/customer";
}

export const ORDER_STATUS = Object.freeze({
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PROCESSING: "Processing",
  READY_FOR_DELIVERY: "Ready for Delivery",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
});

export const ORDER_TIMELINE_STEPS = [
  ORDER_STATUS.PENDING,
  ORDER_STATUS.CONFIRMED,
  ORDER_STATUS.PROCESSING,
  ORDER_STATUS.READY_FOR_DELIVERY,
  ORDER_STATUS.OUT_FOR_DELIVERY,
  ORDER_STATUS.DELIVERED,
];

export const ALL_ORDER_STATUSES = Object.values(ORDER_STATUS);

export const CUSTOMER_CANCELLABLE_STATUSES = [
  ORDER_STATUS.PENDING,
  ORDER_STATUS.CONFIRMED,
];

export const ORDER_STATUS_TRANSITIONS = Object.freeze({
  [ORDER_STATUS.PENDING]: [ORDER_STATUS.CONFIRMED, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.CONFIRMED]: [ORDER_STATUS.PROCESSING, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.PROCESSING]: [ORDER_STATUS.READY_FOR_DELIVERY],
  [ORDER_STATUS.READY_FOR_DELIVERY]: [ORDER_STATUS.OUT_FOR_DELIVERY],
  [ORDER_STATUS.OUT_FOR_DELIVERY]: [ORDER_STATUS.DELIVERED],
  [ORDER_STATUS.DELIVERED]: [],
  [ORDER_STATUS.CANCELLED]: [],
});

export const PAYMENT_STATUS = Object.freeze({
  UNPAID: "Unpaid",
  PAID: "Paid",
});

export const PAYMENT_METHOD = Object.freeze({
  COD: "COD",
  STRIPE: "STRIPE",
});

export const COUPON_TYPE = Object.freeze({
  PERCENTAGE: "percentage",
  FIXED: "fixed",
});

export const SHOP_SORT_OPTIONS = [
  { value: "newest", label: "Newest Arrivals" },
  { value: "rating", label: "Top Rated" },
  { value: "discount", label: "Biggest Discounts" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name_asc", label: "Name: A to Z" },
  { value: "name_desc", label: "Name: Z to A" },
  { value: "oldest", label: "Oldest First" },
];
