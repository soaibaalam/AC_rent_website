"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail, ArrowUp } from "lucide-react"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const footerLinks = {
    quickLinks: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Disclaimer", href: "/disclaimer" },
      { name: "Terms & Conditions", href: "/terms" },
      { name: "Contact Us", href: "/contact" },
      { name: "About", href: "/about" },
      { name: "HTML Sitemap", href: "/sitemap" },
      { name: "Blog", href: "/blog" },
    ],
    services: [
      { name: "Split AC on Rent", href: "/services/split-ac" },
      { name: "Window AC on Rent", href: "/services/window-ac" },
      { name: "Tower AC on Rent", href: "/services/tower-ac" },
      { name: "Portable AC on Rent", href: "/services/portable-ac" },
    ],
    serviceAreas: [
      { name: "Noida", href: "/service-areas/noida" },
      { name: "Greater Noida", href: "/service-areas/greater-noida" },
      { name: "Ghaziabad", href: "/service-areas/ghaziabad" },
      { name: "Delhi", href: "/service-areas/delhi" },
      { name: "Gurgaon", href: "/service-areas/gurgaon" },
    ],
  }

  return (
    <footer className="gradient-bg text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4 border-b border-white/30 pb-2 inline-block">About</h3>
            <p className="text-gray-200 mb-4">
              AC on Rent in Noida is your top choice for renting air conditioners across Noida. We offer a wide range of
              AC units available for rent, ensuring you have access to cooling solutions whenever and wherever you need
              them.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-gray-200 transition-colors bg-white/10 p-2 rounded-full">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-gray-200 transition-colors bg-white/10 p-2 rounded-full">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-gray-200 transition-colors bg-white/10 p-2 rounded-full">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-gray-200 transition-colors bg-white/10 p-2 rounded-full">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4 border-b border-white/30 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-200 hover:text-white transition-colors flex items-center">
                    <span className="mr-2">›</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4 border-b border-white/30 pb-2 inline-block">Our Services</h3>
            <ul className="space-y-2 mb-6">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-200 hover:text-white transition-colors flex items-center">
                    <span className="mr-2">›</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-bold mb-4 border-b border-white/30 pb-2 inline-block">Service Areas</h3>
            <ul className="space-y-2">
              {footerLinks.serviceAreas.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-200 hover:text-white transition-colors flex items-center">
                    <span className="mr-2">›</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4 border-b border-white/30 pb-2 inline-block">Contact Information</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-white flex-shrink-0 mt-1" />
                <span className="text-gray-200">Sector 62, Noida, Uttar Pradesh, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-white flex-shrink-0 mt-1" />
                <span className="text-gray-200">+91 8607539556</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-white flex-shrink-0 mt-1" />
                <span className="text-gray-200">info@aconrentnoida.com</span>
              </li>
            </ul>

            <div className="mt-6 bg-white/10 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Newsletter</h4>
              <p className="text-gray-200 text-sm mb-3">Subscribe to our newsletter for updates and offers</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white/10 text-white px-3 py-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-white"
                />
                <button className="bg-white text-primary px-4 py-2 rounded-r-md transition-colors hover:bg-gray-100">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20 text-center">
          <p className="text-gray-200">© 2024 All Right Reserved by Rentifyr Technologies LLP</p>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={cn(
          "fixed bottom-6 right-6 bg-white text-primary p-3 rounded-full shadow-lg transition-all duration-300 z-50",
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none",
        )}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  )
}

