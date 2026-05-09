import json
import subprocess
import sys

# Test data (fake product with high fraud signals)
test_cases = [
    # Case 1: Legitimate product
    {
        "name": "Legitimate Product",
        "data": {
            "review_count": 10,
            "rating_mean": 4.5,
            "rating_std": 0.5,
            "verified_ratio": 0.8,
            "degree": 0,
            "pagerank": 0,
            "burst_ratio": 0.2
        }
    },
    # Case 2: Suspicious product (high burst, low verified)
    {
        "name": "Suspicious Product - High Burst",
        "data": {
            "review_count": 30,
            "rating_mean": 4.8,
            "rating_std": 0.3,
            "verified_ratio": 0.1,
            "degree": 120,
            "pagerank": 0.02,
            "burst_ratio": 0.8  # ⚠️ 80% reviews trong 7 ngày
        }
    },
    # Case 3: Another suspicious (low verified, high reviews)
    {
        "name": "Suspicious Product - Low Verified",
        "data": {
            "review_count": 50,
            "rating_mean": 5.0,
            "rating_std": 0.1,
            "verified_ratio": 0.05,  # ⚠️ Chỉ 5% verified
            "degree": 200,
            "pagerank": 0.05,
            "burst_ratio": 0.6
        }
    },
    # Case 4: Normal product
    {
        "name": "Normal Product",
        "data": {
            "review_count": 100,
            "rating_mean": 4.2,
            "rating_std": 1.2,
            "verified_ratio": 0.7,
            "degree": 10,
            "pagerank": 0.01,
            "burst_ratio": 0.1
        }
    }
]

print("=" * 80)
print("FRAUD DETECTION MODEL TEST")
print("=" * 80)

for i, test_case in enumerate(test_cases, 1):
    print(f"\n📊 Test Case {i}: {test_case['name']}")
    print("-" * 80)
    
    # Call predict.py
    result = subprocess.run(
        ["python3", "predict.py", json.dumps(test_case['data'])],
        capture_output=True,
        text=True
    )
    
    if result.returncode != 0:
        print(f"❌ Error: {result.stderr}")
        continue
    
    try:
        output = json.loads(result.stdout)
        
        print(f"Input Features:")
        for key, val in test_case['data'].items():
            print(f"  {key}: {val}")
        
        print(f"\n🤖 Model Output:")
        print(f"  is_fraud: {output.get('is_fraud', 'N/A')}")
        print(f"  fraud_score: {output.get('fraud_score', 'N/A'):.4f}")
        print(f"  confidence: {output.get('confidence', 'N/A'):.4f}")
        
        # Interpretation
        fraud_score = output.get('fraud_score', 0)
        if fraud_score < 0.3:
            status = "✅ LEGITIMATE"
        elif fraud_score < 0.7:
            status = "⚠️  SUSPICIOUS"
        else:
            status = "🚨 FRAUD"
        
        print(f"\n  Status: {status}")
        
    except json.JSONDecodeError:
        print(f"❌ Failed to parse output: {result.stdout}")

print("\n" + "=" * 80)
print("TEST COMPLETE")
print("=" * 80)
