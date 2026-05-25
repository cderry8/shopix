const mongoose = require("mongoose");
const Order = require("../models/ordermodel");
const Product = require("../models/productmodel");
const {
  createDropshipOrders,
  getOrderInformation,
  extractTvcmallOrderIdFromBulkResponse,
} = require("../services/tvcmall");
const { computeShipping, normalizeCountryCode, computeCheckoutTotals } = require("../utils/checkout-totals");
const { sendOrderPaidConfirmation } = require("../services/mail");

function generateOrderNumber() {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `SX-${t}-${r}`;
}

async function resolveProduct(idOrTvc) {
  if (mongoose.Types.ObjectId.isValid(idOrTvc) && String(new mongoose.Types.ObjectId(idOrTvc)) === idOrTvc) {
    const p = await Product.findById(idOrTvc);
    if (p) return p;
  }
  return Product.findOne({ tvcItemNo: String(idOrTvc) });
}

async function pushOrderToTvcmall(order) {
  if (!process.env.TVCMALL_EMAIL || !process.env.TVCMALL_PASSWORD) {
    await Order.findByIdAndUpdate(order._id, {
      tvcmallError: "TVCMall credentials not configured on server",
    });
    return;
  }

  const addr = order.shippingAddress || {};
  const countryCode = normalizeCountryCode(addr.country) || "US";
  const skus = order.lineItems
    .map((li) => `${li.tvcSku}*${li.quantity}`)
    .join(",");

  const payload = [
    {
      order_no: order.orderNumber,
      skus,
      language: "en",
      currencycode: "USD",
      address: {
        country_code: countryCode,
        full_name: order.customerName || "Customer",
        telephone_mobile: (order.phone || "").replace(/\D/g, "") || "0000000000",
        zip_code: addr.postalCode || "00000",
        street_address: addr.line1 || "",
        town_city: addr.city || "",
        province_state: addr.state || "",
      },
    },
  ];

  try {
    const data = await createDropshipOrders(payload);
    const ok =
      data?.Success === true ||
      data?.success === true ||
      (data?.data && !data?.Message);

    const tvcId = ok ? extractTvcmallOrderIdFromBulkResponse(data) : null;
    const patch = {
      tvcmallPushed: !!ok,
      tvcmallResponse: data,
      tvcmallError: ok ? undefined : String(data?.Message || data?.message || "Unknown TVCMall response"),
    };
    if (tvcId) patch.tvcmallOrderId = tvcId;
    await Order.findByIdAndUpdate(order._id, patch);
  } catch (err) {
    await Order.findByIdAndUpdate(order._id, {
      tvcmallPushed: false,
      tvcmallError: err.message,
    });
  }
}

/**
 * POST /shopix/orders
 * Body: { lines: [{ id, quantity }], email, customerName, phone, shippingAddress }
 */
