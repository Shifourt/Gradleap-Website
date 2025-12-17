import React, { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CreditCard, Lock } from "lucide-react";
import { MOCK_EBOOKS, MOCK_COURSES, MOCK_LIVE_CLASSES } from "../utils/constants";

// ----------------------------------
// Types
// ----------------------------------
type ProductType = "ebook" | "course" | "live";

interface Product {
  title: string;
  price: number;
  image: string;
  description?: string;
}

// ----------------------------------
// Checkout Page
// ----------------------------------
const CheckoutPage: React.FC = () => {
  const { type, slug } = useParams<{ type: ProductType; slug: string }>();
  const navigate = useNavigate();

  const product: Product | null = useMemo(() => {
    if (type === "ebook") {
      return MOCK_EBOOKS.find(e => e.slug === slug) || null;
    }
    if (type === "course") {
      return MOCK_COURSES.find(c => c.slug === slug) || null;
    }
    if (type === "live") {
      return (
        MOCK_LIVE_CLASSES.find(
          c => c.slug === slug || c.title.toLowerCase().replace(/\s+/g, "-") === slug
        ) || null
      );
    }
    return null;
  }, [type, slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted">
        Product not found
      </div>
    );
  }

  const tax = product.price * 0.05;
  const total = product.price + tax;

  const handlePayment = () => {
    // 🔒 REAL FLOW:
    // 1. Call backend -> create Stripe PaymentIntent
    // 2. Confirm payment with Stripe Elements

    alert("Payment successful (demo)");
    navigate("/payment-success");
  };

  return (
    <div className="min-h-screen bg-light dark:bg-dark py-12 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Product Summary */}
        <div className="lg:col-span-2 card p-6">
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

          <div className="flex gap-5">
            <img
              src={product.image}
              alt={product.title}
              className="w-32 h-40 object-cover rounded-xl"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{product.title}</h3>
              <p className="text-sm text-muted mt-2">
                {product.description || "Digital product purchase"}
              </p>
            </div>
            <span className="font-semibold">${product.price}</span>
          </div>

          <div className="border-t border-default mt-6 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${product.price}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (5%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Box */}
        <div className="card border-default p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              Payment Details
            </h2>
            <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 font-medium">
              Secure Checkout
            </span>
          </div>

          {/* Cardholder Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Cardholder Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              autoComplete="cc-name"
              className="input-field"
            />
          </div>

          {/* Card Number */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Card Number
            </label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              autoComplete="cc-number"
              className="input-field"
            />
          </div>

          {/* Expiry + CVC */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Expiry Date
              </label>
              <input
                type="text"
                placeholder="MM / YY"
                autoComplete="cc-exp"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                CVC
              </label>
              <input
                type="text"
                placeholder="123"
                autoComplete="cc-csc"
                className="input-field"
              />
            </div>
          </div>

          {/* Pay Button */}
          <button
            onClick={handlePayment}
            className="
              btn-primary w-full py-3 text-base
              flex items-center justify-center gap-2
              shadow-md hover:shadow-lg
              transition-all
            "
          >
            <CreditCard className="w-5 h-5" />
            Pay ${total.toFixed(2)}
          </button>

          {/* Footer */}
          <div className="flex items-center justify-center gap-2 text-xs text-muted">
            <Lock className="w-4 h-4" />
            Your payment information is encrypted and secure
          </div>
        </div>

      </div>
    </div>
  );
};

export default CheckoutPage;

/* ------------------------------------------------
 ROUTES (IMPORTANT)
---------------------------------------------------
Add this to your router:

<Route path="/checkout/:type/:slug" element={<CheckoutPage />} />

---------------------------------------------------
 HOW TO CONNECT FROM PRODUCT PAGES
---------------------------------------------------

EBOOK BUTTON:
<button onClick={() => navigate(`/checkout/ebook/${ebook.slug}`)}>
  Buy Now
</button>

COURSE BUTTON:
<button onClick={() => navigate(`/checkout/course/${course.slug}`)}>
  Enroll Now
</button>

LIVE CLASS BUTTON:
<button onClick={() => navigate(`/checkout/live/${liveClass.slug}`)}>
  Enroll Now
</button>

---------------------------------------------------
 BACKEND (REAL PAYMENT)
---------------------------------------------------
• Stripe PaymentIntent
• Webhook for confirmation
• Grant access after payment

Ask me and I will build:
✔ Stripe backend (Node)
✔ SSLCommerz / bKash (Bangladesh)
✔ Payment success + invoice page
✔ User purchase history
*/
