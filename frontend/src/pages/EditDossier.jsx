import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/form.css";

function EditDossier() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nom: "",
    age: "",
    sexe: "Homme",
    diagnostic: ""
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/dossiers/${id}`)
      .then(res => setForm(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/dossiers/${id}`, form);
      navigate("/"); // retour à la liste
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1 className="title">Modifier le Dossier Patient</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>Nom</label>
        <input
          name="nom"
          value={form.nom}
          onChange={handleChange}
          placeholder="Nom complet"
          required
        />

        <label>Âge</label>
        <input
          type="number"
          name="age"
          value={form.age}
          onChange={handleChange}
          placeholder="Âge"
          required
        />

        <label>Sexe</label>
        <select name="sexe" value={form.sexe} onChange={handleChange}>
          <option value="Homme">Homme</option>
          <option value="Femme">Femme</option>
        </select>

        <label>Diagnostic</label>
        <input
          name="diagnostic"
          value={form.diagnostic}
          onChange={handleChange}
          placeholder="Diagnostic"
          required
        />

        <div className="button-group">
          <button type="submit" className="btn btn-primary">Enregistrer</button>
          <button type="button" className="btn btn-cancel" onClick={() => navigate("/")}>
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditDossier;