import { UserOrder, Address, UserProfile } from "@/types/user";

// Mock user addresses
export const mockAddresses: Address[] = [
  {
    id: "addr-1",
    userId: "user-1",
    type: "home",
    firstName: "John",
    lastName: "Doe",
    address1: "123 Sheikh Zayed Road",
    address2: "Apt 4B",
    city: "Dubai",
    state: "Dubai",
    zipCode: "12345",
    country: "UAE",
    phone: "+971-50-123-4567",
    isDefault: true,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "addr-2",
    userId: "user-1",
    type: "work",
    firstName: "John",
    lastName: "Doe",
    company: "Tech Solutions LLC",
    address1: "456 Business Bay",
    city: "Dubai",
    state: "Dubai",
    zipCode: "54321",
    country: "UAE",
    phone: "+971-4-123-4567",
    isDefault: false,
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
  },
];

// Mock user orders
export const mockOrders: UserOrder[] = [
  {
    id: "order-1",
    orderNumber: "GO-123456",
    userId: "user-1",
    status: "delivered",
    items: [
      {
        id: "item-1",
        productId: "prod-1",
        name: "Wireless Bluetooth Headphones",
        price: 199.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
        seller: {
          id: "user-2",
          name: "Jane Smith",
        },
      },
      {
        id: "item-2",
        productId: "prod-2",
        name: "Smart Watch Series 5",
        price: 299.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
        variant: {
          color: "Black",
          size: "42mm",
        },
        seller: {
          id: "user-2",
          name: "Jane Smith",
        },
      },
    ],
    shippingAddress: mockAddresses[0],
    billingAddress: mockAddresses[0],
    paymentMethod: {
      type: "card",
      last4: "4242",
      brand: "visa",
    },
    summary: {
      subtotal: 499.98,
      shipping: 0,
      tax: 40.00,
      discount: 0,
      total: 539.98,
      itemCount: 2,
    },
    trackingNumber: "AR123456789AE",
    estimatedDelivery: new Date("2024-01-25"),
    actualDelivery: new Date("2024-01-24"),
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-24"),
    notes: "Delivered to front door",
  },
  {
    id: "order-2",
    orderNumber: "GO-789012",
    userId: "user-1",
    status: "shipped",
    items: [
      {
        id: "item-3",
        productId: "prod-3",
        name: "Premium Coffee Maker",
        price: 149.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop",
        seller: {
          id: "user-2",
          name: "Jane Smith",
        },
      },
    ],
    shippingAddress: mockAddresses[0],
    billingAddress: mockAddresses[0],
    paymentMethod: {
      type: "card",
      last4: "4242",
      brand: "visa",
    },
    summary: {
      subtotal: 149.99,
      shipping: 5.99,
      tax: 12.00,
      discount: 0,
      total: 167.98,
      itemCount: 1,
    },
    trackingNumber: "AR987654321AE",
    estimatedDelivery: new Date("2024-02-05"),
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-02"),
  },
  {
    id: "order-3",
    orderNumber: "GO-345678",
    userId: "user-1",
    status: "processing",
    items: [
      {
        id: "item-4",
        productId: "prod-4",
        name: "Wireless Gaming Mouse",
        price: 79.99,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop",
        variant: {
          color: "RGB",
        },
        seller: {
          id: "user-2",
          name: "Jane Smith",
        },
      },
    ],
    shippingAddress: mockAddresses[1],
    billingAddress: mockAddresses[0],
    paymentMethod: {
      type: "card",
      last4: "4242",
      brand: "visa",
    },
    summary: {
      subtotal: 159.98,
      shipping: 0,
      tax: 12.80,
      discount: 0,
      total: 172.78,
      itemCount: 2,
    },
    estimatedDelivery: new Date("2024-02-10"),
    createdAt: new Date("2024-02-05"),
    updatedAt: new Date("2024-02-05"),
  },
];

// Enhanced user profiles with stats
export const mockUserProfiles: UserProfile[] = [
  {
    id: "user-1",
    email: "john.doe@example.com",
    name: "John Doe",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    phone: "+971-50-123-4567",
    dateOfBirth: "1990-05-15",
    gender: "male",
    role: "buyer",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-02-05"),
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      marketingEmails: true,
      language: "en",
      currency: "AED",
      theme: "light",
    },
    stats: {
      totalOrders: 3,
      totalSpent: 880.74,
      averageOrderValue: 293.58,
      favoriteCategories: ["electronics", "home"],
      memberSince: new Date("2024-01-15"),
      lastOrderDate: new Date("2024-02-05"),
    },
  },
];

// Helper functions
export const getUserOrders = (userId: string): UserOrder[] => {
  return mockOrders.filter(order => order.userId === userId);
};

export const getUserAddresses = (userId: string): Address[] => {
  return mockAddresses.filter(address => address.userId === userId);
};

export const getUserProfile = (userId: string): UserProfile | undefined => {
  return mockUserProfiles.find(profile => profile.id === userId);
};

export const getOrderById = (orderId: string): UserOrder | undefined => {
  return mockOrders.find(order => order.id === orderId);
};

export const getAddressById = (addressId: string): Address | undefined => {
  return mockAddresses.find(address => address.id === addressId);
};

// Order status helpers
export const getOrderStatusColor = (status: UserOrder['status']): string => {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    processing: 'bg-purple-100 text-purple-800',
    shipped: 'bg-indigo-100 text-indigo-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    returned: 'bg-gray-100 text-gray-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const getOrderStatusIcon = (status: UserOrder['status']): string => {
  const icons = {
    pending: '⏳',
    confirmed: '✅',
    processing: '⚙️',
    shipped: '🚚',
    delivered: '📦',
    cancelled: '❌',
    returned: '↩️',
  };
  return icons[status] || '📋';
};
