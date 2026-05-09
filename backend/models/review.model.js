import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    comment: {
      type: String,
      default: "",
    },

    reviewTime: {
      type: Date,
      default: Date.now,
    },

    verifiedPurchase: {
      type: Boolean,
      default: false,
    },

    mlPrediction: {
      fraudProbability: { type: Number, default: 0 },
      isSuspicious: { type: Boolean, default: false },
      trustScore: { type: Number, default: 100 },
      fraudReasons: { type: [String], default: [] },
      modelVersion: { type: String, default: "v1.0" },
      scoredAt: { type: Date, default: null },
    },

    status: {
      type: String,
      enum: ["pending", "published", "hidden", "flagged"],
      default: "published",
    },
  },
  { timestamps: true }
);

// INDEXES (IMPORTANT)
reviewSchema.index({ productId: 1, createdAt: -1 });
reviewSchema.index({ productId: 1, rating: 1 });
reviewSchema.index({ "mlPrediction.isSuspicious": 1 });

const Review = mongoose.model("Review", reviewSchema);

export default Review;