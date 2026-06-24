"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    defaultAddress: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validations = {
    name: form.name.length >= 2,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email),
    password: form.password.length >= 6,
    phone: form.phone.length >= 10,
    defaultAddress: form.defaultAddress.length >= 5,
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const allValid = Object.values(validations).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true, phone: true, defaultAddress: true });

    if (!allValid) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
      } else {
        setSuccess("Account created successfully! Redirecting to login…");
        setTimeout(() => router.push("/login"), 1500);
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="auth-form-header">
        <h1>Create Account 🚀</h1>
        <p>
          Already have an account?{" "}
          <Link href="/login">Sign in instead</Link>
        </p>
      </div>

      {error && <div className="auth-error-banner">{error}</div>}
      {success && <div className="auth-success-banner">{success}</div>}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-input ${touched.name && !validations.name ? "error" : ""}`}
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            onBlur={() => handleBlur("name")}
            autoComplete="name"
          />
          {touched.name && !validations.name && (
            <span className="form-error-msg">Name must be at least 2 characters</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-input ${touched.email && !validations.email ? "error" : ""}`}
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            onBlur={() => handleBlur("email")}
            autoComplete="email"
          />
          {touched.email && !validations.email && (
            <span className="form-error-msg">Please enter a valid email</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            className={`form-input ${touched.password && !validations.password ? "error" : ""}`}
            placeholder="Min. 6 characters"
            value={form.password}
            onChange={handleChange}
            onBlur={() => handleBlur("password")}
            autoComplete="new-password"
          />
          {touched.password && !validations.password && (
            <span className="form-error-msg">Password must be at least 6 characters</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={`form-input ${touched.phone && !validations.phone ? "error" : ""}`}
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={handleChange}
            onBlur={() => handleBlur("phone")}
            autoComplete="tel"
          />
          {touched.phone && !validations.phone && (
            <span className="form-error-msg">Phone must be at least 10 digits</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="defaultAddress">Delivery Address</label>
          <input
            id="defaultAddress"
            name="defaultAddress"
            type="text"
            className={`form-input ${touched.defaultAddress && !validations.defaultAddress ? "error" : ""}`}
            placeholder="123 Main Street, City"
            value={form.defaultAddress}
            onChange={handleChange}
            onBlur={() => handleBlur("defaultAddress")}
            autoComplete="street-address"
          />
          {touched.defaultAddress && !validations.defaultAddress && (
            <span className="form-error-msg">Address must be at least 5 characters</span>
          )}
        </div>

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? "Creating Account…" : "Create Account"}
        </button>
      </form>
    </>
  );
}
