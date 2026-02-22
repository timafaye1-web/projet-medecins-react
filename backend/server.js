require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const dossierRoutes = require("./routes/dossier");

const app = express();

// --- Middleware ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Autoriser React à accéder au backend
app.use(cors({
  origin: "http://localhost:5173", // ton frontend en dev
  credentials: true
}));

// Sessions
app.use(session({
  secret: "secret-medecin",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

// --- MongoDB ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connecté"))
  .catch(err => console.error("❌ Erreur MongoDB :", err));

// --- Routes API ---
app.use("/api/auth", authRoutes);
app.use("/api/dossiers", dossierRoutes);

// --- Production build React ---
const frontendPath = path.join(__dirname, "frontend/dist");
app.use(express.static(frontendPath));

// Catch-all pour React : utiliser un regex compatible
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// --- Lancer serveur ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`));