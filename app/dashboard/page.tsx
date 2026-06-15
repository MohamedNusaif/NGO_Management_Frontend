"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboardService";
import { 
  Gift, 
  Clock, 
  Users, 
  AlertCircle, 
  TrendingUp, 
  TrendingDown,
  User,
  Mail,
  Shield,
  RefreshCw,
  Package,
  ClipboardList
} from "lucide-react";

interface DashboardStats {
  totalDonations: number;
  pendingDonations: number;
  totalRequests: number;
  pendingRequests: number;
}

interface User {
  name: string;
  email: string;
  role: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (error) {
      console.error("Failed to load dashboard stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const refreshStats = async () => {
    try {
      setRefreshing(true);
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (error) {
      console.error("Failed to refresh stats:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "admin":
        return "bg-purple-100 text-purple-800";
      case "manager":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const statCards = [
    {
      title: "Total Donations",
      value: stats?.totalDonations || 0,
      icon: Gift,
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      iconBg: "bg-blue-600/30",
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "Pending Donations",
      value: stats?.pendingDonations || 0,
      icon: Clock,
      color: "bg-gradient-to-br from-yellow-500 to-yellow-600",
      iconBg: "bg-yellow-600/30",
      trend: "+5%",
      trendUp: true,
    },
    {
      title: "Total Requests",
      value: stats?.totalRequests || 0,
      icon: ClipboardList,
      color: "bg-gradient-to-br from-green-500 to-green-600",
      iconBg: "bg-green-600/30",
      trend: "+8%",
      trendUp: true,
    },
    {
      title: "Pending Requests",
      value: stats?.pendingRequests || 0,
      icon: AlertCircle,
      color: "bg-gradient-to-br from-red-500 to-red-600",
      iconBg: "bg-red-600/30",
      trend: "-3%",
      trendUp: false,
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your donations today.</p>
            </div>
            <button
              onClick={refreshStats}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* User Profile Card */}
        {user && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
              <h2 className="text-white text-lg font-semibold">Profile Information</h2>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-6 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="text-lg font-semibold text-gray-900">{user.name}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-lg font-semibold text-gray-900">{user.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Role</p>
                    <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${card.iconBg}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-sm ${
                      card.trendUp ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {card.trendUp ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>{card.trend}</span>
                    </div>
                  </div>
                  <h3 className="text-gray-500 text-sm font-medium mb-1">{card.title}</h3>
                  <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                </div>
                <div className={`h-1 ${card.color}`}></div>
              </div>
            );
          })}
        </div>

       

        {/* Footer Note */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}