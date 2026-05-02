const nodemailer = require("nodemailer");
const Order = require("../models/ordermodel");

function getTransport() {
  if (process.env.SMTP_URL) {
    return nodemailer.createTransport(process.env.SMTP_URL);
  }

  const host = process.env.SMTP_HOST;
  if (!host) return null;
  return nodemailer.createTransport({
    host,
    port: parseInt(process.env.SMTP_PORT || "587", 10),
    secure: process.env.SMTP_SECURE === "true",
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
  });
}

function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(n) || 0);
}

function buildEmailBodies(order, storeUrl, storeName) {
  const trackUrl = `${storeUrl.replace(/\/$/, "")}/track`;
  const lines = (order.lineItems || [])
    .map(
      (li) =>
        `• ${li.title} × ${li.quantity} — ${money(li.unitPrice * li.quantity)} (${money(li.unitPrice)} each)`,
    )
    .join("\n");

  const text = [
    `Hi${order.customerName ? ` ${order.customerName.split(" ")[0]}` : ""},`,
    ``,
    `Thanks for shopping with ${storeName}. Here is your purchase confirmation.`,
    ``,
    `ORDER CODE: ${order.orderNumber}`,
    `Save this code — use it with your email on our track order page.`,
    ``,
    `Items`,
    lines,
    ``,
    `Subtotal: ${money(order.subtotal)}`,
    `Shipping: ${order.shipping > 0 ? money(order.shipping) : "Free"}`,
    `Total charged: ${money(order.total)}`,
    ``,
    `Ship to:`,
    `${order.shippingAddress?.line1 || ""}`,
    order.shippingAddress?.line2 ? `${order.shippingAddress.line2}` : null,
    `${order.shippingAddress?.city || ""}, ${order.shippingAddress?.state || ""} ${order.shippingAddress?.postalCode || ""}`.trim(),
    `${order.shippingAddress?.country || ""}`,
    ``,
    `Track your order: ${trackUrl}`,
    ``,
    `Questions? Reply to this email or visit our contact page on the store.`,
    ``,
    `— ${storeName}`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `<!DOCTYPE html>
<html>
<body style="margin:0;background:#0f172a;font-family:system-ui,-apple-system,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0f172a;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" style="max-width:520px;background:#1e293b;border-radius:16px;overflow:hidden;border:1px solid #334155;">
        <tr><td style="padding:28px 24px;background:linear-gradient(135deg,#7c3aed 0%,#06b6d4 100%);">
          <div style="font-size:22px;font-weight:700;color:#fff;letter-spacing:-0.02em;">${escapeHtml(storeName)}</div>
          <div style="margin-top:6px;font-size:14px;color:rgba(255,255,255,0.9);">Order confirmed</div>
        </td></tr>
        <tr><td style="padding:24px;color:#e2e8f0;font-size:15px;line-height:1.6;">
          <p style="margin:0 0 16px;">Hi${order.customerName ? ` ${escapeHtml(order.customerName.split(" ")[0])}` : ""}, thanks for your purchase.</p>
          <div style="background:#0f172a;border-radius:12px;padding:16px;border:1px solid #334155;margin-bottom:20px;">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#94a3b8;">Your purchase code</div>
            <div style="font-family:ui-monospace,monospace;font-size:20px;font-weight:600;color:#fff;margin-top:6px;">${escapeHtml(order.orderNumber)}</div>
            <p style="margin:12px 0 0;font-size:13px;color:#94a3b8;">Use this code with your email on the <a href="${trackUrl}" style="color:#a78bfa;">track order</a> page.</p>
          </div>
          <table role="presentation" width="100%" style="font-size:14px;">
            ${(order.lineItems || [])
              .map(
                (li) => `<tr>
              <td style="padding:10px 0;border-bottom:1px solid #334155;color:#cbd5e1;">${escapeHtml(li.title)} × ${li.quantity}</td>
              <td style="padding:10px 0;border-bottom:1px solid #334155;text-align:right;color:#fff;">${money(li.unitPrice * li.quantity)}</td>
            </tr>`,
              )
              .join("")}
            <tr><td style="padding:8px 0;color:#64748b;">Subtotal</td><td style="padding:8px 0;text-align:right;">${money(order.subtotal)}</td></tr>
            <tr><td style="padding:8px 0;color:#64748b;">Shipping</td><td style="padding:8px 0;text-align:right;">${order.shipping > 0 ? money(order.shipping) : "Free"}</td></tr>
            <tr><td style="padding:12px 0;font-weight:700;color:#fff;">Total</td><td style="padding:12px 0;text-align:right;font-weight:700;color:#fff;">${money(order.total)}</td></tr>
          </table>
          <p style="margin:20px 0 0;font-size:13px;color:#94a3b8;">Ship to: ${escapeHtml([order.shippingAddress?.line1, order.shippingAddress?.city, order.shippingAddress?.country].filter(Boolean).join(", "))}</p>
          <div style="margin-top:24px;">
            <a href="${trackUrl}" style="display:inline-block;background:#7c3aed;color:#fff;text-decoration:none;padding:12px 22px;border-radius:10px;font-weight:600;font-size:14px;">Track your order</a>
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { text, html };
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendPasswordResetEmail({ to, fullname, token }) {
  const transport = getTransport();
  if (!transport) {
    console.warn("[mail] SMTP not configured (SMTP_HOST or SMTP_URL); skipping password reset email");
    return;
  }

  const storeUrl = process.env.STORE_PUBLIC_URL || "http://localhost:3000";
  const storeName = process.env.STORE_DISPLAY_NAME || "Shopix";
  const from = process.env.SMTP_FROM || process.env.SUPPORT_EMAIL || "noreply@shopix.com";

  const resetUrl = `${storeUrl.replace(/\/$/, "")}/reset-password?token=${encodeURIComponent(token)}`;
  const firstName = fullname ? String(fullname).split(" ")[0] : "";

  const text = [
    `Hi${firstName ? ` ${firstName}` : ""},`,
    "",
    `We received a request to reset your ${storeName} password.`,
    "",
    `Reset your password: ${resetUrl}`,
    "",
    "If you did not request this, you can ignore this email.",
  ].join("\n");

  const html = `<!DOCTYPE html>
<html>
<body style="margin:0;background:#0f172a;font-family:system-ui,-apple-system,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0f172a;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" style="max-width:520px;background:#1e293b;border-radius:16px;overflow:hidden;border:1px solid #334155;">
        <tr><td style="padding:28px 24px;background:linear-gradient(135deg,#7c3aed 0%,#06b6d4 100%);">
          <div style="font-size:22px;font-weight:700;color:#fff;letter-spacing:-0.02em;">${escapeHtml(storeName)}</div>
          <div style="margin-top:6px;font-size:14px;color:rgba(255,255,255,0.9);">Password reset</div>
        </td></tr>
        <tr><td style="padding:24px;color:#e2e8f0;font-size:15px;line-height:1.6;">
          <p style="margin:0 0 16px;">Hi${firstName ? ` ${escapeHtml(firstName)}` : ""},</p>
          <p style="margin:0 0 18px;color:#cbd5e1;">We received a request to reset your password.</p>
          <a href="${resetUrl}" style="display:inline-block;background:#7c3aed;color:#fff;text-decoration:none;padding:12px 22px;border-radius:10px;font-weight:600;font-size:14px;">Reset password</a>
          <p style="margin:18px 0 0;font-size:13px;color:#94a3b8;">If you didn’t request this, you can safely ignore this email.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    await transport.sendMail({
      from: `"${storeName}" <${from}>`,
      to,
      replyTo: process.env.SUPPORT_EMAIL || from,
      subject: `${storeName} — Reset your password`,
      text,
      html,
    });
  } catch (err) {
    console.error("[mail] sendPasswordResetEmail:", err.message);
  }
}

