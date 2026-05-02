const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const User = require("../models/User");
const clerkAuth = require("../middleware/clerkAuth");
const { ClerkExpressRequireAuth } = require("@clerk/clerk-sdk-node");

router.post("/", clerkAuth, async (req, res) => {
  const { userId } = req.auth;

  const user = await User.findOne({ clerkUserId: userId });

  const order = await Order.create({
    user: user._id,
    products: req.body.products,
    totalAmount: req.body.totalAmount,
  });

  res.json(order);
});

router.get("/my-orders", ClerkExpressRequireAuth(), async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;

    const buyer = await User.findOne({ clerkUserId });

    const orders = await Order.find({ buyer: buyer._id })
      .populate("seller", "name email")
      .populate("items.product");

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch buyer orders",
    });
  }
});

router.post("/place-order", ClerkExpressRequireAuth(), async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;

    const buyer = await User.findOne({ clerkUserId });

    if (!buyer) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const { items, address, amount, tax, total, sellerId } = req.body;

    const order = await Order.create({
      buyer: buyer._id,
      seller: sellerId,
      items,
      address,
      amount,
      tax,
      total,
    });

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Order failed",
    });
  }
});
router.get("/seller-orders", ClerkExpressRequireAuth(), async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;

    const seller = await User.findOne({ clerkUserId });

    const orders = await Order.find({ seller: seller._id })
      .populate("buyer", "name email")
      .populate("items.product");

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch seller orders",
    });
  }
});

module.exports = router;
