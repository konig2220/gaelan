import React from "react";
import Navbar from "./comptement/navbar"; 
import Accueil from "./comptement/accueil"; 
import ContentAccueil from "./comptement/contenuAccueil"; // <-- correction

function App() {
  return (
    <div>
      <Navbar />
      <Accueil />
      <ContentAccueil />
    </div>
  );
}

export default App;
