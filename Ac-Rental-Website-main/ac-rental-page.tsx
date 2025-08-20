import Image from "next/image"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export default function ACRentalPage() {
  return (
    <div className="min-h-screen bg-[#f0f8f8]">
      {/* Navigation */}
      <header className="w-full py-4 px-6 flex items-center justify-between">
        <div className="flex items-center">
          <div className="bg-blue-600 p-2 mr-4">
            <Image
              src="/placeholder.svg?height=60&width=180"
              alt="AC ON RENT IN NOIDA"
              width={180}
              height={60}
              className="object-contain"
            />
          </div>

          <nav className="hidden md:flex items-center space-x-6 text-lg">
            <Link href="#" className="text-cyan-500 font-medium">
              Home
            </Link>
            <div className="relative group">
              <Link href="#" className="text-gray-800 font-medium flex items-center">
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="relative group">
              <Link href="#" className="text-gray-800 font-medium flex items-center">
                Our Service Areas <ChevronDown className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <Link href="#" className="text-gray-800 font-medium">
              Contact
            </Link>
          </nav>
        </div>

        <div className="hidden md:flex items-center">
          <div className="relative group">
            <Link href="#" className="text-cyan-500 font-medium flex items-center">
              Our Other Services <ChevronDown className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <Link
            href="tel:8607539556"
            className="ml-6 bg-cyan-500 text-white px-6 py-3 rounded-full font-medium flex items-center"
          >
            Call Now: 8607539556
          </Link>
        </div>

        {/* Mobile menu button - would be implemented with state */}
        <button className="md:hidden">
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
            className="text-gray-800"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-gray-600 text-xl mb-4">100% A1 Quality ACs On Rent</p>
            <h1 className="text-5xl md:text-6xl font-bold text-[#003a5a] leading-tight mb-6">
              Best AC For
              <br />
              Rent In Noida
              <br />
              Company.
            </h1>
            <p className="text-gray-700 text-lg">Sweating in Noida's heat this summer? Renting an air conditioner...</p>
          </div>
          <div className="relative">
            <Image
              src="/placeholder.svg?height=500&width=600"
              alt="Air conditioner with remote control"
              width={600}
              height={500}
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </main>
    </div>
  )
}

