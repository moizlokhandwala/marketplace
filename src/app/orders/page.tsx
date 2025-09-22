"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { getUserOrders, getOrderStatusColor, getOrderStatusIcon } from "@/lib/mock-user-data";
import { formatCurrency } from "@/lib/utils";

function OrdersContent() {
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Get user orders
  const allOrders = getUserOrders(user?.id || 'user-1');
  const filteredOrders = statusFilter === 'all' 
    ? allOrders 
    : allOrders.filter(order => order.status === statusFilter);

  const statusCounts = {
    all: allOrders.length,
    pending: allOrders.filter(o => o.status === 'pending').length,
    processing: allOrders.filter(o => o.status === 'processing').length,
    shipped: allOrders.filter(o => o.status === 'shipped').length,
    delivered: allOrders.filter(o => o.status === 'delivered').length,
    cancelled: allOrders.filter(o => o.status === 'cancelled').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
          <p className="text-gray-600">Track and manage your order history</p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'all', name: 'All Orders', count: statusCounts.all },
                { id: 'pending', name: 'Pending', count: statusCounts.pending },
                { id: 'processing', name: 'Processing', count: statusCounts.processing },
                { id: 'shipped', name: 'Shipped', count: statusCounts.shipped },
                { id: 'delivered', name: 'Delivered', count: statusCounts.delivered },
                { id: 'cancelled', name: 'Cancelled', count: statusCounts.cancelled },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    statusFilter === tab.id
                      ? 'border-yellow-500 text-yellow-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                  {tab.count > 0 && (
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      statusFilter === tab.id
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {statusFilter === 'all' ? 'No orders yet' : `No ${statusFilter} orders`}
            </h3>
            <p className="text-gray-600 mb-8">
              {statusFilter === 'all' 
                ? "Start shopping to see your orders here!" 
                : `You don't have any ${statusFilter} orders at the moment.`
              }
            </p>
            {statusFilter === 'all' && (
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-brand-gradient text-white px-8 py-3 rounded-xl font-medium hover:shadow-lg transition-all transform hover:scale-105"
              >
                Start Shopping
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                {/* Order Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      Order {order.orderNumber}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Placed on {order.createdAt.toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
                      <span>•</span>
                      <span className="font-medium text-gray-900">{formatCurrency(order.summary.total)}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full ${getOrderStatusColor(order.status)}`}>
                      <span>{getOrderStatusIcon(order.status)}</span>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    {order.trackingNumber && (
                      <p className="text-xs text-gray-500 mt-1">
                        Tracking: {order.trackingNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="w-16 h-16 relative rounded-lg overflow-hidden bg-gray-100">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <Link 
                          href={`/products/${item.productId}`}
                          className="font-medium text-gray-900 hover:text-yellow-600 transition-colors"
                        >
                          {item.name}
                        </Link>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm text-gray-500">{formatCurrency(item.price)} each</span>
                          {item.variant && (
                            <>
                              <span className="text-sm text-gray-500">•</span>
                              <span className="text-sm text-gray-500">
                                {item.variant.color && `${item.variant.color}`}
                                {item.variant.size && ` • ${item.variant.size}`}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">Sold by {item.seller.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    {order.status === 'delivered' && (
                      <button className="text-sm text-yellow-600 hover:text-yellow-700 font-medium">
                        Write Review
                      </button>
                    )}
                    {order.status === 'shipped' && order.trackingNumber && (
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        Track Package
                      </button>
                    )}
                    {(order.status === 'pending' || order.status === 'processing') && (
                      <button className="text-sm text-red-600 hover:text-red-700 font-medium">
                        Cancel Order
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/orders/${order.id}`}
                      className="text-sm text-gray-600 hover:text-gray-800 font-medium"
                    >
                      View Details
                    </Link>
                    <button className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
                      Reorder
                    </button>
                  </div>
                </div>

                {/* Delivery Info */}
                {order.estimatedDelivery && (
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0V6a2 2 0 012-2h4a2 2 0 012 2v1m-6 0h8m-8 0H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                      </svg>
                      <span className="text-sm font-medium text-blue-900">
                        {order.status === 'delivered' && order.actualDelivery
                          ? `Delivered on ${order.actualDelivery.toLocaleDateString()}`
                          : `Expected delivery: ${order.estimatedDelivery.toLocaleDateString()}`
                        }
                      </span>
                    </div>
                    {order.notes && (
                      <p className="text-sm text-blue-700 mt-1">{order.notes}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <ProtectedRoute redirectTo="/auth/login">
      <OrdersContent />
    </ProtectedRoute>
  );
}
