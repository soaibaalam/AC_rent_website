import Link from "next/link"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative bg-[#f0f8f8] overflow-hidden">
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#f0f8f8]/80 to-transparent"></div>
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <p className="text-gray-600 text-xl">100% A1 Quality ACs On Rent</p>
            <h1 className="text-5xl md:text-6xl font-bold text-[#003a5a] leading-tight">
              Best AC For
              <br />
              Rent In Noida
              <br />
              Company.
            </h1>
            <p className="text-gray-700 text-lg max-w-lg">
              Sweating in Noida's heat this summer? Renting an air conditioner is the perfect solution for staying cool
              without the high upfront costs of buying a new AC.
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
            <div className="flex items-center gap-4 pt-4">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-[#003a5a]">14+</span>
                <span className="text-gray-600">Years Experience</span>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-[#003a5a]">9800+</span>
                <span className="text-gray-600">Happy Customers</span>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-[#003a5a]">1000+</span>
                <span className="text-gray-600">AC Models</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-03-08%20175116-DYTKlAyHHlqp39roODlAjCQ5cW2Cyg.png"
                alt="Air conditioner with remote control"
                width={600}
                height={500}
                className="object-cover w-full h-full"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#003a5a]/80 to-transparent p-6">
                <p className="text-white font-medium">Starting at just ₹7,499 for the entire summer season</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-cyan-500 text-white p-4 rounded-lg shadow-lg">
              <p className="text-lg font-bold">24-Hour Delivery</p>
              <p className="text-sm">Quick Installation</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  )
}

