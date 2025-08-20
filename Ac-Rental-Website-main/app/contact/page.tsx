"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    acType: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    alert("Thank you for your inquiry! We'll contact you shortly.")
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      acType: "",
      message: "",
    })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#f0f8f8] py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-[#003a5a] mb-6">Contact Us</h1>
            <p className="text-gray-600 text-lg mb-8">
              Have questions about our AC rental services? Get in touch with us and we'll be happy to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-[#003a5a] mb-6">Get In Touch</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-gray-700 font-medium mb-2">
                      Your Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="Enter your address"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="acType" className="block text-gray-700 font-medium mb-2">
                    AC Type
                  </label>
                  <select
                    id="acType"
                    name="acType"
                    value={formData.acType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="">Select AC Type</option>
                    <option value="split">Split AC</option>
                    <option value="window">Window AC</option>
                    <option value="tower">Tower/Standing AC</option>
                    <option value="portable">Portable AC</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="Enter your message"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-cyan-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-cyan-600 transition-colors"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-[#003a5a] mb-6">Contact Information</h2>

              <div className="bg-gray-50 rounded-lg p-6 shadow-lg">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-cyan-500 text-white p-3 rounded-full">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-500">Phone Number</p>
                    <p className="text-xl font-bold text-[#003a5a]">86075 39556</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-cyan-500 text-white p-3 rounded-full">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-500">Email Address</p>
                    <p className="text-lg font-bold text-[#003a5a]">info@aconrentnoida.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-cyan-500 text-white p-3 rounded-full">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-500">Office Address</p>
                    <p className="text-lg font-bold text-[#003a5a]">Sector 62, Noida, Uttar Pradesh</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#003a5a] text-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5" /> Service Hours
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span>9:00 AM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monday:</span>
                    <span>9:00 AM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tuesday:</span>
                    <span>9:00 AM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wednesday:</span>
                    <span>9:00 AM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thursday:</span>
                    <span>9:00 AM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Friday:</span>
                    <span>9:00 AM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span>9:00 AM – 9:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-500 text-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4">Quick Response Guarantee</h3>
                <p className="mb-4">We guarantee a response to your inquiry within 2 hours during business hours.</p>
                <p>For urgent requests, please call us directly at 8607539556 for immediate assistance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003a5a] mb-4">Find Us on the Map</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Visit our office in Sector 62, Noida or call us for doorstep service across Noida and surrounding areas.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-2 h-[400px] flex items-center justify-center">
            <p className="text-gray-500">Map will be embedded here</p>
          </div>
        </div>
      </section>
    </div>
  )
}

