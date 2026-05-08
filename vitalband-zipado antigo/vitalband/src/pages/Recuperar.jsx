import { useNavigate } from "react-router-dom";

export default function Recuperar() {
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <div className="auth-left"></div>

      <div className="auth-right">
        <div className="auth-box">

          <img src="/logo.jpg" className="logo" />

          <h2>Redefinir senha</h2>
          <p>Digite seu email para recuperar acesso</p>

          <div className="input">
            <input placeholder="Email" />
          </div>

          <button className="btn-main" onClick={() => navigate("/")}>
            Enviar
          </button>

        </div>
      </div>
    </div>
  );
}