import fs from "node:fs";
import path from "node:path";
import { COUPONS, Product, PRODUCTS } from "./products";
import { signDownloadToken } from "./tokens";

export interface DbProduct extends Product {
  active: boolean;
}

export interface DbOrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  deliverables: { filename: string; token: string }[];
}

export interface DbOrder {
  reference: string;
  email: string;
  country: string;
  currency: "USD";
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  couponCode: string | null;
  paymentProvider: "stripe" | "wallet" | "demo";
  paymentStatus: "paid" | "refunded";
  downloadCount: number;
  createdAt: string;
  items: DbOrderItem[];
}

export interface DbCoupon {
  code: string;
  discountPercent: number;
  label: string;
  active: boolean;
}

export interface DbContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

interface RepForgeDatabase {
  products: DbProduct[];
  coupons: DbCoupon[];
  orders: DbOrder[];
  contacts: DbContactMessage[];
}

const DB_DIR = path.join(process.cwd(), ".data");
const DB_PATH = path.join(DB_DIR, "repforge-db.json");

function buildDeliverableTokens(
  orderRef: string,
  product: Product
): { filename: string; token: string }[] {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 30; // 30 days
  return product.deliverables.map((filename) => ({
    filename,
    token: signDownloadToken({
      orderRef,
      productId: product.id,
      filename,
      expiresAt,
    }),
  }));
}

function createSeedDatabase(): RepForgeDatabase {
  const bundle = PRODUCTS.find((p) => p.id === "prod_gym_essentials_bundle")!;
  const tracker = PRODUCTS.find((p) => p.id === "prod_progress_tracker")!;
  const workoutLog = PRODUCTS.find((p) => p.id === "prod_workout_log")!;

  const seedOrders: DbOrder[] = [
    {
      reference: "RF-948201",
      email: "alex.morgan@example.com",
      country: "United States",
      currency: "USD",
      subtotal: 19,
      discount: 0,
      tax: 0,
      total: 19,
      couponCode: null,
      paymentProvider: "stripe",
      paymentStatus: "paid",
      downloadCount: 2,
      createdAt: "2026-11-27T09:15:00.000Z",
      items: [
        {
          productId: bundle.id,
          title: bundle.title,
          price: bundle.price,
          quantity: 1,
          deliverables: buildDeliverableTokens("RF-948201", bundle),
        },
      ],
    },
    {
      reference: "RF-948104",
      email: "arjun.mehta@example.in",
      country: "India",
      currency: "USD",
      subtotal: 12,
      discount: 0,
      tax: 2.16,
      total: 14.16,
      couponCode: null,
      paymentProvider: "stripe",
      paymentStatus: "paid",
      downloadCount: 1,
      createdAt: "2026-11-27T06:40:00.000Z",
      items: [
        {
          productId: tracker.id,
          title: tracker.title,
          price: tracker.price,
          quantity: 1,
          deliverables: buildDeliverableTokens("RF-948104", tracker),
        },
      ],
    },
    {
      reference: "RF-948019",
      email: "emma.wilson@example.co.uk",
      country: "United Kingdom",
      currency: "USD",
      subtotal: 19,
      discount: 1.9,
      tax: 3.42,
      total: 20.52,
      couponCode: "REPFORGE10",
      paymentProvider: "wallet",
      paymentStatus: "paid",
      downloadCount: 3,
      createdAt: "2026-11-26T18:22:00.000Z",
      items: [
        {
          productId: bundle.id,
          title: bundle.title,
          price: bundle.price,
          quantity: 1,
          deliverables: buildDeliverableTokens("RF-948019", bundle),
        },
      ],
    },
    {
      reference: "RF-947933",
      email: "liam.chen@example.ca",
      country: "Canada",
      currency: "USD",
      subtotal: 9,
      discount: 0,
      tax: 0.45,
      total: 9.45,
      couponCode: null,
      paymentProvider: "stripe",
      paymentStatus: "paid",
      downloadCount: 1,
      createdAt: "2026-11-26T14:10:00.000Z",
      items: [
        {
          productId: workoutLog.id,
          title: workoutLog.title,
          price: workoutLog.price,
          quantity: 1,
          deliverables: buildDeliverableTokens("RF-947933", workoutLog),
        },
      ],
    },
  ];

  return {
    products: PRODUCTS.map((p) => ({ ...p, active: true })),
    coupons: Object.entries(COUPONS).map(([code, meta]) => ({
      code,
      discountPercent: meta.discountPercent,
      label: meta.label,
      active: true,
    })),
    orders: seedOrders,
    contacts: [],
  };
}

function readDb(): RepForgeDatabase {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const seed = createSeedDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
  const raw = fs.readFileSync(DB_PATH, "utf8");
  return JSON.parse(raw) as RepForgeDatabase;
}

