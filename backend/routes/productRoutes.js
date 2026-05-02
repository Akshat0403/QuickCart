const express = require("express");
const router = express.Router();
const multer = require("multer");
const { storage } = require("../config/cloudinary");
const upload = multer({ storage });
const Product = require("../models/Product");
const User = require("../models/User");
const clerkAuth = require("../middleware/clerkAuth");
const { ClerkExpressRequireAuth } = require("@clerk/clerk-sdk-node");

router.post("/", clerkAuth, upload.array("images", 5), async (req, res) => {
  try {
    const { userId } = req.auth;

    let user = await User.findOne({ clerkUserId: userId });

    if (!user) {
      user = await User.create({
        clerkUserId: userId,
        name: req.body.sellerName,
        email: req.body.sellerEmail,
      });
    }

    const imageUrls = req.files.map((file) => file.path);

    const product = await Product.create({
      produtName: req.body.productName,
      productDescription: req.body.productDescription,
      productPrice: req.body.productPrice,
      productOfferPrice: req.body.productOfferPrice,
      productCategory: req.body.productCategory,
      productBrand: req.body.productBrand,
      productColor: req.body.productColor,
      productImage: imageUrls,
      seller: user._id,
    });

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.get("/seller-products", ClerkExpressRequireAuth(), async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;

    const seller = await User.findOne({ clerkUserId });

    const products = await Product.find({ seller: seller._id });

    res.json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
});

router.get("/", async (req, res) => {
  const products = await Product.find().populate("seller", "name email");
  res.json(products);
});
router.post(
  "/add-product",
  ClerkExpressRequireAuth(),
  upload.array("images", 4),
  async (req, res) => {
    try {
      console.log("BODY:", req.body);
      console.log("FILES:", req.files);

      const clerkUserId = req.auth.userId;

      let seller = await User.findOne({ clerkUserId });

      if (!seller) {
        seller = await User.create({
          clerkUserId,
          name: "Seller",
          email: "unknown@email.com",
        });
      }

      const imageUrls = req.files.map((file) => file.path);

      const product = await Product.create({
        productName: req.body.productName,
        productDescription: req.body.productDescription,
        productPrice: req.body.productPrice,
        productOfferPrice: req.body.productOfferPrice,
        productCategory: req.body.productCategory,
        productBrand: req.body.productBrand,
        productColor: req.body.productColor,
        productImage: imageUrls,
        seller: seller._id,
      });

      res.json({
        success: true,
        product,
      });
    } catch (error) {
      console.log("UPLOAD ERROR:", error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
);

module.exports = router;
