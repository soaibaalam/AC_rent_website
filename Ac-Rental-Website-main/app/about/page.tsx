import Image from "next/image"
import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#f0f8f8] py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-[#003a5a] mb-6">About Us</h1>
            <p className="text-gray-600 text-lg mb-8">
              Learn more about AC on Rent in Noida - your trusted partner for air conditioning rental services for over
              14 years.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/placeholder.svg?height=500&width=600"
                  alt="Our AC rental service team"
                  width={600}
                  height={500}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-lg shadow-lg">
                <p className="text-3xl font-bold text-cyan-500">14+</p>
                <p className="text-gray-700">Years in Noida</p>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-[#003a5a]">Our Story</h2>
              <p className="text-gray-600">
                Founded in 2010, AC on Rent in Noida started with a simple mission: to provide affordable cooling
                solutions to residents and businesses in Noida during the scorching summer months.
              </p>
              <p className="text-gray-600">
                What began as a small operation with just a handful of AC units has now grown into one of the most
                trusted AC rental services in the Delhi NCR region, with thousands of satisfied customers and a wide
                range of air conditioning solutions.
              </p>
              <p className="text-gray-600">
                Our founder, Mr. Rajesh Kumar, identified a gap in the market for quality AC rental services and
                established the company with a focus on customer satisfaction, reliability, and transparent pricing.
              </p>
              <div className="pt-4">
                <Link
                  href="/contact"
                  className="bg-cyan-500 text-white px-8 py-3 rounded-full font-medium hover:bg-cyan-600 transition-colors inline-block"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003a5a] mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and help us deliver exceptional service to our customers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="bg-cyan-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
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
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#003a5a] mb-3">Quality</h3>
              <p className="text-gray-600">
                We provide only the best quality air conditioners from trusted brands, ensuring efficient cooling and
                reliability throughout the rental period.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="bg-cyan-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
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
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#003a5a] mb-3">Trust</h3>
              <p className="text-gray-600">
                We build long-term relationships with our customers based on trust, transparency, and honest business
                practices.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="bg-cyan-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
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
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#003a5a] mb-3">Customer Service</h3>
              <p className="text-gray-600">
                We are committed to providing exceptional customer service, from the initial inquiry to installation,
                maintenance, and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Achievements Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003a5a] mb-4">Our Achievements</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Over the years, we have achieved significant milestones that reflect our commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-cyan-500 mb-2">14+</div>
              <p className="text-gray-700 font-medium">Years of Experience</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-cyan-500 mb-2">9800+</div>
              <p className="text-gray-700 font-medium">Happy Customers</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-cyan-500 mb-2">1000+</div>
              <p className="text-gray-700 font-medium">AC Models</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-cyan-500 mb-2">50+</div>
              <p className="text-gray-700 font-medium">Service Areas</p>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-r from-cyan-500 to-[#003a5a] rounded-lg p-8 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span>14+ years of industry experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span>Wide range of AC models to choose from</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span>Quick 24-hour delivery and installation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span>Free maintenance and service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span>Transparent pricing with no hidden charges</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span>24/7 customer support</span>
                  </li>
                </ul>
              </div>
              <div className="hidden md:block relative h-64">
                <div className="absolute inset-0 bg-white/10 rounded-lg backdrop-blur-sm"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                  <p className="text-4xl font-bold mb-2">Starting at</p>
                  <p className="text-6xl font-bold mb-2">₹7,499</p>
                  <p className="text-xl">for the entire summer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003a5a] mb-4">Our Team</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Meet the dedicated professionals who make our service exceptional.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Team Member" fill className="object-cover" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-[#003a5a] mb-1">Rajesh Kumar</h3>
                <p className="text-cyan-500 font-medium mb-4">Founder & CEO</p>
                <p className="text-gray-600">
                  With over 20 years of experience in the HVAC industry, Rajesh leads our team with vision and
                  expertise.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Team Member" fill className="object-cover" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-[#003a5a] mb-1">Priya Sharma</h3>
                <p className="text-cyan-500 font-medium mb-4">Operations Manager</p>
                <p className="text-gray-600">
                  Priya ensures smooth operations and coordinates our service team to deliver prompt and efficient
                  service.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Team Member" fill className="object-cover" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-[#003a5a] mb-1">Amit Patel</h3>
                <p className="text-cyan-500 font-medium mb-4">Technical Head</p>
                <p className="text-gray-600">
                  Amit leads our technical team, ensuring all AC units are properly maintained and installed to the
                  highest standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-[#003a5a] rounded-lg p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience Our Service?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Join thousands of satisfied customers who trust us for their cooling needs. Rent an AC today and stay cool
              all summer long.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-cyan-500 text-white px-8 py-3 rounded-full font-medium hover:bg-cyan-600 transition-colors inline-block"
              >
                Contact Us
              </Link>
              <Link
                href="tel:8607539556"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-colors inline-block"
              >
                Call Us: 8607539556
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

