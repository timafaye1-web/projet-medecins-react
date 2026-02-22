import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/form.css";

function AddDossier() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ nom: "", age: "", sexe: "Homme", diagnostic: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/dossiers", form);
    navigate("/");
  };

  return (
    <div className="medical-container">
      <h2>Ajouter un Dossier</h2>
      <form className="medical-form" onSubmit={handleSubmit}>
        <input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
        <select name="sexe" value={form.sexe} onChange={handleChange}>
          <option value="Homme">Homme</option>
          <option value="Femme">Femme</option>
        </select>
        <input name="diagnostic" placeholder="Diagnostic" value={form.diagnostic} onChange={handleChange} required />
        <button type="submit" className="btn-primary btn-large">Ajouter</button>
      </form>
    </div>
  );
}

export default AddDossier;