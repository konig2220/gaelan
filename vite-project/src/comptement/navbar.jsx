import React from "react";

export default function Navbar() {
  return (
    <header className="w-screen bg-white shadow-md z-1000 flex items-center justify-between px-8 py-4 fixed">
      {/* Logo */}
      <h2 className="text-2xl font-bold text-gray-900">LandKo</h2>

      {/* Menu */}
      <div className="hidden md:block">
        <ul className="flex space-x-6">
        <li className="text-gray-700 hover:text-teal-600 cursor-pointer">Accueil</li>
        <li className="text-gray-700 hover:text-teal-600 cursor-pointer">Acheter</li>
        <li className="text-gray-700 hover:text-teal-600 cursor-pointer">Louer</li>
        <li className="text-gray-700 hover:text-teal-600 cursor-pointer">Séjour</li>
        <li className="text-gray-700 hover:text-teal-600 cursor-pointer">A propos</li>
      </ul>
      </div>
      

      {/* Contact + CTA */}
      <div className="hidden md:block">
        <div className="flex items-center space-x-4">
        <p className="text-gray-700 font-medium">+242 06 590 2919</p>
        <button className="bg-blue-900 px-4 py-2 text-white rounded-md hover:bg-blue-700 transition">
          Publier une annonce
        </button>
      </div>
      </div>
    </header>
  );
}