const createOrder = async (req, res) => {
  try {
    const { lines, email, customerName, phone, shippingAddress, userId } = req.body;

    if (!email || !lines?.length || !shippingAddress?.line1 || !shippingAddress?.city || !shippingAddress?.country) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: email, lines, and shipping address",
      });
    }

    const lineItems = [];
    let subtotal = 0;

    for (const line of lines) {
      const qty = Math.max(1, parseInt(line.quantity, 10) || 1);
      const product = await resolveProduct(line.id);
      if (!product || product.status !== "active") {
        return res.status(400).json({
          success: false,
          message: `Product unavailable: ${line.id}`,
        });
      }

      const unitPrice = product.discountedPrice ?? product.price ?? 0;
      const tvcSku = product.sku || product.tvcItemNo;
      if (!tvcSku) {
        return res.status(400).json({
          success: false,
          message: `Product missing SKU / item number: ${product.title}`,
        });
      }

      const stockCap = typeof product.stock === "number" ? product.stock : 9999;
      if (stockCap < qty) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.title}`,
        });
      }

      subtotal += unitPrice * qty;
      const image =
        product.mainImage ||
        product.images?.[0]?.url ||
        product.variants?.find((v) => v.isDefault)?.image ||
        "";

      lineItems.push({
        productId: product._id,
        tvcItemNo: product.tvcItemNo,
        tvcSku,
        title: product.title,
        image,
        unitPrice,
        quantity: qty,
      });
    }

    const shipping = computeShipping(subtotal);
    const total = Math.round((subtotal + shipping) * 100) / 100;
    const orderNumber = generateOrderNumber();

    const order = await Order.create({
      orderNumber,
      email: String(email).toLowerCase().trim(),
      customerName: customerName || "",
      phone: phone || "",
      shippingAddress: {
        line1: shippingAddress.line1,
        line2: shippingAddress.line2 || "",
        city: shippingAddress.city,
        state: shippingAddress.state || "",
        postalCode: shippingAddress.postalCode || "",
        country: shippingAddress.country,
      },
      lineItems,
      subtotal,
      shipping,
      total,
      user: userId && mongoose.Types.ObjectId.isValid(userId) ? userId : undefined,
    });

    const paymentsEnabled = process.env.PAYMENTS_ENABLED === "true" && Boolean(process.env.STRIPE_SECRET_KEY);

    if (paymentsEnabled) {
      const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
      const pi = await stripe.paymentIntents.create({
        amount: Math.round(total * 100),
        currency: "usd",
        metadata: {
          orderId: String(order._id),
          orderNumber: order.orderNumber,
        },
        automatic_payment_methods: { enabled: true },
      });

      order.stripePaymentIntentId = pi.id;
      await order.save();

      return res.status(201).json({
        success: true,
        data: {
          orderId: order._id,
          orderNumber: order.orderNumber,
          clientSecret: pi.client_secret,
          amount: total,
        },
      });
    }

    await order.save();

    return res.status(201).json({
      success: true,
      message: "Online payments are still being set up. No payment has been taken.",
      data: {
        orderId: order._id,
        orderNumber: order.orderNumber,
        clientSecret: null,
        amount: total,
        paymentUnavailable: true,
        paymentStatus: order.paymentStatus,
      },
    });
  } catch (error) {
    console.error("createOrder:", error);
    return res.status(500).json({
      success: false,
      message: "Could not create order",
      error: error.message,
    });
  }
};

/**
 * POST /shopix/orders/track
 * Body: { orderNumber, email }
 */
const trackOrder = async (req, res) => {
  try {
    const { orderNumber, email } = req.body;
    if (!orderNumber || !email) {
      return res.status(400).json({ success: false, message: "orderNumber and email required" });
    }

    const order = await Order.findOne({
      orderNumber: String(orderNumber).trim(),
      email: String(email).toLowerCase().trim(),
    }).lean();

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    const trackingNumbers = [];
    if (order.trackingNumber) {
      trackingNumbers.push(order.trackingNumber);
    }

    let carrierHint = order.trackingCarrier || null;

    if (process.env.TVCMALL_EMAIL && process.env.TVCMALL_PASSWORD && order.tvcmallOrderId) {
      try {
        const info = await getOrderInformation(order.tvcmallOrderId);
        if (Array.isArray(info?.Trackingnumbers)) {
          for (const t of info.Trackingnumbers) {
            if (t && !trackingNumbers.includes(String(t))) {
              trackingNumbers.push(String(t));
            }
          }
        }
        if (info?.ShippingMethodName && !carrierHint) {
          carrierHint = info.ShippingMethodName;
        }
      } catch {
        /* TVCMall lookup is best-effort */
      }
    }

    const primary = trackingNumbers[0] || order.trackingNumber || null;

    return res.json({
      success: true,
      data: {
        orderNumber: order.orderNumber,
        paymentStatus: order.paymentStatus,
        fulfillmentStatus: order.fulfillmentStatus,
        trackingNumber: primary,
        trackingNumbers,
        trackingCarrier: carrierHint,
        lineItems: order.lineItems,
        subtotal: order.subtotal,
        shipping: order.shipping,
        total: order.total,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      },
    });
  } catch (error) {
    console.error("trackOrder:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const listOrdersAdmin = async (req, res) => {
  try {
    const q = (req.query.q || "").trim().toLowerCase();
    let query = {};
    if (q) {
      query = {
        $or: [
          { orderNumber: new RegExp(q, "i") },
          { email: new RegExp(q, "i") },
          { customerName: new RegExp(q, "i") },
        ],
      };
    }
    const orders = await Order.find(query).sort({ createdAt: -1 }).limit(200);
    return res.json({ success: true, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateOrderAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { fulfillmentStatus, trackingNumber, trackingCarrier } = req.body;

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (fulfillmentStatus) order.fulfillmentStatus = fulfillmentStatus;
    if (trackingNumber !== undefined) order.trackingNumber = trackingNumber;
    if (trackingCarrier !== undefined) order.trackingCarrier = trackingCarrier;

    await order.save();
    return res.json({ success: true, data: order });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const listMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(100);
    return res.json({ success: true, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const orders = await Order.find({ paymentStatus: "paid" });
    const revenue = orders.reduce((s, o) => s + o.total, 0);
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const ordersToday = orders.filter((o) => o.createdAt >= dayAgo).length;

    const productCounts = {};
    for (const o of orders) {
      for (const li of o.lineItems) {
        const key = String(li.tvcSku || li.title);
        productCounts[key] = (productCounts[key] || 0) + li.quantity;
      }
    }
    const best = Object.entries(productCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([sku, units]) => ({ sku, units }));

    return res.json({
      success: true,
      data: {
        totalOrders: orders.length,
        revenue,
        ordersToday,
        bestSellers: best,
        recentOrders: await Order.find().sort({ createdAt: -1 }).limit(8),
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * GET /shopix/orders/checkout-totals?subtotal=99
 * Public: matches cart preview to server shipping before payment.
 */
const getCheckoutTotals = async (req, res) => {
  try {
    const subtotal = parseFloat(req.query.subtotal);
    if (!Number.isFinite(subtotal) || subtotal < 0) {
      return res.status(400).json({ success: false, message: "Invalid subtotal" });
    }
    const data = computeCheckoutTotals(subtotal);
    return res.json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createOrder,
  trackOrder,
  getCheckoutTotals,
  listMyOrders,
  listOrdersAdmin,
  updateOrderAdmin,
  getDashboardStats,
  pushOrderToTvcmall,
};
