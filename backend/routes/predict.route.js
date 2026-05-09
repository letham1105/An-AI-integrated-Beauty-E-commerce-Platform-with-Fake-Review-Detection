import express from "express";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";
import { predictProductFraud, analyzeProducts } from "../controllers/predict.controller.js";

const router = express.Router();

// Dự đoán fraud cho 1 sản phẩm
router.post("/predict",  predictProductFraud);

// Phân tích tất cả sản phẩm
router.get("/analyze-all", analyzeProducts);

export default router;
