
export default function TrustBadges() {
  return (
    <div className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Trusted by Businesses Nationwide</h3>
          <p className="text-gray-600">Professional web development with verified credentials</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
          <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
            <i className="ri-shield-check-fill text-3xl text-green-600 mb-2"></i>
            <span className="text-sm font-semibold text-gray-900">SSL Secured</span>
            <span className="text-xs text-gray-600">256-bit Encryption</span>
          </div>
          
          <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
            <i className="ri-customer-service-2-fill text-3xl text-blue-600 mb-2"></i>
            <span className="text-sm font-semibold text-gray-900">24/7 Support</span>
            <span className="text-xs text-gray-600">Always Available</span>
          </div>
          
          <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
            <i className="ri-medal-fill text-3xl text-yellow-600 mb-2"></i>
            <span className="text-sm font-semibold text-gray-900">Certified Pro</span>
            <span className="text-xs text-gray-600">Industry Verified</span>
          </div>
          
          <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
            <i className="ri-money-dollar-circle-fill text-3xl text-green-600 mb-2"></i>
            <span className="text-sm font-semibold text-gray-900">Money Back</span>
            <span className="text-xs text-gray-600">Satisfaction Guarantee</span>
          </div>
          
          <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
            <i className="ri-time-fill text-3xl text-purple-600 mb-2"></i>
            <span className="text-sm font-semibold text-gray-900">Est. 2020</span>
            <span className="text-xs text-gray-600">4+ Years Experience</span>
          </div>
          
          <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center mb-2">
              <i className="ri-star-fill text-yellow-500 text-lg"></i>
              <i className="ri-star-fill text-yellow-500 text-lg"></i>
              <i className="ri-star-fill text-yellow-500 text-lg"></i>
              <i className="ri-star-fill text-yellow-500 text-lg"></i>
              <i className="ri-star-fill text-yellow-500 text-lg"></i>
            </div>
            <span className="text-sm font-semibold text-gray-900">5.0 Rating</span>
            <span className="text-xs text-gray-600">100+ Projects</span>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            <i className="ri-lock-line text-green-600 mr-1"></i>
            All client data is encrypted and protected. Licensed professional with full business insurance.
          </p>
        </div>
      </div>
    </div>
  );
}
