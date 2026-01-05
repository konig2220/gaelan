import React from "react";

export default function Accueil() {
  return (
    <div className="min-h-180  bg-gradient-to-br from-blue-700 to-blue-900 text-white flex flex-col items-center justify-center px-4 py-12">
      {/* Titre principal */}

      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Trouvez le bien immobilier de vos rêves
      </h1>
      <p className="text-lg md:text-xl text-center mb-10 max-w-2xl">
        Vente, location ou séjour — Des milliers de propriétés disponibles partout au Congo
      </p>

      {/* Barre de recherche */}
      <div className="bg-white text-gray-800 rounded-lg shadow-lg p-6 w-full max-w-4xl">
        {/* Options */}
        <div className="flex justify-center gap-4 mb-6">
          <button className="px-4 py-2 rounded-full bg-blue-900 text-white hover:bg-blue-700 transition">
            Acheter
          </button>
          <button className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
            Louer
          </button>
          <button className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
            Séjour
          </button>
        </div>

        {/* Champs de recherche */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            placeholder="Ville, quartier ou code postal"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <select className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600">
            <option>Type de bien</option>
            <option>Appartement</option>
            <option>Maison</option>
            <option>Terrain</option>
          </select>
          <select className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600">
            <option>Budget (XAF)</option>
            <option>Moins de 10 000 000 FCFA</option>
            <option>10 000 000 – 30 000 000 FCFA</option>
            <option>30 000 000 – 100 000 000 FCFA</option>
            <option>Plus de 100 000 000 FCFA</option>
          </select>
        </div>

        {/* Bouton Rechercher */}
        <div className="flex justify-center">
          <button className="bg-blue-900 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
            Rechercher
          </button>
        </div>
      </div>
    </div>
  );
}
