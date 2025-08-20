import Image from "next/image"
import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function SplitACPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#f0f8f8] py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#003a5a] mb-6">Split AC on Rent in Noida</h1>
              <p className="text-gray-600 text-lg mb-8">
                Enjoy efficient cooling with our premium split AC rental services. Perfect for homes, offices, and
                commercial spaces in Noida and surrounding areas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="bg-cyan-500 text-white px-8 py-4 rounded-full font-medium hover:bg-cyan-600 transition-colors text-center"
                >
                  Book Now
                </Link>
                <Link
                  href="tel:8607539556"
                  className="border-2 border-[#003a5a] text-[#003a5a] px-8 py-4 rounded-full font-medium hover:bg-[#003a5a] hover:text-white transition-colors text-center"
                >
                  Call Us: 8607539556
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Split AC on Rent"
                width={600}
                height={500}
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-cyan-500 text-white p-4 rounded-lg shadow-lg">
                <p className="text-lg font-bold">Starting at ₹7,499</p>
                <p className="text-sm">for the entire summer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003a5a] mb-4">Why Choose Our Split AC Rental Service?</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We provide top-quality split ACs with excellent features and benefits.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <div className="bg-cyan-500 text-white p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v8"></path>
                  <path d="m4.93 10.93 1.41 1.41"></path>
                  <path d="M2 18h2"></path>
                  <path d="M20 18h2"></path>
                  <path d="m19.07 10.93-1.41 1.41"></path>
                  <path d="M22 22H2"></path>
                  <path d="M16 6 8 14"></path>
                  <path d="m8 6 8 8"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#003a5a] mb-3">Energy Efficient</h3>
              <p className="text-gray-600">
                Our split ACs are energy-efficient, helping you save on electricity bills while staying cool.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <div className="bg-cyan-500 text-white p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0"></path>
                  <path d="M12 6v6l4 2"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#003a5a] mb-3">Quick Installation</h3>
              <p className="text-gray-600">
                Our expert technicians ensure quick and professional installation within 24 hours.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <div className="bg-cyan-500 text-white p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#003a5a] mb-3">Free Maintenance</h3>
              <p className="text-gray-600">
                Enjoy hassle-free cooling with our free maintenance and service throughout the rental period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003a5a] mb-4">Our Split AC Rental Packages</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Choose the perfect rental package that suits your needs and budget.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-[#003a5a] text-white p-6 text-center">
                <h3 className="text-2xl font-bold">Monthly Package</h3>
                <p className="text-sm opacity-75">Perfect for short-term needs</p>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <p className="text-gray-500 text-sm">Starting from</p>
                  <p className="text-4xl font-bold text-[#003a5a]">
                    ₹3,499<span className="text-lg text-gray-500">/month</span>
                  </p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">1.0 Ton / 1.5 Ton Split AC</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Free Installation & Uninstallation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Free Maintenance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">24/7 Customer Support</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="block w-full bg-cyan-500 text-white text-center py-3 rounded-lg font-medium hover:bg-cyan-600 transition-colors"
                >
                  Book Now
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden transform scale-105 z-10 border-2 border-cyan-500">
              <div className="bg-cyan-500 text-white p-6 text-center relative">
                <div className="absolute top-0 right-0 bg-[#003a5a] text-white text-xs font-bold px-3 py-1 transform translate-x-2 -translate-y-2">
                  POPULAR
                </div>
                <h3 className="text-2xl font-bold">Seasonal Package</h3>
                <p className="text-sm opacity-75">Best value for summer</p>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <p className="text-gray-500 text-sm">Starting from</p>
                  <p className="text-4xl font-bold text-[#003a5a]">
                    ₹7,499<span className="text-lg text-gray-500">/season</span>
                  </p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">1.0 Ton / 1.5 Ton Split AC</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Free Installation & Uninstallation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Free Maintenance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">24/7 Customer Support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Priority Service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Discounted Rate</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="block w-full bg-cyan-500 text-white text-center py-3 rounded-lg font-medium hover:bg-cyan-600 transition-colors"
                >
                  Book Now
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-[#003a5a] text-white p-6 text-center">
                <h3 className="text-2xl font-bold">Annual Package</h3>
                <p className="text-sm opacity-75">For year-round comfort</p>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <p className="text-gray-500 text-sm">Starting from</p>
                  <p className="text-4xl font-bold text-[#003a5a]">
                    ₹12,999<span className="text-lg text-gray-500">/year</span>
                  </p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">1.0 Ton / 1.5 Ton Split AC</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Free Installation & Uninstallation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Free Maintenance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">24/7 Customer Support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Priority Service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-500 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Quarterly Servicing</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="block w-full bg-cyan-500 text-white text-center py-3 rounded-lg font-medium hover:bg-cyan-600 transition-colors"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-cyan-500 to-[#003a5a] rounded-lg p-8 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Ready to Beat the Heat?</h3>
                <p className="mb-6">
                  Don't wait until the summer heat becomes unbearable. Rent a split AC today and enjoy cool comfort
                  throughout the season.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="bg-white text-cyan-500 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors text-center"
                  >
                    Book Now
                  </Link>
                  <Link
                    href="tel:8607539556"
                    className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-colors text-center"
                  >
                    Call Us: 8607539556
                  </Link>
                </div>
              </div>
              <div className="hidden md:block">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="Split AC Installation"
                  width={400}
                  height={300}
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003a5a] mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about our split AC rental services.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h3 className="text-lg font-medium text-[#003a5a] mb-2">
                    What is the minimum rental period for split ACs?
                  </h3>
                  <p className="text-gray-600">
                    Our minimum rental period for split ACs is 3 months. However, we recommend our seasonal package for
                    the best value during summer months.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h3 className="text-lg font-medium text-[#003a5a] mb-2">
                    Do you provide installation and maintenance?
                  </h3>
                  <p className="text-gray-600">
                    Yes, we provide free installation and maintenance services throughout the rental period. Our
                    technicians are available 24/7 for any issues.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h3 className="text-lg font-medium text-[#003a5a] mb-2">What happens if the AC breaks down?</h3>
                  <p className="text-gray-600">
                    If the AC breaks down during the rental period, we provide free repair services. If the issue cannot
                    be resolved, we'll replace the unit at no extra cost.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h3 className="text-lg font-medium text-[#003a5a] mb-2">Is there a security deposit?</h3>
                  <p className="text-gray-600">
                    Yes, we require a refundable security deposit which varies based on the AC model. The deposit is
                    fully refunded when you return the AC in good condition.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

