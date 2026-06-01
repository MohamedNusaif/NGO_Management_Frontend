"use client";

import { useState } from "react";
import { Phone, User, Package, Hash, AlignLeft, Heart, Send } from "lucide-react";

export default function DonorPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    item: "",
    quantity: "",
    description: "",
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
      item: "",
      quantity: "",
      description: "",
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
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
            Make a Donation
          </h1>
          <p className="text-gray-600 mt-2">Your generosity brings hope to those in need</p>
        </div>

        <div className="space-y-5">
          {/* Name Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <User className="inline w-4 h-4 mr-1" />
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
              <Phone className="inline w-4 h-4 mr-1" />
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

          {/* Item Name Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <Package className="inline w-4 h-4 mr-1" />
              Item Name
            </label>
            <input
              type="text"
              name="item"
              value={formData.item}
              placeholder="What are you donating?"
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
              onChange={handleChange}
              required
            />
          </div>

          {/* Quantity Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <Hash className="inline w-4 h-4 mr-1" />
              Quantity
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              placeholder="Enter quantity"
              className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
              onChange={handleChange}
              required
              min="1"
            />
          </div>

          {/* Description Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <AlignLeft className="inline w-4 h-4 mr-1" />
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              placeholder="Provide details about your donation (condition, specifications, etc.)"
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
                <Send className="w-5 h-5" />
                Submit Donation
              </div>
            )}
          </button>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-gray-500 mt-6">
          Thank you for your kindness. Every donation makes a difference! 🙏
        </p>
      </form>
    </div>
  );
}