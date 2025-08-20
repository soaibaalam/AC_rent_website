"use client"

import { PhoneCall, UserCheck, Wind } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const steps = [
  {
    icon: <PhoneCall className="h-10 w-10 text-white" />,
    title: "Book Online Form or Call Us",
    description: "Fill our form with your details or simply call us on 8607539556",
    image:
      "https://images.unsplash.com/photo-1516383740770-fbcc5ccbece0?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    icon: <UserCheck className="h-10 w-10 text-white" />,
    title: "Get Expert Technician",
    description: "Our team will install the AC at your home/office",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    icon: <Wind className="h-10 w-10 text-white" />,
    title: "Enjoy Cooling",
    description: "Enjoy cool air with zero maintenance hassles!",
    image:
      "https://images.unsplash.com/photo-1627195563618-26d84b6e6c2f?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
]

export default function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800" id="process">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">How to Get an AC on Rent</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We make summer cooler. Renting an AC is quick and easy with our simple 3-step process.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div key={index} variants={itemVariants} className="relative">
              <div className="flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
                    <Image src={step.image || "/placeholder.svg"} alt={step.title} fill className="object-cover" />
                  </div>
                  <div className="gradient-bg rounded-full p-6 relative shadow-lg transform transition-transform duration-300 hover:scale-110 -mt-10 z-10">
                    {step.icon}
                    <div className="absolute -top-2 -right-2 bg-gray-800 dark:bg-gray-700 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-md">
                      {index + 1}
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3 text-center">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-24 left-full w-full h-0.5 bg-gradient-to-r from-primary to-blue-500 dark:from-primary dark:to-blue-600 -translate-x-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.3 }}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-full p-1"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10 17L19 10L10 3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 gradient-bg rounded-lg p-8 text-center text-white shadow-xl"
        >
          <h3 className="text-2xl font-bold mb-4">We are committed to give our best services</h3>
          <p className="mb-6">We provide split AC on rent and window AC on rent. Starting @7499 only</p>
          <motion.a
            href="tel:8607539556"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-primary px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors inline-block shadow-md"
          >
            Call Now: 8607539556
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

