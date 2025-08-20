"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"

const servicesDropdown = [
  { name: "Split AC on Rent in Noida", href: "/services/split-ac" },
  { name: "Window AC on Rent in Noida", href: "/services/window-ac" },
  { name: "Tower/Standing AC on Rent in Noida", href: "/services/tower-ac" },
  { name: "Portable AC on Rent in Noida", href: "/services/portable-ac" },
  { name: "Buy & Sell Used AC in Noida", href: "/services/buy-sell-ac" },
]

const serviceAreasDropdown = [
  { name: "AC on Rent in Noida", href: "/service-areas/noida" },
  { name: "AC on Rent in Greater Noida", href: "/service-areas/greater-noida" },
  { name: "AC on Rent in Gurgaon", href: "/service-areas/gurgaon" },
  { name: "AC on Rent in Delhi", href: "/service-areas/delhi" },
  { name: "AC on Rent in Ghaziabad", href: "/service-areas/ghaziabad" },
  { name: "AC on Rent in Indirapuram", href: "/service-areas/indirapuram" },
  { name: "AC on Rent in Faridabad", href: "/service-areas/faridabad" },
]

const otherServicesDropdown = [
  { name: "AC Installation", href: "/other-services/installation" },
  { name: "AC Maintenance", href: "/other-services/maintenance" },
  { name: "AC Repair", href: "/other-services/repair" },
  { name: "AC Cleaning", href: "/other-services/cleaning" },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md" : "bg-white dark:bg-gray-900",
      )}
    >
      <div className="container mx-auto px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-blue-600 dark:bg-blue-700 p-2 rounded-sm"
            >
              <div className="text-white">
                <div className="text-lg font-bold">AC ON RENT IN NOIDA</div>
                <div className="text-xs">By Rentifyr</div>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link
              href="/"
              className={cn(
                "font-medium hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors",
                pathname === "/" ? "text-cyan-500 dark:text-cyan-400" : "text-gray-800 dark:text-gray-200",
              )}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                onClick={() => toggleDropdown("services")}
                className={cn(
                  "flex items-center font-medium hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors",
                  pathname.startsWith("/services")
                    ? "text-cyan-500 dark:text-cyan-400"
                    : "text-gray-800 dark:text-gray-200",
                )}
              >
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div
                className={cn(
                  "absolute left-0 mt-2 w-64 bg-[#003a5a] dark:bg-gray-800 text-white rounded-md shadow-lg overflow-hidden transition-all duration-300 ease-in-out z-50",
                  activeDropdown === "services"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2 pointer-events-none",
                )}
              >
                <div className="py-1">
                  {servicesDropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block px-4 py-3 hover:bg-cyan-500 dark:hover:bg-cyan-600 transition-colors"
                      onClick={() => setActiveDropdown(null)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Service Areas Dropdown */}
            <div className="relative group">
              <button
                onClick={() => toggleDropdown("serviceAreas")}
                className={cn(
                  "flex items-center font-medium hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors",
                  pathname.startsWith("/service-areas")
                    ? "text-cyan-500 dark:text-cyan-400"
                    : "text-gray-800 dark:text-gray-200",
                )}
              >
                Our Service Areas <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div
                className={cn(
                  "absolute left-0 mt-2 w-64 bg-[#003a5a] dark:bg-gray-800 text-white rounded-md shadow-lg overflow-hidden transition-all duration-300 ease-in-out z-50",
                  activeDropdown === "serviceAreas"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2 pointer-events-none",
                )}
              >
                <div className="py-1">
                  {serviceAreasDropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block px-4 py-3 hover:bg-cyan-500 dark:hover:bg-cyan-600 transition-colors"
                      onClick={() => setActiveDropdown(null)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className={cn(
                "font-medium hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors",
                pathname === "/contact" ? "text-cyan-500 dark:text-cyan-400" : "text-gray-800 dark:text-gray-200",
              )}
            >
              Contact
            </Link>

            {/* Other Services Dropdown */}
            <div className="relative group">
              <button
                onClick={() => toggleDropdown("otherServices")}
                className={cn(
                  "flex items-center font-medium hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors",
                  pathname.startsWith("/other-services")
                    ? "text-cyan-500 dark:text-cyan-400"
                    : "text-gray-800 dark:text-gray-200",
                )}
              >
                Our Other Services <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div
                className={cn(
                  "absolute left-0 mt-2 w-64 bg-[#003a5a] dark:bg-gray-800 text-white rounded-md shadow-lg overflow-hidden transition-all duration-300 ease-in-out z-50",
                  activeDropdown === "otherServices"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2 pointer-events-none",
                )}
              >
                <div className="py-1">
                  {otherServicesDropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block px-4 py-3 hover:bg-cyan-500 dark:hover:bg-cyan-600 transition-colors"
                      onClick={() => setActiveDropdown(null)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Call Now Button */}
            <Link
              href="tel:8607539556"
              className="hidden md:flex items-center bg-cyan-500 hover:bg-cyan-600 dark:bg-cyan-600 dark:hover:bg-cyan-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
            >
              Call Now: 8607539556
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-gray-800 dark:text-gray-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden bg-white dark:bg-gray-900 overflow-hidden transition-all duration-300 ease-in-out",
          mobileMenuOpen ? "max-h-[1000px] py-4" : "max-h-0",
        )}
      >
        <div className="container mx-auto px-4 flex flex-col space-y-4">
          <Link
            href="/"
            className={cn(
              "font-medium py-2",
              pathname === "/" ? "text-cyan-500 dark:text-cyan-400" : "text-gray-800 dark:text-gray-200",
            )}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>

          {/* Mobile Services Dropdown */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
            <button
              onClick={() => toggleDropdown("mobileServices")}
              className={cn(
                "flex items-center justify-between w-full font-medium py-2",
                pathname.startsWith("/services")
                  ? "text-cyan-500 dark:text-cyan-400"
                  : "text-gray-800 dark:text-gray-200",
              )}
            >
              Services{" "}
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", activeDropdown === "mobileServices" && "rotate-180")}
              />
            </button>
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                activeDropdown === "mobileServices" ? "max-h-[500px] mt-2" : "max-h-0",
              )}
            >
              {servicesDropdown.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block py-2 pl-4 text-gray-600 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Service Areas Dropdown */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
            <button
              onClick={() => toggleDropdown("mobileServiceAreas")}
              className={cn(
                "flex items-center justify-between w-full font-medium py-2",
                pathname.startsWith("/service-areas")
                  ? "text-cyan-500 dark:text-cyan-400"
                  : "text-gray-800 dark:text-gray-200",
              )}
            >
              Our Service Areas{" "}
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", activeDropdown === "mobileServiceAreas" && "rotate-180")}
              />
            </button>
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                activeDropdown === "mobileServiceAreas" ? "max-h-[500px] mt-2" : "max-h-0",
              )}
            >
              {serviceAreasDropdown.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block py-2 pl-4 text-gray-600 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/contact"
            className={cn(
              "font-medium py-2 border-b border-gray-200 dark:border-gray-700 pb-4",
              pathname === "/contact" ? "text-cyan-500 dark:text-cyan-400" : "text-gray-800 dark:text-gray-200",
            )}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>

          {/* Mobile Other Services Dropdown */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
            <button
              onClick={() => toggleDropdown("mobileOtherServices")}
              className={cn(
                "flex items-center justify-between w-full font-medium py-2",
                pathname.startsWith("/other-services")
                  ? "text-cyan-500 dark:text-cyan-400"
                  : "text-gray-800 dark:text-gray-200",
              )}
            >
              Our Other Services{" "}
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", activeDropdown === "mobileOtherServices" && "rotate-180")}
              />
            </button>
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                activeDropdown === "mobileOtherServices" ? "max-h-[500px] mt-2" : "max-h-0",
              )}
            >
              {otherServicesDropdown.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block py-2 pl-4 text-gray-600 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Call Now Button */}
          <Link
            href="tel:8607539556"
            className="flex items-center justify-center bg-cyan-500 hover:bg-cyan-600 dark:bg-cyan-600 dark:hover:bg-cyan-700 text-white px-6 py-3 rounded-full font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            Call Now: 8607539556
          </Link>
        </div>
      </div>
    </header>
  )
}

