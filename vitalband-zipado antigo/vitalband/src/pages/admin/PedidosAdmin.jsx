import AdminLayout from "../../components/admin/AdminLayout";
import { useAdmin } from "../../context/AdminContext";

export default function PedidosAdmin() {
  const { pedidos, updateStatusPedido } = useAdmin();

  return (
    <AdminLayout>
      <h1 className="admin-title">Pedidos</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {pedidos.map((p) => (
            <tr key={p.id}>
              <td>#{p.id}</td>
              <td>{p.cliente}</td>
              <td>R$ {p.total}</td>

              <td>
                <select
                  className={`status-select ${p.status}`}
                  value={p.status}
                  onChange={(e) =>
                    updateStatusPedido(p.id, e.target.value)
                  }
                >
                  <option value="processando">Processando</option>
                  <option value="enviado">Enviado</option>
                  <option value="transporte">Em transporte</option>
                  <option value="entregue">Entregue</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}