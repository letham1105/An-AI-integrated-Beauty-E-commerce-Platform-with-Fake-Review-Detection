import Review from "../models/review.model.js";

// CREATE REVIEW
export const addReview = async (req, res) => {
  try {
    const { productId, userId, rating, comment } = req.body;

    if (!productId || !userId || !rating) {
      return res.status(400).json({
        message: "productId, userId, rating are required",
      });
    }

    const review = await Review.create({
      productId,
      userId,
      rating,
      comment,
      reviewTime: new Date(),
      verifiedPurchase: true, // tạm set, sau này lấy từ order
    });

    return res.status(201).json({
      message: "Review created successfully",
      review,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create review",
      error: error.message,
    });
  }
};
export const getReviewsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const reviews = await Review.find({ productId })
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({ reviews });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch reviews",
      error: error.message,
    });
  }
};
