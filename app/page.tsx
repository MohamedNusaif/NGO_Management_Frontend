import Link from "next/link";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
              Help Poor People With Reusable Items
            </h1>
            <p className="text-lg lg:text-xl mb-8 text-green-100">
              Donate clothes and products to help needy people. 
              NGOs can manage collection and distribution efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/donor"
                className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Donate Now
              </Link>
              <Link
                href="/request"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-700 transition-all duration-300"
              >
                Request Support
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-white py-12 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">10,000+</div>
              <div className="text-gray-600">People Helped</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-gray-600">Partner NGOs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">100+</div>
              <div className="text-gray-600">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">25,000+</div>
              <div className="text-gray-600">Items Donated</div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
    <div className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12">
      How It Works
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* Step 1 */}
      <div className="text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl font-bold text-green-600">1</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">Donor or Requestor</h3>
        <p className="text-gray-600">Fill and submit the application form</p>
      </div>
      
      {/* Step 2 */}
      <div className="text-center">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl font-bold text-blue-600">2</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">NGO Admin</h3>
        <p className="text-gray-600">Login and manage all requests</p>
      </div>
      
      {/* Step 3 */}
      <div className="text-center">
        <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl font-bold text-purple-600">3</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">Collect & Distribute</h3>
        <p className="text-gray-600">NGO collects from donors and distributes to requestors</p>
      </div>
      
    </div>
  </div>
</div>

      {/* What You Can Donate Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12">
            What You Can Donate
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 hover:shadow-lg transition-shadow rounded-lg">
              <div className="text-4xl mb-3">👕</div>
              <h3 className="font-semibold text-gray-800">Clothes</h3>
              <p className="text-sm text-gray-500">New or gently used</p>
            </div>
            <div className="text-center p-4 hover:shadow-lg transition-shadow rounded-lg">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="font-semibold text-gray-800">Books</h3>
              <p className="text-sm text-gray-500">Educational materials</p>
            </div>
            <div className="text-center p-4 hover:shadow-lg transition-shadow rounded-lg">
              <div className="text-4xl mb-3">🍲</div>
              <h3 className="font-semibold text-gray-800">Food</h3>
              <p className="text-sm text-gray-500">Non-perishable items</p>
            </div>
            <div className="text-center p-4 hover:shadow-lg transition-shadow rounded-lg">
              <div className="text-4xl mb-3">🛏️</div>
              <h3 className="font-semibold text-gray-800">Furniture</h3>
              <p className="text-sm text-gray-500">Household items</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12">
            What People Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 mb-4">
                "This platform made it so easy to donate our old clothes. The process was smooth and transparent."
              </p>
              <div className="font-semibold text-gray-800">— Sarah Johnson</div>
              <div className="text-sm text-gray-500">Donor</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 mb-4">
                "As an NGO partner, we've been able to reach more people and distribute resources efficiently."
              </p>
              <div className="font-semibold text-gray-800">— Michael Chen</div>
              <div className="text-sm text-gray-500">NGO Coordinator</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 mb-4">
                "Received timely help when we needed it most. Grateful for this initiative."
              </p>
              <div className="font-semibold text-gray-800">— Maria Garcia</div>
              <div className="text-sm text-gray-500">Beneficiary</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg mb-8 text-green-100">
            Join thousands of others who are helping create a better world
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donor"
              className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg"
            >
              Start Donating
            </Link>
            <Link
              href="/login"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-700 transition-all duration-300"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}