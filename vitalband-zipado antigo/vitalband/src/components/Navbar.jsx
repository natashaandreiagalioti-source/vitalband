import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const links = [
    { path: "/home", label: "Início" },
    { path: "/sobre", label: "Sobre" },
    { path: "/contato", label: "Contato" },
    { path: "/produtos", label: "Produtos" },
    { path: "/carrinho", label: `Carrinho (${totalItems})` },
    { path: "/pedidos", label: "Meus Pedidos" },
  ];

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/"); // 🔥 volta pro login
  };

  return (
    <div className="navbar">

      {/* LOGO */}
      <div className="nav-left" onClick={() => navigate("/home")}>
        <img src="/logo.jpg" alt="Logo" />
      </div>

      {/* LINKS */}
      <div className="nav-center">
        {links.map((item) => (
          <span
            key={item.path}
            className={location.pathname === item.path ? "active" : ""}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </span>
        ))}
      </div>

      {/* USER */}
      <div className="nav-right">

        <div className="user-box" onClick={() => setOpen(!open)}>
          {user?.foto ? (
            <img src={user.foto} className="avatar-img" />
          ) : (
            <div className="avatar">
              {user?.nome?.charAt(0) || "U"}
            </div>
          )}

          <div className="user-info">
            <strong>{user?.nome || "Usuário"}</strong>
            <span>{user?.email || "Sem info"}</span>
          </div>
        </div>

        {/* DROPDOWN */}
        {open && (
          <div className="dropdown">

            <span onClick={() => {
              navigate("/perfil");
              setOpen(false);
            }}>
              Meu Perfil
            </span>

            {/* 🔥 SÓ ADMIN VÊ */}
            {user?.role === "admin" && (
              <span onClick={() => {
                navigate("/admin");
                setOpen(false);
              }}>
                Painel Admin
              </span>
            )}

            <span onClick={handleLogout}>
              Sair
            </span>

          </div>
        )}

      </div>
    </div>
  );
}