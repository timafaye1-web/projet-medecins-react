// backend/models/Dossier.js
const mongoose = require("mongoose");

const dossierSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  age: { type: Number, required: true },
  sexe: { type: String, required: true },
  diagnostic: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Dossier", dossierSchema);