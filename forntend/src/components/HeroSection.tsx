import React from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">
        Welcome From Career Profile Builder
      </h1>
      <div className="space-x-4">
        <Link
          to="/login"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="inline-block bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Register
        </Link>
      </div>
    </div>
  )
}
