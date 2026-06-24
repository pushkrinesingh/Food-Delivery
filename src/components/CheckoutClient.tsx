"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { CreditCard, MapPin, Phone as PhoneIcon, ShoppingBag, X, AlertTriangle } from "lucide-react";

interface UserProfile {
  name: string | null;
  email: string | null;
  phone: string | null;
  defaultAddress: string | null;
}

interface CheckoutClientProps {
  user: UserProfile;
}

export default function CheckoutClient({ user }: CheckoutClientProps) {
  const { cartItems, totalAmount, clearCart } = useCart();
  const router = useRouter();

  const [address, setAddress] = useState(user.defaultAddress || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Sandbox Modal State
  const [showSandbox, setShowSandbox] = useState(false);
  const [sandboxData, setSandboxData] = useState<{
    orderId: string;
    razorpayOrderId: string;
    amount: number;
  } | null>(null);

  // Calculations
  const deliveryFee = cartItems.length > 0 ? 40 : 0;
  const taxes = Math.round(totalAmount * 0.05 * 100) / 100;
  const finalTotal = Math.round((totalAmount + deliveryFee + taxes) * 100) / 100;

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || address.length < 5) {
      setError("Please enter a valid delivery address (min 5 characters)");
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId: localStorage.getItem("cravebite_cart_resId"),
          items: cartItems.map((item) => ({
            menuItemId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
          deliveryAddress: address,
        }),
      });

      const orderData = await res.json();
      if (!res.ok) {
        throw new Error(orderData.error || "Failed to create order");
      }

      if (orderData.isMock) {
        // Trigger Sandbox simulator
        setSandboxData({
          orderId: orderData.orderId,
          razorpayOrderId: orderData.razorpayOrderId,
          amount: orderData.amount,
        });
        setShowSandbox(true);
      } else {
        // Trigger real Razorpay checkout
        const isScriptLoaded = await loadRazorpayScript();
        if (!isScriptLoaded) {
          throw new Error("Razorpay SDK failed to load. Please try again.");
        }

        const options = {
          key: orderData.keyId,
          amount: Math.round(orderData.amount * 100),
          currency: orderData.currency,
          name: "CraveBite",
          description: "Gourmet Order Payment",
          order_id: orderData.razorpayOrderId,
          handler: async function (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) {
            setLoading(true);
            try {
              const verifyRes = await fetch("/api/payments/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  orderId: orderData.orderId,
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature,
                }),
              });

              const verifyData = await verifyRes.json();
              if (verifyRes.ok && verifyData.success) {
                clearCart();
                router.push("/dashboard/orders");
              } else {
                setError(verifyData.error || "Payment verification failed");
              }
            } catch {
              setError("An error occurred during payment verification.");
            } finally {
              setLoading(false);
            }
          },
          prefill: {
            name: user.name || "",
            email: user.email || "",
            contact: phone,
          },
          theme: {
            color: "#ff5a1f",
          },
        };

        const rzp = new (window as unknown as { Razorpay: new (options: unknown) => { open: () => void } }).Razorpay(options);
        rzp.open();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleSimulateSuccess = async () => {
    if (!sandboxData) return;
    setLoading(true);
    setShowSandbox(false);

    try {
      const verifyRes = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: sandboxData.orderId,
          razorpayOrderId: sandboxData.razorpayOrderId,
          razorpayPaymentId: "pay_mock_" + Math.random().toString(36).substring(7),
          razorpaySignature: "mock_signature",
        }),
      });

      const verifyData = await verifyRes.json();
      if (verifyRes.ok && verifyData.success) {
        clearCart();
        router.push("/dashboard/orders");
      } else {
        setError(verifyData.error || "Mock payment verification failed");
      }
    } catch {
      setError("An error occurred during mock payment verification.");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
        <style jsx>{`
          .empty-cart-card {
            max-width: 480px;
            margin: 0 auto;
            padding: 48px;
            background: var(--card-bg);
            border: 1px solid var(--card-border);
            border-radius: var(--border-radius-md);
            box-shadow: var(--shadow-sm);
          }
        `}</style>
        <div className="empty-cart-card animate-fade-in">
          <ShoppingBag size={48} style={{ color: "var(--neutral-300)", marginBottom: "16px" }} />
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "8px" }}>Your Cart is Empty</h2>
          <p style={{ color: "var(--neutral-500)", marginBottom: "24px" }}>
            Add delicious meals from your favorite restaurants before checking out.
          </p>
          <button className="btn btn-primary" onClick={() => router.push("/restaurants")}>
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <style jsx>{`
        .checkout-layout {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 40px 24px;
        }
        .checkout-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 30px;
          color: var(--foreground);
        }
        .checkout-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 40px;
        }
        .checkout-form-panel {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .checkout-section-card {
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          border-radius: var(--border-radius-md);
          padding: 28px;
          box-shadow: var(--shadow-sm);
        }
        .section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 20px;
          color: var(--foreground);
        }
        .summary-items {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 20px;
        }
        .summary-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9375rem;
        }
        .summary-divider {
          height: 1px;
          background: var(--neutral-200);
          margin: 16px 0;
        }
        .pricing-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9375rem;
          color: var(--neutral-500);
          margin-bottom: 10px;
        }
        .total-row {
          display: flex;
          justify-content: space-between;
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--foreground);
          margin-top: 10px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 20px;
        }
        .form-group label {
          font-size: 0.8125rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--neutral-500);
        }
        .form-input {
          padding: 12px 16px;
          border-radius: var(--border-radius-sm);
          border: 1.5px solid var(--neutral-200);
          background: var(--background);
          outline: none;
          transition: var(--transition-smooth);
        }
        .form-input:focus {
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 3px rgba(255, 90, 31, 0.1);
        }
        .btn-checkout {
          width: 100%;
          padding: 14px;
          border-radius: var(--border-radius-full);
          background: linear-gradient(135deg, var(--brand-primary), #ff7a45);
          color: #ffffff;
          border: none;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: var(--transition-smooth);
          box-shadow: 0 4px 14px rgba(255, 90, 31, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .btn-checkout:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(255, 90, 31, 0.45);
        }
        .btn-checkout:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }
        /* Sandbox Overlay */
        .sandbox-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(0, 0, 0, 0.55);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }
        .sandbox-modal {
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          backdrop-filter: blur(20px);
          border-radius: var(--border-radius-md);
          width: 100%;
          max-width: 440px;
          padding: 32px;
          box-shadow: var(--shadow-lg);
          animation: slideUp 0.3s ease;
        }
        .sandbox-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        .sandbox-title {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--brand-primary);
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
        }
        .sandbox-body {
          margin-bottom: 28px;
        }
        .sandbox-detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          font-size: 0.9375rem;
        }
        .sandbox-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        @media (max-width: 768px) {
          .checkout-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .checkout-layout {
            padding: 30px 16px;
          }
        }
      `}</style>

      <div className="checkout-layout">
        <h1 className="checkout-title">Complete Checkout</h1>

        {error && (
          <div className="auth-error-banner" style={{ marginBottom: "24px" }}>
            {error}
          </div>
        )}

        <div className="checkout-grid">
          {/* Details & Form */}
          <form className="checkout-form-panel" onSubmit={handlePlaceOrder}>
            <div className="checkout-section-card">
              <h2 className="section-title">
                <MapPin size={20} className="meta-star" style={{ color: "var(--brand-primary)" }} /> Delivery Address
              </h2>
              <div className="form-group">
                <label htmlFor="address">Full Address</label>
                <textarea
                  id="address"
                  className="form-input"
                  rows={3}
                  placeholder="Street name, Building, Apartment, City, Postal Code"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="checkout-section-card">
              <h2 className="section-title">
                <PhoneIcon size={20} style={{ color: "var(--brand-primary)" }} /> Contact Information
              </h2>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  className="form-input"
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <button type="submit" className="btn-checkout" disabled={loading}>
              <CreditCard size={18} /> {loading ? "Processing Order..." : `Pay ₹${finalTotal}`}
            </button>
          </form>

          {/* Cart Summary */}
          <aside className="checkout-section-card" style={{ height: "fit-content" }}>
            <h2 className="section-title">Order Summary</h2>
            <div className="summary-items">
              {cartItems.map((item) => (
                <div className="summary-item" key={item.id}>
                  <div>
                    <span style={{ fontWeight: 600, color: "var(--foreground)" }}>{item.name}</span>
                    <span style={{ fontSize: "0.8125rem", color: "var(--neutral-500)", marginLeft: "8px" }}>
                      x{item.quantity}
                    </span>
                  </div>
                  <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="summary-divider" />

            <div className="pricing-row">
              <span>Subtotal</span>
              <span>₹{totalAmount}</span>
            </div>
            <div className="pricing-row">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="pricing-row">
              <span>GST (5%)</span>
              <span>₹{taxes}</span>
            </div>

            <div className="summary-divider" />

            <div className="total-row">
              <span>Grand Total</span>
              <span>₹{finalTotal}</span>
            </div>
          </aside>
        </div>
      </div>

      {/* Sandbox Overlay Simulator */}
      {showSandbox && sandboxData && (
        <div className="sandbox-overlay animate-fade-in">
          <div className="sandbox-modal">
            <div className="sandbox-header">
              <h3 className="sandbox-title">
                <AlertTriangle size={20} /> Sandbox Simulator
              </h3>
              <button
                style={{ border: "none", background: "none", cursor: "pointer", color: "var(--neutral-500)" }}
                onClick={() => setShowSandbox(false)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="sandbox-body">
              <p style={{ fontSize: "0.875rem", color: "var(--neutral-500)", marginBottom: "20px" }}>
                Razorpay API keys are configured as default placeholders. Simulated transaction gateway initialized.
              </p>
              <div className="sandbox-detail-row">
                <span style={{ color: "var(--neutral-500)" }}>Order Ref:</span>
                <span style={{ fontWeight: 600, fontFamily: "monospace" }}>{sandboxData.orderId}</span>
              </div>
              <div className="sandbox-detail-row">
                <span style={{ color: "var(--neutral-500)" }}>Mock Gateway ID:</span>
                <span style={{ fontWeight: 600, fontFamily: "monospace" }}>{sandboxData.razorpayOrderId}</span>
              </div>
              <div className="sandbox-detail-row">
                <span style={{ color: "var(--neutral-500)" }}>Total Amount:</span>
                <span style={{ fontWeight: 700, color: "var(--success)" }}>₹{sandboxData.amount}</span>
              </div>
            </div>

            <div className="sandbox-actions">
              <button className="btn btn-primary" style={{ width: "100%" }} onClick={handleSimulateSuccess} disabled={loading}>
                {loading ? "Simulating Success..." : "Simulate Success"}
              </button>
              <button
                className="btn btn-secondary"
                style={{ width: "100%" }}
                onClick={() => setShowSandbox(false)}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
