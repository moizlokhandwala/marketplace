"use client";

import { useAuth } from "@/contexts/AuthContext";
import { tokenStorage } from "@/lib/jwt";
import { useEffect, useState } from "react";

export default function AuthDebugPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [tokenInfo, setTokenInfo] = useState<any>(null);

  useEffect(() => {
    // Get token info from localStorage
    const token = tokenStorage.getToken();
    const userData = tokenStorage.getUserFromToken();
    const isAuth = tokenStorage.isAuthenticated();
    
    setTokenInfo({
      hasToken: !!token,
      token: token ? token.substring(0, 50) + '...' : null,
      userData,
      isAuthFromStorage: isAuth,
      localStorage: {
        auth_token: localStorage.getItem('auth_token'),
        refresh_token: localStorage.getItem('refresh_token'),
      },
      cookies: document.cookie,
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Authentication Debug</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Auth Context State */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Auth Context State</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">isLoading:</span>
                <span className={`font-medium ${isLoading ? 'text-yellow-600' : 'text-green-600'}`}>
                  {isLoading.toString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">isAuthenticated:</span>
                <span className={`font-medium ${isAuthenticated ? 'text-green-600' : 'text-red-600'}`}>
                  {isAuthenticated.toString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">user:</span>
                <span className={`font-medium ${user ? 'text-green-600' : 'text-red-600'}`}>
                  {user ? 'Present' : 'null'}
                </span>
              </div>
              {user && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">User Data:</h3>
                  <pre className="text-xs text-gray-700 overflow-auto">
                    {JSON.stringify(user, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* Token Storage State */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Token Storage State</h2>
            {tokenInfo && (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">hasToken:</span>
                  <span className={`font-medium ${tokenInfo.hasToken ? 'text-green-600' : 'text-red-600'}`}>
                    {tokenInfo.hasToken.toString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">isAuthFromStorage:</span>
                  <span className={`font-medium ${tokenInfo.isAuthFromStorage ? 'text-green-600' : 'text-red-600'}`}>
                    {tokenInfo.isAuthFromStorage.toString()}
                  </span>
                </div>
                {tokenInfo.token && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2">Token (truncated):</h3>
                    <p className="text-xs text-gray-700 font-mono break-all">
                      {tokenInfo.token}
                    </p>
                  </div>
                )}
                {tokenInfo.userData && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2">Token User Data:</h3>
                    <pre className="text-xs text-gray-700 overflow-auto">
                      {JSON.stringify(tokenInfo.userData, null, 2)}
                    </pre>
                  </div>
                )}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">LocalStorage:</h3>
                  <pre className="text-xs text-gray-700 overflow-auto">
                    {JSON.stringify(tokenInfo.localStorage, null, 2)}
                  </pre>
                </div>
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">Cookies:</h3>
                  <p className="text-xs text-gray-700 break-all">
                    {tokenInfo.cookies || 'No cookies'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Debug Actions</h2>
          <div className="flex gap-4">
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Reload Page
            </button>
            <button
              onClick={() => {
                tokenStorage.removeToken();
                window.location.reload();
              }}
              className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Clear Auth & Reload
            </button>
            <button
              onClick={() => {
                // Manually set a test token
                const testToken = tokenStorage.getToken();
                if (testToken) {
                  console.log('Current token:', testToken);
                  const userData = tokenStorage.getUserFromToken();
                  console.log('User data from token:', userData);
                }
              }}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Log Token Info
            </button>
          </div>
        </div>

        {/* Quick Login */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Login (For Testing)</h2>
          <p className="text-gray-600 mb-4">Use these credentials to test login:</p>
          <div className="space-y-2 text-sm">
            <p><strong>Email:</strong> john@example.com</p>
            <p><strong>Password:</strong> password123</p>
          </div>
          <div className="mt-4">
            <a
              href="/auth/login"
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-yellow-600 transition-colors inline-block"
            >
              Go to Login Page
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
