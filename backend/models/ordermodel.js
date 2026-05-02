const mongoose = require("mongoose");

const AddressSchema = new mongoose.Schema(
  {
    line1: String,
    line2: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
  },
  { _id: false },
);

const LineItemSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    tvcItemNo: String,
    tvcSku: { type: String, required: true },
    title: String,
    image: String,
    unitPrice: Number,
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false },
);

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, index: true },
    customerName: String,
    phone: String,
    shippingAddress: AddressSchema,
    lineItems: [LineItemSchema],
    subtotal: { type: Number, required: true },
    shipping: { type: Number, default: 0 },
    total: { type: Number, required: true },
    currency: { type: String, default: "usd" },
    paymentStatus: {
      type: String,
      enum: ["pending_payment", "paid", "failed", "refunded"],
      default: "pending_payment",
    },
    fulfillmentStatus: {
      type: String,
      enum: ["unfulfilled", "processing", "shipped", "delivered", "cancelled"],
      default: "unfulfilled",
    },
    trackingNumber: String,
    trackingCarrier: String,
    stripePaymentIntentId: String,
    tvcmallPushed: { type: Boolean, default: false },
    tvcmallError: String,
    tvcmallResponse: mongoose.Schema.Types.Mixed,
    /** TVCMall order id (e.g. V23120200014) for /order/Info tracking lookup */
    tvcmallOrderId: String,
    confirmationEmailSent: { type: Boolean, default: false },
    confirmationEmailSentAt: Date,
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", OrderSchema);
