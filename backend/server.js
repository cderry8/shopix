const express = require("express");
const session = require("express-session");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");

dotenv.config();

const passport = require("./config/passport");
const app = express();
const db = require("./config/db");
const { handleStripeWebhook } = require("./controllers/stripewebhook");

db();

const authRoutes = require("./routes/authroute");
const productRoutes = require("./routes/productroute");
const adminProductRoutes = require("./routes/adminproductroute");
const wishlistRoutes = require("./routes/wishlistroute");
const orderRoutes = require("./routes/orderroute");
const googleAuthRoutes = require("./routes/googleAuth");

const port = process.env.PORT || 4000;
const defaultClientOrigin = "https://shopix-delta.vercel.app";
const allowedOrigins = new Set(
  [
    defaultClientOrigin,
    process.env.CLIENT_ORIGIN,
    process.env.STORE_PUBLIC_URL,
    ...(process.env.CORS_ORIGINS || "").split(","),
  ]
    .map((origin) => origin && origin.trim().replace(/\/$/, ""))
    .filter(Boolean),
);
const sessionSecret =
  process.env.SESSION_SECRET ||
  (process.env.NODE_ENV === "production" ? null : "dev-session-secret");

if (!sessionSecret) {
  throw new Error("SESSION_SECRET must be set in production");
}

app.set("trust proxy", 1);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin.replace(/\/$/, ""))) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  credentials: true,
}));
app.use(helmet());

app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  },
}));

app.use(passport.initialize());
app.use(passport.session());

app.post(
  "/shopix/webhooks/stripe",
  express.raw({ type: "application/json" }),
  handleStripeWebhook,
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});

app.use("/shopix/auth", authRoutes);
app.use("/shopix/auth", googleAuthRoutes);
app.use("/shopix/products", productRoutes);
app.use("/shopix/admin/products", adminProductRoutes);
app.use("/shopix/wishlist", wishlistRoutes);
app.use("/shopix/orders", orderRoutes);

// const clearDatabase = async () => {
//   try {
//     await mongoose.connection.dropDatabase();
//     console.log("Database cleared successfully");
//   } catch (error) {
//     console.error("Error clearing database:", error);
//   }
// };

// clearDatabase();

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
