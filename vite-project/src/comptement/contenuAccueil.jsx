// ContentAccueil.jsx
import React from "react";
import { HeartIcon as HeartOutline, MapPinIcon as MapPinIconOutline } from "@heroicons/react/24/outline";
import { FaBed, FaBath } from "react-icons/fa";

const properties = [
  {
    id: 1,
    title: "Terrain résidentiel",
    location: "Dolisie, Moungali",
    price: "8 000 000 FCFA/mois",
    image: "/src/assets/maison.jpeg",
    bedrooms: 3,
    bathrooms: 2,
    surface: "32 m²",
  },
  {
    id: 2,
    title: "Villa spacieuse",
    location: "Brazzaville",
    price: "45 000 000 FCFA",
    image: "/src/assets/maison.jpeg",
    bedrooms: 4,
    bathrooms: 3,
    surface: "120 m²",
  },
  {
    id: 3,
    title: "Terrain résidentiel",
    location: "Dolisie, Moungali",
    price: "8 000 000 FCFA/mois",
    image: "/src/assets/maison.jpeg",
    bedrooms: 3,
    bathrooms: 2,
    surface: "32 m²",
  },
  {
    id: 4,
    title: "Villa spacieuse",
    location: "Brazzaville",
    price: "45 000 000 FCFA",
    image: "/src/assets/maison.jpeg",
    bedrooms: 4,
    bathrooms: 3,
    surface: "120 m²",
  },
    {
    id: 5,
    title: "Villa spacieuse",
    location: "Brazzaville",
    price: "45 000 000 FCFA",
    image: "/src/assets/maison.jpeg",
    bedrooms: 4,
    bathrooms: 3,
    surface: "120 m²",
  },



];

const avantages = [
  {
    id: 1,
    icon: HeartOutline,
    title: "Large choix de biens",
    description: "Vente, location longue durée et séjours courts disponibles",
  },
  {
    id: 2,
    icon: HeartOutline,
    title: "Accompagnement personnalisé",
    description: "Nous vous guidons à chaque étape de votre projet immobilier",
  },
  {
    id: 3,
    icon: HeartOutline,
    title: "Transparence et confiance",
    description: "Toutes nos offres sont vérifiées et sécurisées",
  },
  {
    id: 4,
    icon: HeartOutline,
    title: "Support local",
    description: "Un service adapté aux besoins des Congolais",
  },
];


export default function ContentAccueil() {
  return (
    <section  className=" bg-white">

<div className="py-10 px-6">
   <div className="flex justify-between items-center mb-8"> 
  <div className="text-left"> 
    <h1 className="text-2xl font-bold text-blue-900">Biens en vedette</h1> 
    <p className="text-gray-600"> Découvrez notre sélection de propriétés d'exception </p> 
    </div> 
    <div> 
      <button className="bg-white text-blue-900 px-4 py-2 border-2 border-blue-900 rounded-md hover:bg-blue-900 hover:text-white transition"> Voir tout </button>
       </div> 
       </div>






      {/* ici tu fais ton .map(properties) */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {properties.map((property) => (
    <div
      key={property.id}
      className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden group hover:shadow-lg transition"
    >
      {/* Image */}
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="h-60 w-full object-cover transform transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badge */}
        <span className="absolute top-2 left-2 bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded">
          À Louer
        </span>

        {/* Favori */}
        <HeartOutline className="h-8 w-8 text-gray-700 top-2 right-2 absolute bg-white p-1 rounded-full shadow hover:text-red-500 transition" />
      </div>

      {/* Infos */}
      <div className="p-4 text-left">
        <h3 className="text-lg font-semibold text-gray-800">{property.title}</h3>
        <p className="flex items-center text-gray-500">
          <MapPinIconOutline className="h-5 w-5 text-gray-500" /> {property.location}
        </p>

        <div className="flex gap-4 mt-3 text-gray-700">
          <div className="flex items-center gap-1">
            <FaBed className="h-5 w-5 text-gray-500" />
            <span>{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <FaBath className="h-5 w-5 text-gray-500" />
            <span>{property.bathrooms}</span>
          </div>
          <span className="text-gray-500">{property.surface}</span>
        </div>

        <hr className="border-gray-300 my-4" />

        <p className="text-blue-600">{property.price}</p>
      </div>
    </div>
  ))}
</div>
</div>


<div className="flex flex-col gap-3 pt-7 min-h-100 items-center justify-center  px-4 py-12 bg-gray-200">
  <h2 className="text-3xl">Pourquoi choisir LandKo ?</h2>
  <p>Nous vous offrons les meilleures solutions pour tous vos besoins immobiliers</p>

  <div className="min-w-90  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-6">
    {avantages.map((avantage) => (
      <div
        key={avantage.id}
        className="flex flex-col text-center items-center  bg-white border border-gray-300 px-15 py-8 rounded-2xl shadow hover:shadow-lg transition"
      >
        <avantage.icon className="h-8 w-8 text-blue-700 bg-blue-100 p-1 rounded-full shadow" /><br />
        <h2 className="text-2xl">{avantage.title}</h2><br />
        <p>{avantage.description}</p>
      </div>
    ))}
  </div>
</div>


<div className="flex flex-col gap-3 pt-7 text-center items-center min-h-80 justify-center  px-4 py-12 bg-blue-600">
    <h2 className="text-2xl text-white ">Prêt à trouver votre prochain bien ?</h2>
    <p className="text-blue-200">Inscrivez-vous dès aujourd'hui et accédez à des milliers d'annonces exclusives</p>
    <div className="flex gap-3">
      <button className="w-40 cursor-pointer hover:bg-blue-100 transform transition-transform bg-white px-2 py-2 rounded-lg text-black">Créer un compte</button>
      <button className="w-40 cursor-pointer transform transition-transform bg-blue-600 border hover:border-blue-600 hover:bg-white hover:text-blue-600 border-white text-white px-2 py-2 rounded-lg">En savoir plus</button>
    </div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-900 py-4 px-7">
    <div>
      <h1 className="text-2xl text-white py-2.5">Légal</h1>
      <ul>
        <li><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        
      </ul>
    </div>
    <div>
      <h1 className="text-2xl text-white py-2.5">Légal</h1>
      <ul>
        <li><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        
      </ul>
    </div>
    <div>
      <h1 className="text-2xl text-white py-2.5">Légal</h1>
      <ul>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        
      </ul>
    </div>
    <div>
      <h1 className="text-2xl text-white py-2.5">Légal</h1>
      <ul>
        <li><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        <li ><a  className="text-white tex" href=""> Mentions légales</a></li>
        
      </ul>
    </div>
</div>
    </section>
  );
}
