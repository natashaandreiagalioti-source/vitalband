import { useAuth } from "../../context/AuthContext";

export default function Topbar() {
  const { user } = useAuth();

  return (
    <div className="topbar">
      <span>Painel Administrativo</span>

      <div className="user">
        <div className="avatar">
          {user?.nome?.charAt(0) || "A"}
        </div>
        <span>{user?.nome || "Administrador"}</span>
      </div>
    </div>
  );
}