"use client"
import { Clock, Award, Users, ThumbsUp, Wrench, HeadphonesIcon } from "lucide-react"
const reasons = [
  {
    icon: <Award className="h-10 w-10 text-cyan-500" />,
    title: "14+ Years of Industry Experience",
    description: "We've been serving Noida and surrounding areas for over 14 years.",
  },
  {
    icon: <Users className="h-10 w-10 text-cyan-500" />,
    title: "9800+ Happy Customers",
    description: "Thousands of satisfied customers trust our services.",
  },
  {
    icon: <ThumbsUp className="h-10 w-10 text-cyan-500" />,
    title: "1000+ Wide Range of Models",
    description: "Choose from a variety of AC models to suit your needs.",
  },
  {
    icon: <Clock className="h-10 w-10 text-cyan-500" />,
    title: "Quick 24-Hour Delivery & Installation",
    description: "Get your AC delivered and installed within 24 hours.",
  },
  {
    icon: <Wrench className="h-10 w-10 text-cyan-500" />,
    title: "Reasonable and Transparent Pricing",
    description: "No hidden charges - what we quote is what you pay.",
  },
  {
    icon: <HeadphonesIcon className="h-10 w-10 text-cyan-500" />,
    title: "24/7 Customer Support",
    description: "Our support team is available round the clock to assist you.",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-50" id="why-choose-us">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003a5a] mb-4">Why AC on Hire Noida from Us?</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            When it comes to choosing an AC rental service, you must pick a provider you can trust for quality and
            reliability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-lg transition-all hover:shadow-xl">
              <div className="mb-4">{reason.icon}</div>
              <h3 className="text-xl font-bold text-[#003a5a] mb-3">{reason.title}</h3>
              <p className="text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-cyan-500 to-[#003a5a] rounded-lg p-8 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Benefits of Renting an AC in Noida, Uttar Pradesh</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="bg-white rounded-full p-1 mt-1">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M13.3334 4L6.00002 11.3333L2.66669 8"
                        stroke="#0891B2"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span>No large upfront investment required</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-white rounded-full p-1 mt-1">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M13.3334 4L6.00002 11.3333L2.66669 8"
                        stroke="#0891B2"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span>Free maintenance and service included</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-white rounded-full p-1 mt-1">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M13.3334 4L6.00002 11.3333L2.66669 8"
                        stroke="#0891B2"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span>Flexibility to upgrade to newer models</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-white rounded-full p-1 mt-1">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M13.3334 4L6.00002 11.3333L2.66669 8"
                        stroke="#0891B2"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span>Perfect for temporary housing or short-term needs</span>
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
  )
}

