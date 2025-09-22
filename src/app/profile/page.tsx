"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { getUserProfile, getUserOrders, getUserAddresses, getOrderStatusColor, getOrderStatusIcon } from "@/lib/mock-user-data";
import { formatCurrency } from "@/lib/utils";

function ProfileContent() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Get user data
  const userProfile = getUserProfile(user?.id || 'user-1');
  const userOrders = getUserOrders(user?.id || 'user-1');
  const userAddresses = getUserAddresses(user?.id || 'user-1');
  
  const recentOrders = userOrders.slice(0, 3);

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Total Orders</h3>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-lg">📦</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">{userProfile?.stats.totalOrders || 0}</p>
          <p className="text-sm text-green-600">All time</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Total Spent</h3>
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-lg">💰</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">{formatCurrency(userProfile?.stats.totalSpent || 0)}</p>
          <p className="text-sm text-gray-500">Lifetime value</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Avg Order</h3>
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <span className="text-yellow-600 text-lg">📊</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">{formatCurrency(userProfile?.stats.averageOrderValue || 0)}</p>
          <p className="text-sm text-gray-500">Per order</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Member Since</h3>
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 text-lg">🎉</span>
            </div>
          </div>
          <p className="text-lg font-bold text-gray-900 mb-2">
            {userProfile?.stats.memberSince.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </p>
          <p className="text-sm text-gray-500">Join date</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Recent Orders</h3>
          <Link href="/profile?tab=orders" className="text-yellow-600 hover:text-yellow-700 font-medium">
            View All
          </Link>
        </div>
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 relative rounded-lg overflow-hidden">
                  <Image
                    src={order.items[0].image}
                    alt={order.items[0].name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{order.orderNumber}</p>
                  <p className="text-sm text-gray-500">
                    {order.items.length} item{order.items.length > 1 ? 's' : ''} • {order.createdAt.toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{formatCurrency(order.summary.total)}</p>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getOrderStatusColor(order.status)}`}>
                  {getOrderStatusIcon(order.status)} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Order History</h3>
      <div className="space-y-6">
        {userOrders.map((order) => (
          <div key={order.id} className="border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-gray-900">{order.orderNumber}</h4>
                <p className="text-sm text-gray-500">
                  Placed on {order.createdAt.toLocaleDateString()} • {order.items.length} item{order.items.length > 1 ? 's' : ''}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{formatCurrency(order.summary.total)}</p>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getOrderStatusColor(order.status)}`}>
                  {getOrderStatusIcon(order.status)} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-16 h-16 relative rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity} • {formatCurrency(item.price)} each</p>
                    {item.variant && (
                      <p className="text-xs text-gray-400">
                        {item.variant.color && `Color: ${item.variant.color}`}
                        {item.variant.size && ` • Size: ${item.variant.size}`}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            {order.trackingNumber && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-600">
                  Tracking: <span className="font-mono text-gray-900">{order.trackingNumber}</span>
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your account and view your activity</p>
        </div>
        
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', name: 'Overview', icon: '📊' },
                { id: 'orders', name: 'Orders', icon: '📦' },
                { id: 'profile', name: 'Profile', icon: '👤' },
                { id: 'addresses', name: 'Addresses', icon: '📍' },
                { id: 'settings', name: 'Settings', icon: '⚙️' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-yellow-500 text-yellow-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'orders' && renderOrders()}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Profile Information</h3>
            <p className="text-gray-600">Profile editing coming soon...</p>
          </div>
        )}
        {activeTab === 'addresses' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Saved Addresses</h3>
            <div className="space-y-4">
              {userAddresses.map((address) => (
                <div key={address.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{address.type.charAt(0).toUpperCase() + address.type.slice(1)} Address</h4>
                    {address.isDefault && (
                      <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-gray-700">
                    {address.firstName} {address.lastName}<br />
                    {address.address1}<br />
                    {address.address2 && `${address.address2}\n`}
                    {address.city}, {address.state} {address.zipCode}<br />
                    {address.country}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h3>
            <p className="text-gray-600">Settings panel coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute redirectTo="/auth/login">
      <ProfileContent />
    </ProtectedRoute>
  );
}
