const express = require("express");
const session = require("express-session");
const passport = require("./config/passport");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");

const db = require("./config/db");
const { handleStripeWebhook } = require("./controllers/stripewebhook");

dotenv.config();

db();

const authRoutes = require("./routes/authroute");
const productRoutes = require("./routes/productroute");
const adminProductRoutes = require("./routes/adminproductroute");
const wishlistRoutes = require("./routes/wishlistroute");
const orderRoutes = require("./routes/orderroute");
const googleAuthRoutes = require("./routes/googleAuth");

const port = process.env.PORT || 4000;

app.use(cors());
app.use(helmet());

app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: process.env.NODE_ENV === 'production' }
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
})