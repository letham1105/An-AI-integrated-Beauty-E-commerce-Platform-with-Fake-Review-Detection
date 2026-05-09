import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/predict";

/**
 * Predict fraud cho 1 product
 */
export const checkProductFraud = async (productId) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/predict`, {
            productId
        }, {
            headers: {
                "Content-Type": "application/json"
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error checking fraud:", error);
        throw error;
    }
};

/**
 * Analyze all products
 */
export const analyzeAllProducts = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/analyze-all`);
        return response.data;
    } catch (error) {
        console.error("Error analyzing products:", error);
        throw error;
    }
};
