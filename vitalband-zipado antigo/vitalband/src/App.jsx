import { Routes, Route, Navigate } from "react-router-dom";


import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Recuperar from "./pages/Recuperar";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Produtos from "./pages/Produtos";
import Carrinho from "./pages/Carrinho";
import Contato from "./pages/Contato";
import Produto from "./pages/Produto";
import Pedidos from "./pages/Pedidos";
import Perfil from "./pages/Perfil";
import FinalizarCompra from "./pages/FinalizarCompra";

// 🔐 PROTEÇÃO
import ProtectedRoute from "./components/ProtectedRoute";

// ADMIN
import Dashboard from "./pages/admin/Dashboard";
import ProdutosAdmin from "./pages/admin/ProdutosAdmin";
import PedidosAdmin from "./pages/admin/PedidosAdmin";
import UsuariosAdmin from "./pages/admin/UsuariosAdmin";
import TransacoesAdmin from "./pages/admin/TransacoesAdmin";

export default function App() {
  return (
    <Routes>

      {/* PUBLIC */}
      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/recuperar" element={<Recuperar />} />

      <Route path="/home" element={<Home />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/produtos" element={<Produtos />} />
      <Route path="/carrinho" element={<Carrinho />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/produto/:id" element={<Produto />} />
      <Route path="/pedidos" element={<Pedidos />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/checkout" element={<FinalizarCompra />} />

      {/* 🔐 ADMIN PROTEGIDO */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly={true}>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/produtos"
        element={
          <ProtectedRoute adminOnly={true}>
            <ProdutosAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/pedidos"
        element={
          <ProtectedRoute adminOnly={true}>
            <PedidosAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/usuarios"
        element={
          <ProtectedRoute adminOnly={true}>
            <UsuariosAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/transacoes"
        element={
          <ProtectedRoute adminOnly={true}>
            <TransacoesAdmin />
          </ProtectedRoute>
        }
      />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}