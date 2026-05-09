import Product from "../models/product.model.js";
import Review from "../models/review.model.js";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PYTHON_TIMEOUT = 30000;

/**
 * =========================
 * MAIN: Predict fraud for 1 product
 * =========================
 */
export const predictProductFraud = async (req, res) => {
    try {
        const { productId } = req.body;

        console.log("API HIT predictProductFraud");
        console.log("productId:", productId);

        if (!productId) {
            return res.status(400).json({ message: "Product ID required" });
        }

        // =========================
        // GET PRODUCT (NO populate!)
        // =========================
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        console.log("Product loaded:", product.name);

        // =========================
        // GET REVIEWS (CORRECT WAY)
        // =========================
        const reviews = await Review.find({ productId });

        console.log("Reviews count:", reviews.length);

        // =========================
        // BUILD FEATURES
        // =========================
        const features = calculateProductFeatures(product, reviews);

        console.log("Features:");
        console.log(JSON.stringify(features, null, 2));

        // =========================
        // CALL PYTHON MODEL
        // =========================
        const fraudPrediction = await callPythonModel(features);

        console.log("ML Result:");
        console.log(fraudPrediction);

        // =========================
        // RESPONSE
        // =========================
        return res.json({
            productId,
            productName: product.name,
            features,
            fraudPrediction,
        });

    } catch (error) {
        console.log("Error predictProductFraud:", error.message);
        return res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};

/**
 * =========================
 * ANALYZE ALL PRODUCTS
 * =========================
 */
export const analyzeProducts = async (req, res) => {
    try {
        const products = await Product.find().limit(50);

        const results = await Promise.all(
            products.map(async (product) => {
                try {
                    const reviews = await Review.find({ productId: product._id });

                    const features = calculateProductFeatures(product, reviews);

                    const fraudPrediction = await callPythonModel(features);

                    return {
                        productId: product._id,
                        productName: product.name,
                        fraudScore: fraudPrediction.fraud_score || 0,
                        isFraud: fraudPrediction.is_fraud || false,
                        confidence: fraudPrediction.confidence || 0,
                    };

                } catch (err) {
                    console.log("Analyze error:", err.message);

                    return {
                        productId: product._id,
                        productName: product.name,
                        fraudScore: 0,
                        isFraud: false,
                        confidence: 0,
                        error: err.message,
                    };
                }
            })
        );

        results.sort((a, b) => b.fraudScore - a.fraudScore);

        return res.json({
            totalProducts: results.length,
            fraudulentCount: results.filter(r => r.isFraud).length,
            results,
        });

    } catch (error) {
        console.log("Error analyzeProducts:", error.message);
        return res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};

/**
 * =========================
 * FEATURE ENGINEERING
 * =========================
 */
function calculateProductFeatures(product, reviews) {
    const review_count = reviews.length;

    const ratings = reviews.map(r => r.rating || 0);

    const rating_mean =
        ratings.length > 0
            ? ratings.reduce((a, b) => a + b, 0) / ratings.length
            : 0;

    const rating_std =
        ratings.length > 1
            ? calculateStdDev(ratings)
            : 0;

    const verified_ratio =
        review_count > 0
            ? reviews.filter(r => r.verifiedPurchase).length / review_count
            : 0;

    // =========================
    // BURST DETECTION (7 DAYS)
    // =========================
    const now = Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;

    const burst_count = reviews.filter(r => {
        const t = r.reviewTime || r.createdAt;
        return new Date(t).getTime() > sevenDaysAgo;
    }).length;

    const burst_ratio =
        review_count > 0 ? burst_count / review_count : 0;

    // =========================
    // GRAPH FEATURES (simple heuristic)
    // =========================
    const degree = review_count;
    const pagerank = verified_ratio;

    return {
        review_count,
        rating_mean,
        rating_std,
        verified_ratio,
        degree,
        pagerank,
        burst_ratio,
    };
}

/**
 * =========================
 * CALL PYTHON MODEL
 * =========================
 */
function callPythonModel(features) {
    return new Promise((resolve, reject) => {
        const pythonScript = path.join(
            __dirname,
            "../../ml-service/predict.py"
        );

        const python = spawn(
            "/home/lethitham/DACS2/ml-service/venv/bin/python",
            [pythonScript, JSON.stringify(features)]
        );

        let output = "";
        let error = "";

        const timeout = setTimeout(() => {
            python.kill();
            reject(new Error("Python timeout (>30s)"));
        }, PYTHON_TIMEOUT);

        python.stdout.on("data", (data) => {
            output += data.toString();
        });

        python.stderr.on("data", (data) => {
            error += data.toString();
        });

        python.on("close", (code) => {
            clearTimeout(timeout);

            if (code !== 0) {
                console.log("PYTHON ERROR:", error);
                return reject(new Error(error || "Python failed"));
            }

            try {
                const result = JSON.parse(output);
                resolve(result);
            } catch (e) {
                console.log("PYTHON OUTPUT:", output);
                reject(new Error("Invalid JSON from Python"));
            }
        });

        python.on("error", (err) => {
            clearTimeout(timeout);
            reject(err);
        });
    });
}

/**
 * =========================
 * STD DEV UTIL
 * =========================
 */
function calculateStdDev(arr) {
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;

    const variance =
        arr.reduce((a, b) => a + Math.pow(b - mean, 2), 0) /
        arr.length;

    return Math.sqrt(variance);
}