// backend/routes/dossier.js
const express = require("express");
const router = express.Router();
const Dossier = require("../models/Dossier");

// GET tous les dossiers
router.get("/", async (req, res) => {
  try {
    const dossiers = await Dossier.find();
    res.json(dossiers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST ajouter un dossier
router.post("/", async (req, res) => {
  const { nom, prenom, age, sexe, diagnostic } = req.body;
  const newDossier = new Dossier({ nom, prenom, age, sexe, diagnostic });
  try {
    const saved = await newDossier.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT modifier un dossier
router.put("/:id", async (req, res) => {
  try {
    const updated = await Dossier.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE supprimer un dossier
router.delete("/:id", async (req, res) => {
  try {
    await Dossier.findByIdAndDelete(req.params.id);
    res.json({ message: "Dossier supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;