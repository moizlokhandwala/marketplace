"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { getOrderById, getOrderStatusColor, getOrderStatusIcon } from "@/lib/mock-user-data";
import { formatCurrency } from "@/lib/utils";
import { notFound } from "next/navigation";

interface OrderDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

function OrderDetailsContent({ params }: OrderDetailsProps) {
  const { user } = useAuth();
  const { id } = use(params);
  
  // Get order data
  const order = getOrderById(id);
  
  if (!order) {
    notFound();
  }

  // Check if user owns this order
  if (order.userId !== (user?.id || 'user-1')) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link
              href="/orders"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Order {order.orderNumber}</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full ${getOrderStatusColor(order.status)}`}>
              <span>{getOrderStatusIcon(order.status)}</span>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-600">Placed on {order.createdAt.toLocaleDateString()}</span>
            <span className="text-gray-500">•</span>
            <span className="font-semibold text-gray-900">{formatCurrency(order.summary.total)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Items</h2>
              <div className="space-y-6">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-start gap-4 pb-6 border-b border-gray-100 last:border-b-0 last:pb-0">
                    <div className="w-20 h-20 relative rounded-lg overflow-hidden bg-gray-100">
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
                        className="font-semibold text-gray-900 hover:text-yellow-600 transition-colors block mb-2"
                      >
                        {item.name}
                      </Link>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-600">Sold by {item.seller.name}</p>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                        <p className="text-sm text-gray-600">Price: {formatCurrency(item.price)} each</p>
                        {item.variant && (
                          <div className="flex items-center gap-2">
                            {item.variant.color && (
                              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                Color: {item.variant.color}
                              </span>
                            )}
                            {item.variant.size && (
                              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                Size: {item.variant.size}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900 text-lg">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Shipping Address</h2>
              <div className="text-gray-700">
                <p className="font-medium">{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                {order.shippingAddress.company && <p>{order.shippingAddress.company}</p>}
                <p>{order.shippingAddress.address1}</p>
                {order.shippingAddress.address2 && <p>{order.shippingAddress.address2}</p>}
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                <p>{order.shippingAddress.country}</p>
                {order.shippingAddress.phone && <p>Phone: {order.shippingAddress.phone}</p>}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Method</h2>
              <div className="flex items-center gap-3">
                <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {order.paymentMethod.brand?.toUpperCase() || 'CARD'}
                  </span>
                </div>
                <span className="text-gray-700">
                  **** **** **** {order.paymentMethod.last4}
                </span>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Subtotal ({order.summary.itemCount} items)</span>
                  <span className="font-medium">{formatCurrency(order.summary.subtotal)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {order.summary.shipping === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      formatCurrency(order.summary.shipping)
                    )}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">{formatCurrency(order.summary.tax)}</span>
                </div>
                
                {order.summary.discount > 0 && (
                  <div className="flex items-center justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-medium">-{formatCurrency(order.summary.discount)}</span>
                  </div>
                )}
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-gray-900">{formatCurrency(order.summary.total)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Info */}
            {order.trackingNumber && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Tracking Information</h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Tracking Number</p>
                    <p className="font-mono text-gray-900 bg-gray-50 px-3 py-2 rounded border">
                      {order.trackingNumber}
                    </p>
                  </div>
                  {order.estimatedDelivery && (
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        {order.status === 'delivered' ? 'Delivered On' : 'Expected Delivery'}
                      </p>
                      <p className="font-medium text-gray-900">
                        {order.status === 'delivered' && order.actualDelivery
                          ? order.actualDelivery.toLocaleDateString()
                          : order.estimatedDelivery.toLocaleDateString()
                        }
                      </p>
                    </div>
                  )}
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Track Package
                  </button>
                </div>
              </div>
            )}

            {/* Order Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions</h2>
              <div className="space-y-3">
                {order.status === 'delivered' && (
                  <button className="w-full bg-yellow-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-yellow-600 transition-colors">
                    Write Review
                  </button>
                )}
                {(order.status === 'pending' || order.status === 'processing') && (
                  <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors">
                    Cancel Order
                  </button>
                )}
                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Reorder Items
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Download Invoice
                </button>
                <Link
                  href="/support"
                  className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors text-center block"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderDetailsPage({ params }: OrderDetailsProps) {
  return (
    <ProtectedRoute redirectTo="/auth/login">
      <OrderDetailsContent params={params} />
    </ProtectedRoute>
  );
}
