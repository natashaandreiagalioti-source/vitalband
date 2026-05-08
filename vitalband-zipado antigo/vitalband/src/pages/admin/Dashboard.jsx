import AdminLayout from "../../components/admin/AdminLayout";
import { useAdmin } from "../../context/AdminContext";

export default function Dashboard() {
  const { produtos, pedidos } = useAdmin();

  const totalPedidos = pedidos.length;
  const totalProdutos = produtos.length;

  const receita = pedidos.reduce((acc, p) => acc + (p.total || 0), 0);

  const processando = pedidos.filter(p => p.status === "processando").length;
  const entregues = pedidos.filter(p => p.status === "entregue").length;

  return (
    <AdminLayout>
      <h1 className="admin-title">Dashboard</h1>

      <div className="admin-cards">

        <div className="admin-card">
          <h3>Pedidos</h3>
          <p>{totalPedidos}</p>
        </div>

        <div className="admin-card">
          <h3>Produtos</h3>
          <p>{totalProdutos}</p>
        </div>

        <div className="admin-card">
          <h3>Receita</h3>
          <p>R$ {receita.toFixed(2)}</p>
        </div>

        <div className="admin-card">
          <h3>Entregues</h3>
          <p>{entregues}</p>
        </div>

      </div>

      <div className="admin-section">
        <h2>Status dos Pedidos</h2>

        <div className="status-grid">
          <div className="status-box">
            <span>Processando</span>
            <strong>{processando}</strong>
          </div>

          <div className="status-box">
            <span>Entregues</span>
            <strong>{entregues}</strong>
          </div>
        </div>
      </div>

      <div className="admin-section">
        <h2>Últimos Pedidos</h2>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {pedidos.slice(-5).reverse().map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td>R$ {p.total?.toFixed(2)}</td>
                <td className={`status ${p.status}`}>
                  {p.status}
                </td>
              </tr>
            ))}
          </tbody>
          
        </table>
      </div>

    </AdminLayout>
  );
}