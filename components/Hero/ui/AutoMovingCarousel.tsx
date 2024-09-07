'use client'

import * as React from "react"
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react'

import Image from 'next/image'

const AUTOPLAY_DELAY = 8000

const images = [
  '/carousel/j.jpg',
  '/carousel/l.jpg',
  '/carousel/m.jpg',
]

const products = [
  {
    image: '/carousel/products/b.png',
    title: 'Bernelli Bike',
    description: 'High-performance Heavy Bike',
  },
  {
    image: '/carousel/products/c.png',
    title: 'Macbook Pro 2021',
    description: 'Powerful laptop for professionals',
  },
  {
    image: '/carousel/products/d.png',
    title: 'Iphone 13 Pro Max',
    description: 'Latest Apple smartphone',
  },
]

export default function AutoplayCarouselWithTimer() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: false })])
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    if (emblaApi) {
      setCount(emblaApi.slideNodes().length)
      emblaApi.on('select', () => {
        setCurrent(emblaApi.selectedScrollSnap())
        setProgress(0)
      })
    }
  }, [emblaApi])

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          emblaApi?.scrollNext()
          return 0
        }
        return prevProgress + (100 / (AUTOPLAY_DELAY / 100))
      })
    }, 100)

    return () => clearInterval(timer)
  }, [emblaApi])

  const scrollPrev = () => {
    emblaApi?.scrollPrev()
    setProgress(0) // Reset progress on manual navigation
  }

  const scrollNext = () => {
    emblaApi?.scrollNext()
    setProgress(0) // Reset progress on manual navigation
  }

  return (
    <div className="w-full h-full relative text-primary">
      <div className="overflow-hidden relative w-full h-full" ref={emblaRef}>
        <div className="flex w-full h-full">
          {images.map((image, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 relative w-full h-full">
              <Card className="w-full h-full">
                <CardContent className="flex items-center justify-center p-0 w-full h-full">
                  <Image
                    src={image}
                    alt={`Image ${index + 1}`}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-xl"
                  />
                </CardContent>
              </Card>
              <div className="absolute bg-gray-600 p-2.5 rounded-lg bg-clip-padding backdrop-filter backdrop-blur-3xl bg-opacity-10 bottom-7 left-2 right-2 flex justify-between items-center space-x-1 mx-4">
                <div className="flex flex-row space-x-2 justify-start">
                  <div className="overflow-hidden aspect-square bg-white py-1 rounded-lg flex items-center justify-center">
                    <Image
                      src={products[index].image}
                      alt={`Product Image ${index + 1}`}
                      width={60}
                      height={50}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center text-primary">
                    <span className="font-semibold">{products[index].title}</span>
                    <span className="text-xs">{products[index].description}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className="relative w-10 h-10 flex items-center justify-center text-primary bg-transparent border border-zinc-800 rounded-full shadow-md"
                    onClick={scrollPrev}
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div><span className="text-sm">{index + 1}/3</span></div>
                  <button
                    className="relative w-10 h-10 flex items-center justify-center text-primary bg-transparent border border-zinc-800 rounded-full shadow-md"
                    onClick={scrollNext}
                    aria-label="Next slide"
                  >
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"  
                        strokeDasharray="100.48"
                        strokeDashoffset={100.48 * (1 - progress / 100)}
                        className="text-primary transition-all duration-100 ease-linear"
                      />
                    </svg>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="absolute top-8 left-2 flex justify-center items-center space-x-1 mx-4">
                <Zap className="w-12 h-12 text-primary stroke-1 bg-gray-600 p-2.5 rounded-lg bg-clip-padding backdrop-filter backdrop-blur-3xl bg-opacity-10" />
                <div className="w-48 max-w-md leading-tight"><span className="text-sm">Explore all the trending products today.</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}