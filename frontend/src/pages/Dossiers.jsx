import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Dossiers.css";

function Dossiers() {
  const [dossiers, setDossiers] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    age: "",
    sexe: "",
    diagnostic: "",
  });

  const fetchDossiers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dossiers", { withCredentials: true });
      setDossiers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`http://localhost:5000/api/dossiers/${editing}`, formData, { withCredentials: true });
      } else {
        await axios.post("http://localhost:5000/api/dossiers", formData, { withCredentials: true });
      }
      setFormData({ nom: "", prenom: "", age: "", sexe: "", diagnostic: "" });
      setFormVisible(false);
      setEditing(null);
      fetchDossiers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (dossier) => {
    setFormData({
      nom: dossier.nom,
      prenom: dossier.prenom,
      age: dossier.age,
      sexe: dossier.sexe,
      diagnostic: dossier.diagnostic,
    });
    setEditing(dossier._id);
    setFormVisible(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce dossier ?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/dossiers/${id}`, { withCredentials: true });
      setDossiers(dossiers.filter(d => d._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDossiers();
  }, []);

  return (
    <div className="dossiers-container">
      {/* Barre bleue */}
      <div className="header-bar">
        <h1>Dossiers Patients</h1>
        <button className="btn add-btn" onClick={() => setFormVisible(!formVisible)}>
          {formVisible ? "Fermer" : "Ajouter un patient"}
        </button>
      </div>

      {/* Formulaire ajout / modification */}
      {formVisible && (
        <form className="dossier-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input type="text" placeholder="Nom" value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} required />
            <input type="text" placeholder="Prénom" value={formData.prenom} onChange={e => setFormData({...formData, prenom: e.target.value})} required />
          </div>
          <div className="form-row">
            <input type="number" placeholder="Âge" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} required />
            <select value={formData.sexe} onChange={e => setFormData({...formData, sexe: e.target.value})} required>
              <option value="">Sexe</option>
              <option value="Homme">Homme</option>
              <option value="Femme">Femme</option>
            </select>
          </div>
          <textarea placeholder="Diagnostic" value={formData.diagnostic} onChange={e => setFormData({...formData, diagnostic: e.target.value})} required />
          <button type="submit" className="btn submit-btn">{editing ? "Modifier" : "Ajouter"}</button>
        </form>
      )}

      {/* Liste des dossiers */}
      <div className="dossiers-list">
        {dossiers.length === 0 && <p>Aucun dossier pour le moment.</p>}
        {dossiers.map(dossier => (
          <div className="dossier-card" key={dossier._id}>
            <div className="patient-info">
              <p><strong>Nom:</strong> {dossier.nom}</p>
              <p><strong>Prénom:</strong> {dossier.prenom}</p>
              <p><strong>Âge:</strong> {dossier.age}</p>
              <p><strong>Sexe:</strong> {dossier.sexe}</p>
            </div>
            <div className="diagnostic">
              <strong>Diagnostic:</strong>
              <p>{dossier.diagnostic}</p>
            </div>
            <div className="btn-group">
              <button className="btn edit-btn" onClick={() => handleEdit(dossier)}>Modifier</button>
              <button className="btn delete-btn" onClick={() => handleDelete(dossier._id)}>Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dossiers;