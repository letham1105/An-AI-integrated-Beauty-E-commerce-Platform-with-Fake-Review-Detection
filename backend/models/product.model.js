import mongoose from "mongoose";

const variantSchema = new mongoose.Schema({
  attributes: {
    shade: String,   // màu (lipstick, gloss...)
    size: String,    // 6ml, 15ml...
  },
  price: {
    type: Number,
    min: 0,
  },
  stock: {
    type: Number,
    default: 0,
  },
  sku: String,
  images: [String], // ảnh riêng của variant
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    brand: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      required: true,
    },

    // 👇 giữ lại để không break code cũ
    price: {
      type: Number,
      min: 0,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    images: [String], // gallery (nhiều ảnh)

    category: {
      type: String,
      required: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    variants: [variantSchema],

    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },

    details: {
      benefits: [String],
      ingredients: String,
      howToUse: String,
    },

    tags: [String], // ["NEW", "POPULAR"]

    discount: {
      percentage: Number,
    },
    popularity: {
      views: { type: Number, default: 0 },
      loves: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;