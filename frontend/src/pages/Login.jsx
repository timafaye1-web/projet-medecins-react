import "../styles/login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    // provisoire (on branchera Mongo après)
    if (email && password) {
      navigate("/dossiers");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Se connecter</h2>

        <form onSubmit={submit}>
          <input
            type="email"
            placeholder="Adresse e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Connexion</button>
        </form>
      </div>
    </div>
  );
}

export default Login;