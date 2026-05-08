import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // 🔥 IMPORTANTE

export default function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth(); // 🔥 pega logout

  const link = (to, label) => (
    <Link className={pathname === to ? "active" : ""} to={to}>
      {label}
    </Link>
  );

  // 🔥 FUNÇÃO SAIR
  const handleLogout = async () => {
    await logout();
    navigate("/"); // volta pro login/home
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <img src="/logo.jpg" alt="Logo" />
      </div>

      {link("/admin", "Dashboard")}
      {link("/admin/produtos", "Produtos")}
      {link("/admin/pedidos", "Pedidos")}
      {link("/admin/usuarios", "Usuários")}
      {link("/admin/transacoes", "Transações")}

      {/* 🔥 BOTÃO FUNCIONANDO */}
      <button className="logout" onClick={handleLogout}>
        Sair
      </button>

    </aside>
  );
}