"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "What types of ACs do you offer for rent?",
    answer:
      "We offer a variety of AC types including Split ACs, Window ACs, Tower/Standing ACs, and Portable ACs to suit different needs and spaces.",
  },
  {
    question: "What is the minimum rental period?",
    answer:
      "Our minimum rental period is 3 months. We also offer seasonal packages for the entire summer at discounted rates.",
  },
  {
    question: "Do you provide installation and maintenance?",
    answer:
      "Yes, we provide free installation and maintenance services throughout the rental period. Our technicians are available 24/7 for any issues.",
  },
  {
    question: "How much does it cost to rent an AC?",
    answer:
      "Our rental prices start from ₹7,499 for the entire summer season. The exact cost depends on the AC type, tonnage, and rental duration. We offer transparent pricing with no hidden charges.",
  },
  {
    question: "What areas do you cover in Noida?",
    answer:
      "We cover all sectors of Noida, Greater Noida, Ghaziabad, and surrounding areas including Indirapuram, Delhi, Gurgaon, and Faridabad.",
  },
  {
    question: "Is there a security deposit?",
    answer:
      "Yes, we require a refundable security deposit which varies based on the AC model. The deposit is fully refunded when you return the AC in good condition.",
  },
  {
    question: "How quickly can you deliver and install the AC?",
    answer:
      "We offer same-day or next-day delivery and installation services. In most cases, we can deliver within 24 hours of booking confirmation.",
  },
  {
    question: "What happens if the AC breaks down?",
    answer:
      "If the AC breaks down during the rental period, we provide free repair services. If the issue cannot be resolved, we'll replace the unit at no extra cost.",
  },
]

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="py-16 bg-gray-50" id="faq">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003a5a] mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our AC rental services.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full p-6 text-left"
                >
                  <h3 className="text-lg font-medium text-[#003a5a]">{faq.question}</h3>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 text-cyan-500 transition-transform",
                      activeIndex === index && "transform rotate-180",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "px-6 overflow-hidden transition-all duration-300 ease-in-out",
                    activeIndex === index ? "max-h-96 pb-6" : "max-h-0",
                  )}
                >
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Still have questions? Feel free to contact us.</p>
            <a
              href="tel:8607539556"
              className="bg-cyan-500 text-white px-8 py-3 rounded-full font-medium hover:bg-cyan-600 transition-colors inline-block"
            >
              Call Now: 8607539556
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

