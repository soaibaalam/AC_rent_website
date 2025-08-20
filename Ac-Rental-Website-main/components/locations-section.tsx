"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const locations = {
  noida: [
    "Sector 74",
    "Sector 110",
    "Sector 12",
    "Sector 134",
    "Sector 18",
    "Sector 22",
    "Sector 37",
    "Sector 41",
    "Sector 44",
    "Sector 45",
    "Sector 51",
    "Sector 52",
    "Sector 73",
    "Sector 75",
    "Sector 100",
    "Sector 104",
    "Sector 28",
    "Sector 34",
    "Sector 36",
    "Sector 47",
    "Sector 48",
    "Sector 61",
    "Sector 10",
    "Sector 55",
    "Sector 56",
    "Sector 50",
    "Sector 78",
    "Sector 137",
    "Sector 149",
  ],
  greaterNoida: [
    "Sector 137",
    "Gaur City Noida Extension",
    "Sector 120",
    "Sector 15",
    "Sector 19",
    "Sector 78",
    "Sector 62",
    "Sector 49",
    "Sector 50",
    "Sector 71",
    "Sector 82",
    "Noida Extension",
    "Sector 18",
    "Sector 19",
    "Gaur City 2",
    "Gaur City 1",
    "Sector 119",
    "Sector 120",
    "Sector 135",
    "Sector 16B",
    "Sector 16C",
  ],
  ghaziabad: ["Indirapuram", "Vaishali", "Vasundhara", "Kaushambi", "Raj Nagar Extension"],
}

export default function LocationsSection() {
  const [activeTab, setActiveTab] = useState("noida")

  return (
    <section className="py-16 bg-gray-50" id="locations">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003a5a] mb-4">Our Service Areas</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            We provide AC rental services across Noida, Greater Noida, Ghaziabad, and surrounding areas.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab("noida")}
              className={cn(
                "flex-1 py-4 px-6 text-center font-medium transition-colors",
                activeTab === "noida" ? "bg-cyan-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50",
              )}
            >
              Noida
            </button>
            <button
              onClick={() => setActiveTab("greaterNoida")}
              className={cn(
                "flex-1 py-4 px-6 text-center font-medium transition-colors",
                activeTab === "greaterNoida" ? "bg-cyan-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50",
              )}
            >
              Greater Noida
            </button>
            <button
              onClick={() => setActiveTab("ghaziabad")}
              className={cn(
                "flex-1 py-4 px-6 text-center font-medium transition-colors",
                activeTab === "ghaziabad" ? "bg-cyan-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50",
              )}
            >
              Ghaziabad
            </button>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold text-[#003a5a] mb-4">
              AC for rent in{" "}
              {activeTab === "noida" ? "Noida" : activeTab === "greaterNoida" ? "Greater Noida" : "Ghaziabad"}
            </h3>
            <div className="flex flex-wrap gap-2">
              {locations[activeTab as keyof typeof locations].map((location, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {location}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-[#003a5a] mb-4">Reaching Noida from Delhi Airport:</h3>
            <ol className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  1
                </div>
                <span>Airport Express Line to New Delhi Metro Station</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  2
                </div>
                <span>Change to Yellow Line towards Huda City Centre</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  3
                </div>
                <span>At Rajiv Chowk, transfer to Blue Line to Noida</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  4
                </div>
                <span>Exit at your desired Noida station</span>
              </li>
            </ol>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-[#003a5a] mb-4">Reaching Noida from New Delhi Railway Station:</h3>
            <ol className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  1
                </div>
                <span>Take Yellow Line towards Huda City Centre</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  2
                </div>
                <span>Change to Blue Line at Rajiv Chowk</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  3
                </div>
                <span>Get off at your Noida destination station</span>
              </li>
            </ol>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-gray-600">
                <strong>Total travel time:</strong> 1-1.5 hours from airport; 40 mins from railway station
              </p>
              <p className="text-gray-600">
                <strong>First metro from airport:</strong> 4:50 AM
              </p>
              <p className="text-gray-600">
                <strong>Last metro to Noida:</strong> 11:35 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

