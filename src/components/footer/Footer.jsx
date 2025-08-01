import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 mt-16">
      <div className="text-center">
        <h2 className="text-xl font-semibold mb-2">Footer</h2>
        <p className="text-sm text-gray-400"> {new Date().getFullYear()} MyApp hmwrk</p>
        <p className="text-sm text-gray-400">All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
