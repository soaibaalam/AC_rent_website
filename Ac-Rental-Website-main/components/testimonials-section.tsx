"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import { Star } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Sector 62, Noida",
    rating: 5,
    comment:
      "Excellent service! The AC was delivered and installed within hours of my call. The technicians were professional and the AC works perfectly.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Priya Patel",
    location: "Sector 18, Noida",
    rating: 5,
    comment:
      "I've been renting ACs from them for the past 3 years. Their service is consistently good and the maintenance support is excellent.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Amit Kumar",
    location: "Greater Noida West",
    rating: 4,
    comment:
      "Good quality ACs and prompt service. The only reason I'm giving 4 stars is because the delivery was delayed by a few hours, but they compensated with a discount.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Sneha Gupta",
    location: "Sector 50, Noida",
    rating: 5,
    comment:
      "Very satisfied with their service. The AC is working perfectly and the installation was quick and professional. Highly recommended!",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Vikram Singh",
    location: "Indirapuram, Ghaziabad",
    rating: 5,
    comment:
      "Best AC rental service in Noida! The staff is courteous and the ACs are of top quality. Will definitely use their services again.",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Neha Verma",
    location: "Sector 137, Noida",
    rating: 4,
    comment: "Great service and reasonable prices. The AC is working well and the maintenance team is very responsive.",
    image: "/placeholder.svg?height=100&width=100",
  },
]

// Duplicate testimonials to create a seamless infinite loop
const duplicatedTestimonials = [...testimonials, ...testimonials]

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let isPaused = false

    const handleMouseEnter = () => {
      isPaused = true
    }

    const handleMouseLeave = () => {
      isPaused = false
    }

    scrollContainer.addEventListener("mouseenter", handleMouseEnter)
    scrollContainer.addEventListener("mouseleave", handleMouseLeave)

    // Reset position when it reaches halfway point
    const handleScroll = () => {
      if (isPaused) return

      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0
      } else {
        scrollContainer.scrollLeft += 1
      }
    }

    const scrollInterval = setInterval(handleScroll, 30)

    return () => {
      clearInterval(scrollInterval)
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter)
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <section className="py-16 bg-white dark:bg-gray-900" id="testimonials">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Testimonials</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            What our clients says about us. We offer top-quality air conditioning rental services to our customers.
          </p>
        </motion.div>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory py-8 px-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex flex-nowrap gap-6">
            {duplicatedTestimonials.map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-full md:w-[350px] snap-center card-hover">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 h-full relative">
                  <div className="absolute -top-6 left-6">
                    <div className="rounded-full overflow-hidden border-4 border-white dark:border-gray-900 shadow-md">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={60}
                        height={60}
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="pt-6">
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300 dark:text-gray-600"}`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">"{testimonial.comment}"</p>
                    <div>
                      <p className="font-bold text-gray-800 dark:text-white">{testimonial.name}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-gray-50 dark:bg-gray-800 rounded-full px-8 py-4 shadow-md">
            <p className="text-gray-800 dark:text-white font-medium">Trusted by customers on</p>
            <div className="flex gap-4">
              <span className="text-primary font-medium">Sulekha</span>
              <span className="text-primary font-medium">Trustpilot</span>
              <span className="text-primary font-medium">Google</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

