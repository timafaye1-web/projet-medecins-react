import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dossiers from "./pages/Dossiers";
import AddDossier from "./pages/AddDossier";
import EditDossier from "./pages/EditDossier";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dossiers" element={<Dossiers />} />
        <Route path="/dossiers/ajouter" element={<AddDossier />} />
        <Route path="/dossiers/edit/:id" element={<EditDossier />} />
      </Routes>
    </Router>
  );
}

export default App;