/**
 * Sends order confirmation after successful payment. No-op if SMTP is not configured.
 */
async function sendOrderPaidConfirmation(orderId) {
  const transport = getTransport();
  if (!transport) {
    console.warn("[mail] SMTP not configured (SMTP_HOST or SMTP_URL); skipping confirmation email");
    return;
  }

  const order = await Order.findById(orderId);
  if (!order || order.paymentStatus !== "paid") return;
  if (order.confirmationEmailSent) return;

  const storeUrl = process.env.STORE_PUBLIC_URL || "http://localhost:3000";
  const storeName = process.env.STORE_DISPLAY_NAME || "Shopix";
  const from = process.env.SMTP_FROM || process.env.SUPPORT_EMAIL || "noreply@shopix.com";
  const { text, html } = buildEmailBodies(order, storeUrl, storeName);

  try {
    await transport.sendMail({
      from: `"${storeName}" <${from}>`,
      to: order.email,
      replyTo: process.env.SUPPORT_EMAIL || from,
      subject: `${storeName} — Order confirmed (${order.orderNumber})`,
      text,
      html,
    });
    order.confirmationEmailSent = true;
    order.confirmationEmailSentAt = new Date();
    await order.save();
  } catch (err) {
    console.error("[mail] sendOrderPaidConfirmation:", err.message);
  }
}

module.exports = {
  sendOrderPaidConfirmation,
  sendPasswordResetEmail,
  getTransport,
};
