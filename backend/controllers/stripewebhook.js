const Order = require("../models/ordermodel");
const { pushOrderToTvcmall } = require("./ordercontroller");
const { sendOrderPaidConfirmation } = require("../services/mail");

async function handleStripeWebhook(req, res) {
  const sig = req.headers["stripe-signature"];
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const sk = process.env.STRIPE_SECRET_KEY;

  if (!secret || !sk) {
    return res.status(400).send("Webhook not configured");
  }

  const stripe = require("stripe")(sk);
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, secret);
  } catch (err) {
    console.error("Stripe webhook signature:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "payment_intent.succeeded") {
    const pi = event.data.object;
    const orderId = pi.metadata?.orderId;
    if (orderId) {
      const order = await Order.findById(orderId);
      if (order && order.paymentStatus !== "paid") {
        order.paymentStatus = "paid";
        order.fulfillmentStatus = "processing";
        order.stripePaymentIntentId = pi.id;
        await order.save();
        pushOrderToTvcmall(order).catch(() => {});
        sendOrderPaidConfirmation(order._id).catch(() => {});
      }
    }
  }

  res.json({ received: true });
}

module.exports = { handleStripeWebhook };
