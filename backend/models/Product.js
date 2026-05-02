const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productName: String,
    productDescription: String,
    productPrice: Number,
    productOfferPrice: Number,
    productImage: [String],
    productCategory: String,
    productBrand: String,
    productColor: String,
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
