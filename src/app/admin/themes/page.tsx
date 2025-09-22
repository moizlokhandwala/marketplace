"use client";

import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { themeTemplates } from "@/lib/theme/templates";
import { ClientConfig, mockClientConfigs } from "@/lib/client-config";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

function ThemeAdminContent() {
  const { theme, setTheme, applyTheme, isLoading } = useTheme();
  const [selectedClient, setSelectedClient] = useState<ClientConfig | null>(mockClientConfigs[0]);
  const [activeTab, setActiveTab] = useState<'templates' | 'customize' | 'clients'>('templates');

  const handleApplyTemplate = async (templateId: string) => {
    await applyTheme(templateId);
  };

  const handleClientSelect = (client: ClientConfig) => {
    setSelectedClient(client);
    setTheme(client.theme);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Theme Management
          </h1>
          <p className="text-gray-600">
            Manage themes and branding for your white-label marketplace clients
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'templates', label: 'Theme Templates' },
              { id: 'customize', label: 'Customize Theme' },
              { id: 'clients', label: 'Client Themes' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Theme Templates Tab */}
        {activeTab === 'templates' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Pre-built Theme Templates
              </h2>
              <p className="text-gray-600 mb-6">
                Choose from our professionally designed theme templates for different industries.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {themeTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {/* Preview Image */}
                    <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-2 rounded-lg flex items-center justify-center"
                             style={{ backgroundColor: template.colors.primary[500] }}>
                          <span className="text-white text-2xl">🎨</span>
                        </div>
                        <p className="text-sm text-gray-500">Preview</p>
                      </div>
                    </div>

                    {/* Template Info */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{template.name}</h3>
                        <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
                          {template.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{template.description}</p>

                      {/* Color Palette */}
                      <div className="flex items-center gap-1 mb-4">
                        <div
                          className="w-6 h-6 rounded-full border border-gray-200"
                          style={{ backgroundColor: template.colors.primary[500] }}
                          title="Primary"
                        />
                        <div
                          className="w-6 h-6 rounded-full border border-gray-200"
                          style={{ backgroundColor: template.colors.secondary[500] }}
                          title="Secondary"
                        />
                        <div
                          className="w-6 h-6 rounded-full border border-gray-200"
                          style={{ backgroundColor: template.colors.accent[500] }}
                          title="Accent"
                        />
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApplyTemplate(template.id)}
                          disabled={isLoading}
                          className="flex-1 bg-primary-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors disabled:opacity-50"
                        >
                          {isLoading ? 'Applying...' : 'Apply Theme'}
                        </button>
                        {template.demoUrl && (
                          <a
                            href={template.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                          >
                            Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Customize Theme Tab */}
        {activeTab === 'customize' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Customize Current Theme
              </h2>
              <p className="text-gray-600 mb-6">
                Fine-tune colors, typography, and spacing for the selected theme.
              </p>

              {theme && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Color Customization */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Colors</h3>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Primary Color
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={theme.colors.primary[500]}
                            className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                            onChange={(e) => {
                              // Update theme colors
                              console.log('Color changed:', e.target.value);
                            }}
                          />
                          <span className="text-sm text-gray-600 font-mono">
                            {theme.colors.primary[500]}
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Secondary Color
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={theme.colors.secondary[500]}
                            className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                          />
                          <span className="text-sm text-gray-600 font-mono">
                            {theme.colors.secondary[500]}
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Accent Color
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={theme.colors.accent[500]}
                            className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                          />
                          <span className="text-sm text-gray-600 font-mono">
                            {theme.colors.accent[500]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Typography Customization */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Typography</h3>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Primary Font
                        </label>
                        <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                          <option value="Inter">Inter</option>
                          <option value="Roboto">Roboto</option>
                          <option value="Poppins">Poppins</option>
                          <option value="Playfair Display">Playfair Display</option>
                          <option value="Source Sans Pro">Source Sans Pro</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Font Size Scale
                        </label>
                        <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                          <option value="small">Small (0.9x)</option>
                          <option value="normal">Normal (1x)</option>
                          <option value="large">Large (1.1x)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Brand Information */}
                  <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Brand Information</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={theme.brand.company.name}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          placeholder="Your Company Name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Tagline
                        </label>
                        <input
                          type="text"
                          value={theme.brand.company.tagline}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          placeholder="Your company tagline"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          value={theme.brand.company.description}
                          rows={3}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          placeholder="Brief description of your marketplace"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 flex justify-end gap-3">
                <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Reset to Default
                </button>
                <button className="px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Client Themes Tab */}
        {activeTab === 'clients' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Client Themes</h2>
                  <p className="text-gray-600">Manage themes for individual clients</p>
                </div>
                <button className="bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors">
                  Add New Client
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockClientConfigs.map((client) => (
                  <div
                    key={client.id}
                    className={`border rounded-xl p-4 cursor-pointer transition-all ${
                      selectedClient?.id === client.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleClientSelect(client)}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold"
                        style={{ backgroundColor: client.theme.colors.primary[500] }}
                      >
                        {client.theme.brand.company.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {client.theme.brand.company.name}
                        </h3>
                        <p className="text-sm text-gray-500">{client.client.email}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Plan:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          client.subscription.plan === 'enterprise' ? 'bg-purple-100 text-purple-700' :
                          client.subscription.plan === 'professional' ? 'bg-blue-100 text-blue-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {client.subscription.plan}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          client.subscription.status === 'active' ? 'bg-green-100 text-green-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {client.subscription.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Domain:</span>
                        <span className="text-gray-900 font-mono text-xs">
                          {client.domain.customDomain || `${client.slug}.marketplace.com`}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1">
                        <div
                          className="w-4 h-4 rounded-full border border-gray-200"
                          style={{ backgroundColor: client.theme.colors.primary[500] }}
                        />
                        <div
                          className="w-4 h-4 rounded-full border border-gray-200"
                          style={{ backgroundColor: client.theme.colors.secondary[500] }}
                        />
                        <div
                          className="w-4 h-4 rounded-full border border-gray-200"
                          style={{ backgroundColor: client.theme.colors.accent[500] }}
                        />
                        <span className="ml-2 text-xs text-gray-500">Theme Colors</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ThemeAdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <ThemeAdminContent />
    </ProtectedRoute>
  );
}
