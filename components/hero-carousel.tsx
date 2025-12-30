"use client"

import { useState, useEffect } from "react"

const carouselImages = [
  {
    url: "/people-serving-community-charity-volunteer-work-wa.jpg",
    alt: "Comunidad sirviendo juntos",
  },
  {
    url: "/hands-holding-donated-items-clothing-humanitarian-.jpg",
    alt: "Donaciones y apoyo comunitario",
  },
  {
    url: "/group-prayer-religious-community-gathering-peacefu.jpg",
    alt: "Comunidad reunida",
  },
  {
    url: "/charitable-giving-helping-hands-reaching-out-hope-.jpg",
    alt: "Transformación social",
  },
]

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 w-full h-full">
      {carouselImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={image.url || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  )
}
