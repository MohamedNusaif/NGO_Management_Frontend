"use client";

import { useEffect, useState } from "react";
import {
  getApprovedDonations,
} from "../../services/donationService";
import {
  getApprovedRequests,
} from "../../services/requestService";
import {
  createDistribution,
  getAllDistributions,
} from "../../services/distributionService";

/* ================= TYPES ================= */

interface Donation {
  id: number;
  item_name: string;
  quantity: number;
}

interface Request {
  id: number;
  requester_name: string;
  item_name: string;
  quantity: number;
}

interface Distribution {
  id: number;
  distributed_quantity: number;
  distributed_by: number;
  donation_id: number;
  item_name: string;
  remaining_quantity: number;
  request_id: number;
  requester_name: string;
  requested_quantity: number;
  status: string;
}

/* ================= PAGE ================= */

export default function DistributionPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [requests, setRequests] = useState<Request[]>([]);
  const [distributions, setDistributions] = useState<Distribution[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const [formData, setFormData] = useState({
    donation_id: "",
    request_id: "",
    distributed_quantity: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [donationRes, requestRes, distributionRes] = await Promise.all([
        getApprovedDonations(),
        getApprovedRequests(),
        getAllDistributions(),
      ]);

      setDonations(donationRes.data);
      setRequests(requestRes.data);
      setDistributions(distributionRes.data);
    } catch (error) {
      showNotification('error', 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.donation_id || !formData.request_id || !formData.distributed_quantity) {
      showNotification('error', 'Please fill in all fields');
      return;
    }

    const quantity = parseInt(formData.distributed_quantity);
    if (isNaN(quantity) || quantity <= 0) {
      showNotification('error', 'Please enter a valid quantity');
      return;
    }

    const selectedDonation = donations.find(d => d.id === parseInt(formData.donation_id));
    if (selectedDonation && quantity > selectedDonation.quantity) {
      showNotification('error', `Cannot distribute more than available quantity (${selectedDonation.quantity})`);
      return;
    }

    setSubmitting(true);
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      await createDistribution({
        ...formData,
        distributed_quantity: quantity,
        distributed_by: user.id,
      });

      showNotification('success', 'Distribution completed successfully!');
      
      setFormData({
        donation_id: "",
        request_id: "",
        distributed_quantity: "",
      });

      await loadData();
    } catch (error) {
      showNotification('error', 'Failed to create distribution');
    } finally {
      setSubmitting(false);
    }
  };

  const getSelectedDonation = () => {
    return donations.find(d => d.id === parseInt(formData.donation_id));
  };

  const getSelectedRequest = () => {
    return requests.find(r => r.id === parseInt(formData.request_id));
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'partial': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Notification */}
        {notification && (
          <div className={`mb-4 p-4 rounded-lg shadow-lg flex items-center justify-between ${notification.type === 'success' ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'}`}>
            <div className="flex items-center">
              {notification.type === 'success' ? (
                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <span className={notification.type === 'success' ? 'text-green-800' : 'text-red-800'}>
                {notification.message}
              </span>
            </div>
            <button onClick={() => setNotification(null)} className="text-gray-400 hover:text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form Section */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
              <h1 className="text-2xl font-bold text-white flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Create New Distribution
              </h1>
              <p className="text-blue-100 text-sm mt-1">Match donations with requests</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Donation Select */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Donation
                </label>
                <div className="relative">
                  <select
                    className="w-full border border-gray-300 rounded-lg p-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                    value={formData.donation_id}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        donation_id: e.target.value,
                        distributed_quantity: "",
                      })
                    }
                    required
                  >
                    <option value="">Choose a donation...</option>
                    {donations.map((donation) => (
                      <option key={donation.id} value={donation.id}>
                        {donation.item_name} - Available: {donation.quantity}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {getSelectedDonation() && (
                  <p className="mt-1 text-sm text-green-600">
                    ✓ Available: {getSelectedDonation()?.quantity} units
                  </p>
                )}
              </div>

              {/* Request Select */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Request
                </label>
                <div className="relative">
                  <select
                    className="w-full border border-gray-300 rounded-lg p-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                    value={formData.request_id}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        request_id: e.target.value,
                      })
                    }
                    required
                  >
                    <option value="">Choose a request...</option>
                    {requests.map((request) => (
                      <option key={request.id} value={request.id}>
                        {request.requester_name} - {request.item_name} (Needs: {request.quantity})
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {getSelectedRequest() && (
                  <p className="mt-1 text-sm text-orange-600">
                    📦 Requested: {getSelectedRequest()?.quantity} units
                  </p>
                )}
              </div>

              {/* Quantity Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Distribution Quantity
                </label>
                <input
                  type="number"
                  placeholder="Enter quantity to distribute"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.distributed_quantity}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      distributed_quantity: e.target.value,
                    })
                  }
                  required
                  min="1"
                  max={getSelectedDonation()?.quantity}
                />
                {getSelectedDonation() && getSelectedRequest() && (
                  <p className="mt-1 text-xs text-gray-500">
                    Max available: {getSelectedDonation()?.quantity} | Requested: {getSelectedRequest()?.quantity}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {submitting ? (
                  <div className="flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </div>
                ) : (
                  'Distribute Now'
                )}
              </button>
            </form>
          </div>

          {/* Statistics Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-600">{donations.length}</div>
                  <div className="text-sm text-gray-600">Available Donations</div>
                </div>
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-orange-600">{requests.length}</div>
                  <div className="text-sm text-gray-600">Pending Requests</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 col-span-2">
                  <div className="text-2xl font-bold text-green-600">{distributions.length}</div>
                  <div className="text-sm text-gray-600">Total Distributions Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Distribution History Table */}
        <div className="mt-8 bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Distribution History
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center items-center p-12">
              <svg className="animate-spin h-8 w-8 text-blue-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requester</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Distributed</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requested</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remaining</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {distributions.map((d, index) => (
                    <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-900">{d.id}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{d.item_name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{d.requester_name}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-semibold">{d.distributed_quantity}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{d.requested_quantity}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{d.remaining_quantity}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(d.status)}`}>
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {distributions.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                        <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        No distributions found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}