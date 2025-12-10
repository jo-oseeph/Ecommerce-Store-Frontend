import React from 'react'
import { Link } from 'react-router-dom'

/**
 * Hero component — professional motorbike ecommerce hero with background image
 * Navy blue (#1e3a8a) and red (#dc2626) color scheme
 */
const Hero = () => {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1558981852-426c6c22a060?q=80&w=2070&auto=format&fit=crop)',
        }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/75 to-blue-900/60"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 drop-shadow-lg">
          Premium Motorbike Parts
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-100 mb-10 max-w-2xl mx-auto drop-shadow-md">
          Genuine spare parts for all major brands with fast delivery
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/products"
            className="w-full sm:w-auto px-10 py-4 bg-red-600 hover:bg-red-700 text-white text-lg font-semibold rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Shop Now
          </Link>
          
          <Link
            to="/category/tyres"
            className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white text-lg font-semibold rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            View Categories
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

export default Hero