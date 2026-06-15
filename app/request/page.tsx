"use client";

import { useState } from "react";
import api from "../services/api";

export default function RequestPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    neededItem: "",
    quantity: "",
    reason: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        requester_name: formData.name,
        phone: formData.phone,
        item_name: formData.neededItem,
        quantity: Number(formData.quantity),
        reason: formData.reason,
      
      };

      const response = await api.post("/requests", payload);

      console.log("Request Success:", response.data);

      // reset form
      setFormData({
        name: "",
        phone: "",
        neededItem: "",
        quantity: "",
        reason: "",
      });

      alert("Request submitted successfully!");
    } catch (error: any) {
      console.error(
        "Request failed:",
        error?.response?.data || error.message
      );
      alert("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-white/20"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full mb-4 shadow-lg">
            <span className="text-3xl">🤝</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
            Request Support
          </h1>
          <p className="text-gray-600 mt-2">
            We're here to help you get the assistance you need
          </p>
        </div>

        <div className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              👤 Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📞 Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
            />
          </div>

          {/* Item */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🎁 Needed Item
            </label>
            <input
              type="text"
              name="neededItem"
              value={formData.neededItem}
              onChange={handleChange}
              placeholder="What item do you need?"
              required
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              #️⃣ Quantity
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="1"
              required
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
            />
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              💭 Reason for Request
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              rows={4}
              placeholder="Explain your situation..."
              required
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
          >
            {isSubmitting ? "Submitting..." : "Submit Request"}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-100">
          <p className="text-center text-sm text-green-800">
            🌟 Your request will be reviewed within 24–48 hours.
          </p>
        </div>
      </form>
    </div>
  );
}