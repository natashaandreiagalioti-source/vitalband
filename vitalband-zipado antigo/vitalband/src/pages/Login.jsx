import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login, user } = useAuth();

  const [tipo, setTipo] = useState("Trabalhador");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Preencha email e senha");
      return;
    }

    setLoading(true);

    const { error } = await login(email, password);

    setLoading(false);

    if (error) {
      alert("Email ou senha inválidos");
      return;
    }

    // 🔥 REDIRECIONA NA HORA (ESSENCIAL)
    if (user?.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/home");
    }
  };

  // 🔥 fallback (caso user atualize depois)
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    }
  }, [user, navigate]);

  return (
    <div className="auth-page">
      <div className="auth-left"></div>

      <div className="auth-right">
        <div className="auth-box">

          <img src="/logo.jpg" alt="Logo" className="logo" />

          <h2>Faça login</h2>
          <p>Entre na sua conta</p>

          <div className="input">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input">
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="tabs">
            {["Trabalhador", "Empresa", "Saúde"].map((t) => (
              <button
                key={t}
                className={tipo === t ? "active" : ""}
                onClick={() => setTipo(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="options">
            <label>
              <input type="checkbox" /> Lembrar de mim
            </label>

            <span onClick={() => navigate("/recuperar")}>
              Esqueci minha senha
            </span>
          </div>

          <button
            className="btn-main"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <div className="divider">
            <span>ou</span>
          </div>

          <p className="link" onClick={() => navigate("/cadastro")}>
            Criar conta
          </p>

        </div>
      </div>
    </div>
  );
}