"use client"

import { motion } from "framer-motion"
import { Camera, ArrowRight } from "lucide-react"
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCube, Pagination, Autoplay, Navigation } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/effect-cube'
import 'swiper/css/pagination'
import 'swiper/css/navigation' // Added navigation CSS

export default function PhotoGallery({ onNext }) {
  // Define your media items, including the video as the first item
  const mediaItems = [
    {
      id: 0,
      type: 'video',
      src: "/images/21.mp4", // Replace with your actual video path
      poster: "/images/video_poster.jpg" 
    },
    { id: 1, type: 'image', src: "/images/11.jpeg" },
    { id: 2, type: 'image', src: "/images/12.jpeg" },
    { id: 3, type: 'image', src: "/images/18.jpeg" },
    { id: 4, type: 'image', src: "/images/19.jpeg" },
    { id: 5, type: 'image', src: "/images/16.jpeg" },
    { id: 6, type: 'image', src: "/images/14.jpeg" },
    { id: 7, type: 'image', src: "/images/20.jpeg" },
    { id: 8, type: 'image', src: "/images/13.jpeg" },
  ]

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden bg-[#0a0a1a]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="text-center mb-8"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <motion.div
          className="mb-8"
          animate={{
            rotate: [0, -10, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
        >
          <Camera className="w-16 h-16 text-pink-400 mx-auto" />
        </motion.div>

        <h1 className="text-4xl md:text-6xl py-1 md:py-2 font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mb-6">
          Moments with You
        </h1>
        <p className="text-xl text-purple-300">Beautiful moments with You 📸</p>
      </motion.div>

      {/* Cube Gallery Container */}
      <div className="w-full max-w-sm mx-auto relative group">
        <Swiper
          effect={'cube'}
          grabCursor={true}
          cubeEffect={{
            shadow: true,
            slideShadows: true,
            shadowOffset: 20,
            shadowScale: 0.94,
          }}
          pagination={true}
          navigation={true} // Enables the arrows
          autoplay={{
            delay: 5000, // 3 second delay between slides
            disableOnInteraction: false, // Keeps autoplaying even after they click the arrows
          }}
          modules={[EffectCube, Pagination, Autoplay, Navigation]}
          className="mySwiper h-[350px] md:h-[450px]"
          // Customizing Swiper arrow colors to match the theme
          style={{
            '--swiper-navigation-color': '#f472b6', // Tailwind pink-400
            '--swiper-navigation-size': '28px',
          }}
        >
          {mediaItems.map((item, index) => (
            <SwiperSlide key={item.id} className="overflow-hidden rounded-xl border border-white/10">
              {item.type === 'video' ? (
                <div className="w-full h-full relative">
                  <video
                    src={item.src}
                    poster={item.poster}
                    className="w-full h-full object-cover rounded-xl"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>
              ) : (
                <img
                  src={item.src || "/placeholder.svg"}
                  alt={`Memory ${index}`}
                  className="w-full h-full object-cover rounded-xl"
                />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <button
          onClick={onNext}
          className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500 text-white text-lg px-8 py-4 rounded-full shadow-xl border-2 border-white/70 transition-all duration-300 hover:scale-[103%]"
        >
          <motion.div className="flex items-center space-x-2" whileHover={{ x: 5 }}>
            <span>One Last Thing</span>
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </button>
      </motion.div>
    </motion.div>
  )
}