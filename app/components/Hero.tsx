"use client"

import { useEffect, useState } from "react"

const slides = [
  {
    title: "Smart Doodh Dairy Management",
    desc: "Daily milk & payment calculation made easy.",
    img: "/images/dairy1.jpg",
  },
  {
    title: "Track Milk Collection Easily",
    desc: "Accurate daily doodh entry & fat calculation.",
    img: "/images/dairy2.jpg",
  },
  {
    title: "Automated Payments & Reports",
    desc: "Monthly payment, balance & reports in one place.",
    img: "/images/dairy3.jpg",
  },
]

export const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative h-[90vh] flex items-center bg-black overflow-hidden"
    >
      {/* Background Image */}
      <img
        src={slides[current].img}
        alt="Dairy Management"
        className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div className="text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {slides[current].title}
          </h1>
          <p className="text-lg text-gray-200 mb-6">
            {slides[current].desc}
          </p>

          <div className="flex gap-4">
            <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold">
              Get Started
            </button>
            <button className="border border-white px-6 py-3 rounded-xl">
              View Demo
            </button>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              current === index ? "bg-green-500" : "bg-white/50"
            }`}
          ></span>
        ))}
      </div>
    </section>
  )
}
