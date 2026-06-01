"use client";

import { useState } from "react";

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
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log(formData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: "",
      phone: "",
      neededItem: "",
      quantity: "",
      reason: "",
    });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-white/20"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full mb-4 shadow-lg">
            <span className="text-3xl">🤝</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
            Request Support
          </h1>
          <p className="text-gray-600 mt-2">We're here to help you get the assistance you need</p>
        </div>

        <div className="space-y-5">
          {/* Name Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="inline mr-1">👤</span>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              placeholder="Enter your full name"
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="inline mr-1">📞</span>
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              placeholder="Enter your phone number"
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
              onChange={handleChange}
              required
            />
          </div>

          {/* Needed Item Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="inline mr-1">🎁</span>
              Needed Item
            </label>
            <input
              type="text"
              name="neededItem"
              value={formData.neededItem}
              placeholder="What item do you need?"
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
              onChange={handleChange}
              required
            />
          </div>

          {/* Quantity Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="inline mr-1">#️⃣</span>
              Quantity
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              placeholder="Enter quantity needed"
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
              onChange={handleChange}
              required
              min="1"
            />
          </div>

          {/* Reason Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="inline mr-1">💭</span>
              Reason for Request
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              placeholder="Please explain why you need this item (e.g., emergency situation, medical needs, family support, etc.)"
              rows={4}
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none resize-none"
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="relative w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Submitting...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <span>📨</span>
                Submit Request
              </div>
            )}
          </button>
        </div>

        {/* Footer Note */}
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-100">
          <p className="text-center text-sm text-green-800">
            🌟 Your request will be reviewed within 24-48 hours. We'll contact you via phone to confirm and arrange support.
          </p>
        </div>
      </form>
    </div>
  );
}