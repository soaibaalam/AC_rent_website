"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    acType: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, acType: value }))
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
    <section className="py-16 bg-gray-50 dark:bg-gray-800" id="contact">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Contact Us</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Make An Appointment. Fill the form with your details and request a call back from our team for verification
            or call us.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="border-none shadow-xl">
              <CardHeader className="gradient-bg text-white rounded-t-lg">
                <CardTitle className="text-2xl font-bold">Get In Touch</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                        className="border-gray-300 dark:border-gray-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="Enter your phone number"
                        className="border-gray-300 dark:border-gray-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="border-gray-300 dark:border-gray-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Your Address</Label>
                      <Input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        placeholder="Enter your address"
                        className="border-gray-300 dark:border-gray-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="acType">AC Type</Label>
                    <Select onValueChange={handleSelectChange} value={formData.acType}>
                      <SelectTrigger className="border-gray-300 dark:border-gray-600">
                        <SelectValue placeholder="Select AC Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="split">Split AC</SelectItem>
                        <SelectItem value="window">Window AC</SelectItem>
                        <SelectItem value="tower">Tower/Standing AC</SelectItem>
                        <SelectItem value="portable">Portable AC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Enter your message"
                      className="border-gray-300 dark:border-gray-600"
                    />
                  </div>

                  <Button type="submit" className="w-full gradient-bg hover:opacity-90">
                    <Send className="mr-2 h-4 w-4" /> Submit Inquiry
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <Card className="border-none shadow-xl">
              <CardHeader className="gradient-bg text-white rounded-t-lg">
                <CardTitle className="text-2xl font-bold">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="gradient-bg text-white p-3 rounded-full">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Phone Number</p>
                    <p className="text-xl font-bold text-gray-800 dark:text-white">86075 39556</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="gradient-bg text-white p-3 rounded-full">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Email Address</p>
                    <p className="text-lg font-bold text-gray-800 dark:text-white">info@aconrentnoida.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="gradient-bg text-white p-3 rounded-full">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Office Address</p>
                    <p className="text-lg font-bold text-gray-800 dark:text-white">Sector 62, Noida, Uttar Pradesh</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl bg-gray-800 text-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Clock className="h-5 w-5" /> Service Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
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
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl gradient-bg text-white">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Do You Have Any Other Questions?</h3>
                <p className="mb-4">
                  No matter where you live in Noida, get same day or next day AC rental installed at your home.
                </p>
                <p>Leading brands, expert installation, free maintenance, transparent pricing, flexible rentals.</p>
                <p className="mt-4 font-bold">Stay cool this summer! Call now at +91 8607539556 or book online</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="border-none shadow-xl">
            <CardHeader className="gradient-bg text-white rounded-t-lg">
              <CardTitle className="text-2xl font-bold text-center">Find Us on the Map</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-[400px] w-full rounded-b-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28021.825454668914!2d77.35004867910156!3d28.62099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5f735c50b3b%3A0x444b5fde6c1b2905!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1709913456789!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our location"
                ></iframe>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

