"use client"
import Image from "next/image"
import { CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

export default function AboutSection() {
  return (
    <section className="py-16 bg-white dark:bg-gray-900" id="about">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">About Us</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We are the leading AC rental service provider in Noida with over 14 years of experience in the industry.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="https://wallpapercave.com/wp/wp8216379.jpg"
                    alt="Split AC unit"
                    width={300}
                    height={300}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1580655653885-65763b2597d0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="AC installation"
                    width={300}
                    height={300}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="https://res.cloudinary.com/dk0z4ums3/image/upload/v1687492378/attached_image/cari-tahu-manfaat-penggunaan-ac-untuk-kesehatan-di-sini.jpg"
                    alt="AC technician"
                    width={300}
                    height={300}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="https://th.bing.com/th/id/OIP._iHB-cwghe0coPla-fM12AHaE7?w=249&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7"
                    alt="Window AC unit"
                    width={300}
                    height={300}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <p className="text-3xl font-bold text-primary">14+</p>
              <p className="text-gray-700 dark:text-gray-300">Years in Noida</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              We are in the Noida market from 14+ years
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              AC on Rent in Noida is your top choice for renting air conditioners across Noida and surrounding areas. We
              offer a wide range of AC units available for rent, ensuring you have access to cooling solutions whenever
              and wherever you need them.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-primary h-6 w-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white">Experienced Team</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Our technicians have years of experience in AC installation and maintenance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="text-primary h-6 w-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white">Quality Assurance</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    All our AC units are thoroughly checked and serviced before delivery.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="text-primary h-6 w-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white">Customer Satisfaction</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    We prioritize customer satisfaction with prompt service and support.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="text-primary h-6 w-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white">Transparent Pricing</h4>
                  <p className="text-gray-600 dark:text-gray-300">No hidden charges - what we quote is what you pay.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

