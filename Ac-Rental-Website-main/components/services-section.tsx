"use client"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const services = [
  {
    title: "Split AC on Rent in Noida",
    description: "Ideal for homes and offices, our split ACs provide efficient cooling with minimal noise.",
    image: "https://images.samsung.com/is/image/samsung/in-split-ac-ar12nv3ufmc-ar12nv3ufmcnna-frontwhite-86348415?$PD_GALLERY_L_JPG$",
    link: "/services/split-ac",
  },
  {
    title: "Window AC on Rent in Noida",
    description: "Perfect for small rooms and quick installation, our window ACs are energy-efficient.",
    image: "https://th.bing.com/th/id/OIP.40K1c-Boq1e_1VL2RiYvRAHaHa?w=217&h=217&c=7&r=0&o=5&dpr=1.5&pid=1.7",
    link: "/services/window-ac",
  },
  {
    title: "Tower/Standing AC on Rent in Noida",
    description: "No installation required, these portable tower ACs can be moved from room to room.",
    image: "https://th.bing.com/th/id/OIP.N7nf57WoF-LzsuDDlXj8zwHaHa?w=192&h=193&c=7&r=0&o=5&dpr=1.5&pid=1.7",
    link: "/services/tower-ac",
  },
  {
    title: "Portable AC on Rent in Noida",
    description: "Compact and versatile, our portable ACs are perfect for temporary cooling needs.",
    image: "https://th.bing.com/th/id/OIP.9zq2KrRJdLtlwr-6mN-H2QHaHa?w=216&h=200&c=7&r=0&o=5&dpr=1.5&pid=1.7",
    link: "/services/portable-ac",
  },
]

export default function ServicesSection() {
  return (
    <section className="py-16 bg-gray-50" id="services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003a5a] mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Get Satisfied with the services we provide A to Z in cooling solutions for homes and businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform hover:translate-y-[-5px]"
            >
              <div className="relative h-48">
                <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#003a5a] mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  href={service.link}
                  className="inline-flex items-center text-cyan-500 font-medium hover:text-cyan-600"
                >
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="bg-cyan-500 text-white px-8 py-3 rounded-full font-medium hover:bg-cyan-600 transition-colors inline-block"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}

