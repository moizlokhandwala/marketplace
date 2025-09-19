import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    seller: [
      { href: "/seller/register", label: "Become a Delivery Man" },
      { href: "/help", label: "Help & Support" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
    ],
    company: [
      { href: "/about", label: "About Us" },
      { href: "/careers", label: "Careers" },
      { href: "/press", label: "Press" },
      { href: "/blog", label: "Blog" },
    ],
    customer: [
      { href: "/shipping", label: "Shipping Info" },
      { href: "/returns", label: "Returns" },
      { href: "/size-guide", label: "Size Guide" },
      { href: "/track-order", label: "Track Order" },
    ],
    social: [
      { href: "https://facebook.com", label: "Facebook", icon: "📘" },
      { href: "https://twitter.com", label: "Twitter", icon: "🐦" },
      { href: "https://instagram.com", label: "Instagram", icon: "📷" },
      { href: "https://linkedin.com", label: "LinkedIn", icon: "💼" },
    ],
  };

  return (
    <footer className="bg-gray-800 text-white py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-brand-gradient rounded-lg flex items-center justify-center">
                <div className="text-white text-xl">🛍️</div>
              </div>
              <div>
                <h3 className="text-xl font-bold">go shop</h3>
                <p className="text-sm text-gray-400">Your happy marketplace</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter to get latest updates and exclusive offers!
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg text-sm border border-gray-600 focus:border-yellow-500 focus:outline-none"
              />
              <button className="bg-brand-gradient px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all">
                Subscribe
              </button>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {footerLinks.social.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-lg">{social.icon}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Seller Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Become a Store Owner</h4>
            <ul className="space-y-2">
              {footerLinks.seller.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Customer Service</h4>
            <ul className="space-y-2">
              {footerLinks.customer.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact Us</h4>
            <div className="space-y-4">
              <div>
                <h5 className="font-medium mb-2">Send us Mail</h5>
                <p className="text-gray-400 text-sm">help@goshop.com</p>
                <p className="text-gray-400 text-sm">support@goshop.com</p>
              </div>
              
              <div>
                <h5 className="font-medium mb-2">Call Us</h5>
                <p className="text-gray-400 text-sm">+971 234 4556</p>
                <p className="text-gray-400 text-sm">+971 234 4557</p>
              </div>
              
              <div>
                <h5 className="font-medium mb-2">Visit Us</h5>
                <p className="text-gray-400 text-sm">
                  Suite 1A, 3F, 37, Amenity Center,<br />
                  Al Hamra, Ras Al Khaimah – UAE
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear} Go Shop Marketplace. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Project by One-Biz | Powered by Next.js
              </p>
            </div>
            
            {/* Payment Methods */}
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-sm mr-2">We Accept:</span>
              <div className="flex gap-2">
                {["💳", "🏦", "📱", "💰"].map((icon, index) => (
                  <div 
                    key={index}
                    className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center text-sm"
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Quick Links */}
            <div className="flex gap-4">
              {footerLinks.company.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* App Download Section */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="text-center">
            <h4 className="font-semibold mb-4">Download Our Mobile App</h4>
            <p className="text-gray-400 text-sm mb-4">
              Get the best shopping experience on your mobile device
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="#"
                className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
              >
                <span className="text-xl">📱</span>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Download on the</div>
                  <div className="text-sm font-medium">App Store</div>
                </div>
              </Link>
              <Link
                href="#"
                className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
              >
                <span className="text-xl">🤖</span>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Get it on</div>
                  <div className="text-sm font-medium">Google Play</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
