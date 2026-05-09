import { useState } from "react";
import { checkProductFraud } from "../services/fraudApi";
import { AlertCircle, CheckCircle, Loader } from "lucide-react";

const FraudChecker = ({ productId, productName }) => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleCheck = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const data = await checkProductFraud(productId);
            setResult(data);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    };

    const fraudScore = result?.fraudPrediction?.fraud_score || 0;
    const confidence = result?.fraudPrediction?.confidence || 0;
    const isFraud = result?.fraudPrediction?.is_fraud;

    const circleSize = 120;
    const strokeWidth = 8;
    const radius = (circleSize - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - confidence * circumference;

    return (
        <div className="bg-white border border-[#f0ece4] rounded-xl p-8 shadow-sm">
            
            {/* Header */}
            <div className="mb-6">
                <p className="text-xs tracking-[0.2em] uppercase text-[#d4af37] font-medium">
                    AI Fraud Analysis
                </p>
                <h3 className="text-2xl font-serif text-[#111] mt-2">
                    {productName}
                </h3>
            </div>

            {/* Button */}
            <button
                onClick={handleCheck}
                disabled={loading}
                className="px-6 py-3 bg-[#111] text-white text-sm tracking-wide uppercase rounded-md hover:bg-[#d4af37] hover:text-black transition duration-300 disabled:opacity-50"
            >
                {loading ? (
                    <>
                        <Loader className="inline animate-spin mr-2" size={18} />
                        Analyzing...
                    </>
                ) : (
                    "Check Fraud Status"
                )}
            </button>

            {/* RESULT */}
            {result && (
                <div className="mt-8 space-y-6">

                    {/* STATUS */}
                    <div className={`flex items-center gap-3 p-4 border rounded-lg ${
                        isFraud ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"
                    }`}>
                        {isFraud ? (
                            <AlertCircle className="text-red-600" />
                        ) : (
                            <CheckCircle className="text-green-600" />
                        )}

                        <span className="font-medium text-[#111]">
                            {isFraud ? "Fraud Detected" : "Legitimate Product"}
                        </span>
                    </div>

                    {/* LUXURY CIRCULAR CONFIDENCE */}
                    <div className="flex items-center justify-center">
                        <div className="relative w-[140px] h-[140px]">

                            {/* Background circle */}
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="70"
                                    cy="70"
                                    r={radius}
                                    stroke="#f0ece4"
                                    strokeWidth={strokeWidth}
                                    fill="transparent"
                                />

                                {/* Progress */}
                                <circle
                                    cx="70"
                                    cy="70"
                                    r={radius}
                                    stroke="#d4af37"
                                    strokeWidth={strokeWidth}
                                    fill="transparent"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round"
                                    style={{
                                        transition: "stroke-dashoffset 0.6s ease"
                                    }}
                                />
                            </svg>

                            {/* Center Text */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <p className="text-2xl font-serif text-[#111]">
                                    {(confidence * 100).toFixed(0)}%
                                </p>
                                <p className="text-xs text-[#777] tracking-wide uppercase">
                                    Confidence
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* STATS */}
                    <div className="grid grid-cols-2 gap-6 text-center">
                        <div>
                            <p className="text-xs text-[#777] uppercase tracking-wide">
                                Fraud Score
                            </p>
                            <p className="text-lg font-serif text-[#111] mt-1">
                                {(fraudScore * 100).toFixed(2)}%
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-[#777] uppercase tracking-wide">
                                Model Version
                            </p>
                            <p className="text-lg font-serif text-[#111] mt-1">
                                {result.fraudPrediction.model_version}
                            </p>
                        </div>
                    </div>

                    {/* PROGRESS BAR (secondary visual) */}
                    <div className="w-full h-[6px] bg-[#f0ece4] rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-500 ${
                                fraudScore > 0.7
                                    ? "bg-red-500"
                                    : fraudScore > 0.3
                                    ? "bg-yellow-500"
                                    : "bg-[#d4af37]"
                            }`}
                            style={{ width: `${fraudScore * 100}%` }}
                        />
                    </div>
                </div>
            )}

            {/* ERROR */}
            {error && (
                <div className="mt-6 p-4 border border-red-200 bg-red-50 text-red-700 rounded-lg">
                    <p className="text-sm font-medium">Error</p>
                    <p className="text-xs mt-1">{error}</p>
                </div>
            )}
        </div>
    );
};

export default FraudChecker;