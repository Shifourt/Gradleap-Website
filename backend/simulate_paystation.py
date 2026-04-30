import requests
import sys

def simulate_callback(invoice_number):
    # This simulates PayStation redirecting to our backend
    # Local URL for testing (change if your port is different)
    url = "http://localhost:8000/api/v1/order/payment/callback/"
    
    params = {
        "status": "Successful",
        "invoice_number": invoice_number,
        "trx_id": "SIMULATED_TRX_12345"
    }
    
    print(f"Simulating callback for {invoice_number}...")
    try:
        # We use allow_redirects=False because we want to see where it sends the user
        response = requests.get(url, params=params, allow_redirects=False)
        if response.status_code == 302:
            print(f"SUCCESS: Backend redirected to: {response.headers['Location']}")
        else:
            print(f"FAILED: Received status {response.status_code}")
            print(response.text)
    except Exception as e:
        print(f"ERROR: {str(e)}")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        simulate_callback(sys.argv[1])
    else:
        print("Usage: python simulate_paystation.py PS-XXXXXXXXXX")
