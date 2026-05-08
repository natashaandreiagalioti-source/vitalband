import AdminLayout from "../../components/admin/AdminLayout";
import { useAdmin } from "../../context/AdminContext";
import { useState } from "react";

export default function TransacoesAdmin() {
  const { pedidos } = useAdmin();

  const [filtro, setFiltro] = useState("");

  // 🔥 transforma pedidos em transações
  const transacoes = pedidos.map((p) => ({
    id: p.id,
    valor: p.total,
    status:
      p.status === "entregue"
        ? "pago"
        : p.status === "processando"
        ? "pendente"
        : "cancelado"
  }));

  // 🔍 filtro
  const filtradas = filtro
    ? transacoes.filter((t) => t.status === filtro)
    : transacoes;

  // 💰 total
  const total = filtradas.reduce((acc, t) => acc + (t.valor || 0), 0);

  return (
    <AdminLayout>
      <h1 className="admin-title">Transações</h1>

      {/* FILTRO */}
      <div className="admin-filtros">
        <select onChange={(e) => setFiltro(e.target.value)}>
          <option value="">Todas</option>
          <option value="pago">Pago</option>
          <option value="pendente">Pendente</option>
          <option value="cancelado">Cancelado</option>
        </select>
      </div>

      {/* TOTAL */}
      <div className="admin-card" style={{ marginBottom: "20px" }}>
        <h3>Total</h3>
        <p>R$ {total.toFixed(2)}</p>
      </div>

      {/* TABELA */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Valor</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filtradas.map((t) => (
            <tr key={t.id}>
              <td>#{t.id}</td>
              <td>R$ {t.valor}</td>

              <td className={`status ${t.status}`}>
                {t.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}