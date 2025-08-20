"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import CountUp from "react-countup"

const carouselItems = [
  {
    id: 1,
    title: "Premium AC Rental Services in Noida",
    description: "Stay cool this summer with our high-quality air conditioners at affordable rental prices.",
    image: "https://wallpapercave.com/wp/wp8216379.jpg",
    bgColor: "from-blue-500/20 to-cyan-500/20 dark:from-blue-900/30 dark:to-cyan-900/30",
  },
  {
    id: 2,
    title: "Expert AC Installation & Maintenance",
    description: "Our team of professionals ensures quick installation and reliable maintenance services.",
    image: "https://files.oaiusercontent.com/file-UK6LY74Jc9mm557onhZjqS?se=2025-03-09T14%3A19%3A16Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3D62ec5d62-355e-408a-8ad5-88d02f6d22de.webp&sig=6Xw6CQOxwVDETy5BLsDFQhAHu7e3ngsp6F2tx7WYGQA%3D",
    bgColor: "from-cyan-500/20 to-teal-500/20 dark:from-cyan-900/30 dark:to-teal-900/30",
  },
  {
    id: 3,
    title: "Wide Range of AC Models Available",
    description: "Choose from Split AC, Window AC, Tower AC, and Portable AC options to suit your needs.",
    image: "https://files.oaiusercontent.com/file-L5JkMnTtByxVPFvE4wA5MC?se=2025-03-09T14%3A14%3A52Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3Dd6d6cbbe-d955-40a8-83f1-dc0339e0dc27.webp&sig=PuyFXiwghPed70srAK1Y7vz%2B0QxEX/z3yZSBFG2XfFg%3D",
    bgColor: "from-teal-500/20 to-green-500/20 dark:from-teal-900/30 dark:to-green-900/30",
  },
  {
    id: 4,
    title: "Affordable Rental Plans",
    description: "Flexible rental options starting from just ₹7,499 for the entire summer season.",
    image: "https://files.oaiusercontent.com/file-EVQevKoJcoVPyko5dAvEGH?se=2025-03-09T14%3A17%3A27Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3Db7608321-1708-4bde-aafb-988fd40423ee.webp&sig=cHnapyqnBiHyPHPQikj6Bbsu3WpPgxMGEd8C9ziMElk%3D",
    bgColor: "from-green-500/20 to-blue-500/20 dark:from-green-900/30 dark:to-blue-900/30",
  },
]

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [countStarted, setCountStarted] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)

    intervalRef.current = setInterval(() => {
      if (!isPaused) {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselItems.length)
      }
    }, 5000)
  }

  useEffect(() => {
    startAutoPlay()

    // Start the counter animation after a short delay
    const timer = setTimeout(() => {
      setCountStarted(true)
    }, 1000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      clearTimeout(timer)
    }
  }, [isPaused])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    startAutoPlay()
  }

  const goToPrevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + carouselItems.length) % carouselItems.length)
    startAutoPlay()
  }

  const goToNextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselItems.length)
    startAutoPlay()
  }

  return (
    <div
      className="relative h-[600px] md:h-[700px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div className={cn("absolute inset-0 bg-gradient-to-r", carouselItems[currentIndex].bgColor)} />

          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />

          <Image
            src={carouselItems[currentIndex].image || "/placeholder.svg"}
            alt={carouselItems[currentIndex].title}
            fill
            className="object-cover object-center opacity-50"
            priority
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-4xl md:text-6xl font-bold gradient-text mb-6"
                >
                  {carouselItems[currentIndex].title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-lg md:text-xl text-white dark:text-gray-300 mb-8"
                >
                  {carouselItems[currentIndex].description}
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm text-gray-800 dark:text-white p-2 rounded-full hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={goToNextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm text-gray-800 dark:text-white p-2 rounded-full hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex space-x-2">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              index === currentIndex
                ? "bg-primary w-10"
                : "bg-gray-400 dark:bg-gray-600 hover:bg-gray-500 dark:hover:bg-gray-500",
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Stats */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {countStarted ? <CountUp start={1} end={14} duration={2.5} suffix="+" /> : "14+"}
              </div>
              <p className="text- dark:text-gray-300 font-medium">Years Experience</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {countStarted ? <CountUp start={1000} end={9800} duration={2.5} suffix="+" /> : "9800+"}
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-medium">Happy Customers</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {countStarted ? <CountUp start={100} end={1000} duration={2.5} suffix="+" /> : "1000+"}
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-medium">AC Models</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

