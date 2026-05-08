import AdminLayout from "../../components/admin/AdminLayout";
import { useState } from "react";

export default function UsuariosAdmin() {

  // 🔥 MOCK (depois pode ligar no AuthContext)
  const [usuarios, setUsuarios] = useState([
    {
      id: 1,
      nome: "Ana Souza",
      email: "ana@email.com",
      role: "admin",
      ativo: true
    },
    {
      id: 2,
      nome: "João Silva",
      email: "joao@email.com",
      role: "user",
      ativo: true
    }
  ]);

  // 🔄 ALTERAR ROLE
  const mudarRole = (id, novaRole) => {
    setUsuarios((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, role: novaRole } : u
      )
    );
  };

  // 🚫 BLOQUEAR / DESBLOQUEAR
  const toggleAtivo = (id) => {
    setUsuarios((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, ativo: !u.ativo } : u
      )
    );
  };

  return (
    <AdminLayout>
      <h1 className="admin-title">Usuários</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Permissão</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.nome}</td>
              <td>{u.email}</td>

              {/* ROLE */}
              <td>
                <select
                  value={u.role}
                  onChange={(e) =>
                    mudarRole(u.id, e.target.value)
                  }
                >
                  <option value="user">Usuário</option>
                  <option value="admin">Admin</option>
                </select>
              </td>

              {/* STATUS */}
              <td>
                <span className={u.ativo ? "ativo" : "inativo"}>
                  {u.ativo ? "Ativo" : "Bloqueado"}
                </span>
              </td>

              {/* AÇÕES */}
              <td>
                <button
                  className={u.ativo ? "danger" : "btn-primary"}
                  onClick={() => toggleAtivo(u.id)}
                >
                  {u.ativo ? "Bloquear" : "Ativar"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}