function writeDb(db: RepForgeDatabase) {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

export function listProducts(): DbProduct[] {
  return readDb().products;
}

export function updateProductById(
  id: string,
  patch: Partial<Pick<DbProduct, "price" | "active" | "title" | "shortDescription">>
): DbProduct | null {
  const db = readDb();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.products[idx] = { ...db.products[idx], ...patch };
  writeDb(db);
  return db.products[idx];
}

export function listCoupons(): DbCoupon[] {
  return readDb().coupons;
}

export function listOrders(email?: string): DbOrder[] {
  const orders = readDb().orders;
  if (!email) return orders;
  const normalized = email.trim().toLowerCase();
  return orders.filter((o) => o.email.toLowerCase() === normalized);
}

export function getOrderByReference(reference: string): DbOrder | undefined {
  return readDb().orders.find((o) => o.reference === reference);
}

const COUNTRY_TAX_RATES: Record<string, number> = {
  "United States": 0,
  "United Kingdom": 0.2,
  Canada: 0.05,
  Australia: 0.1,
  India: 0.18,
  "Other International": 0,
};

export function createVerifiedOrder(input: {
  email: string;
  country: string;
  paymentProvider: "stripe" | "wallet" | "demo";
  couponCode?: string | null;
  items: { productId: string; quantity: number }[];
}): { ok: true; order: DbOrder } | { ok: false; error: string } {
  const db = readDb();
  const email = input.email.trim().toLowerCase();
  if (!email || !email.includes("@")) {
    return { ok: false, error: "Valid email address is required." };
  }
  if (!Array.isArray(input.items) || input.items.length === 0) {
    return { ok: false, error: "Order must contain at least one product." };
  }

  const resolvedItems: DbOrderItem[] = [];
  let subtotal = 0;

  for (const entry of input.items) {
    const product = db.products.find((p) => p.id === entry.productId && p.active);
    if (!product) {
      return { ok: false, error: `Product not available: ${entry.productId}` };
    }
    if (product.externalCheckoutUrl) {
      return {
        ok: false,
        error: `${product.title} is available exclusively via Whop checkout.`,
      };
    }
    const qty = Math.max(1, Math.min(10, Math.floor(entry.quantity || 1)));
    subtotal += product.price * qty;
    resolvedItems.push({
      productId: product.id,
      title: product.title,
      price: product.price,
      quantity: qty,
      deliverables: [],
    });
  }

  let discount = 0;
  let appliedCoupon: string | null = null;
  if (input.couponCode) {
    const normalizedCode = input.couponCode.trim().toUpperCase();
    const coupon = db.coupons.find(
      (c) => c.code === normalizedCode && c.active
    );
    if (coupon) {
      appliedCoupon = coupon.code;
      discount = Number(((subtotal * coupon.discountPercent) / 100).toFixed(2));
    }
  }

  const taxRate = COUNTRY_TAX_RATES[input.country] ?? 0;
  const taxable = Math.max(0, subtotal - discount);
  const tax = Number((taxable * taxRate).toFixed(2));
  const total = Number((taxable + tax).toFixed(2));
  const reference = `RF-${Math.floor(100000 + Math.random() * 900000)}`;

  for (const item of resolvedItems) {
    const product = db.products.find((p) => p.id === item.productId)!;
    item.deliverables = buildDeliverableTokens(reference, product);
  }

  const order: DbOrder = {
    reference,
    email,
    country: input.country || "United States",
    currency: "USD",
    subtotal,
    discount,
    tax,
    total,
    couponCode: appliedCoupon,
    paymentProvider: input.paymentProvider,
    paymentStatus: "paid",
    downloadCount: 0,
    createdAt: new Date().toISOString(),
    items: resolvedItems,
  };

  db.orders.unshift(order);
  writeDb(db);
  return { ok: true, order };
}

export function incrementOrderDownload(reference: string): boolean {
  const db = readDb();
  const order = db.orders.find((o) => o.reference === reference);
  if (!order || order.paymentStatus !== "paid") return false;
  order.downloadCount += 1;
  writeDb(db);
  return true;
}

export function refundOrder(reference: string): DbOrder | null {
  const db = readDb();
  const order = db.orders.find((o) => o.reference === reference);
  if (!order) return null;
  order.paymentStatus = "refunded";
  writeDb(db);
  return order;
}

export function saveContactMessage(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): DbContactMessage {
  const db = readDb();
  const record: DbContactMessage = {
    id: `MSG-${Date.now()}`,
    name: input.name.trim(),
    email: input.email.trim(),
    topic: input.topic.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };
  db.contacts.unshift(record);
  writeDb(db);
  return record;
}

export function getAdminAnalytics() {
  const db = readDb();
  const paidOrders = db.orders.filter((o) => o.paymentStatus === "paid");
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.total, 0);
  const uniqueCustomers = new Set(paidOrders.map((o) => o.email)).size;
  const totalDownloads = paidOrders.reduce((sum, o) => sum + o.downloadCount, 0);

  const productStats = new Map<string, { title: string; units: number; revenue: number }>();
  for (const order of paidOrders) {
    for (const item of order.items) {
      const cur = productStats.get(item.productId) ?? {
        title: item.title,
        units: 0,
        revenue: 0,
      };
      cur.units += item.quantity;
      cur.revenue += item.price * item.quantity;
      productStats.set(item.productId, cur);
    }
  }

  return {
    totalRevenue: Number(totalRevenue.toFixed(2)),
    totalOrders: paidOrders.length,
    uniqueCustomers,
    totalDownloads,
    bestsellers: Array.from(productStats.values()).sort(
      (a, b) => b.revenue - a.revenue
    ),
    recentOrders: db.orders.slice(0, 20),
    products: db.products,
    coupons: db.coupons,
    contactCount: db.contacts.length,
  };
}
