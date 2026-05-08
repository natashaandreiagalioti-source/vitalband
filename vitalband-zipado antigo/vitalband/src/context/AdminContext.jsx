import { createContext, useContext, useState, useEffect } from "react";

const AdminContext = createContext();

export function AdminProvider({ children }) {

  const [produtos, setProdutos] = useState(() => {
    try {
      const saved = localStorage.getItem("produtos");
      return saved ? JSON.parse(saved) : [
        {
          id: 1,
          nome: "Relógio Inteligente",
          desc: "Monitoramento cardíaco",
          preco: 299,
          categoria: "relogio",
          img: "/p2.jpg",
          nota: 4.9
        }
      ];
    } catch {
      return [];
    }
  });

  const [pedidos, setPedidos] = useState(() => {
    try {
      const saved = localStorage.getItem("pedidos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("produtos", JSON.stringify(produtos));
  }, [produtos]);

  useEffect(() => {
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
  }, [pedidos]);

  const addProduto = (novo) => {
    setProdutos((prev) => [
      ...prev,
      {
        ...novo,
        id: Date.now(),
        nota: 4.5
      }
    ]);
  };
  // 🔥 UPLOAD BASE64
const handleImageUpload = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
};

  const deleteProduto = (id) => {
    setProdutos((prev) => prev.filter((p) => p.id !== id));
  };

  const updateProduto = (id, dadosAtualizados) => {
    setProdutos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...dadosAtualizados } : p
      )
    );
  };

  const addPedido = (pedido) => {
    setPedidos((prev) => [
      ...prev,
      { ...pedido, id: Date.now(), status: "processando" }
    ]);
  };

  const updateStatusPedido = (id, status) => {
    setPedidos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status } : p
      )
    );
  };

  return (
    <AdminContext.Provider
    
      value={{
        produtos: produtos || [], // 🔥 BLINDAGEM
        pedidos: pedidos || [],
        handleImageUpload,

        addProduto,
        deleteProduto,
        updateProduto,

        addPedido,
        updateStatusPedido
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

// 🔥 BLINDAGEM DO HOOK (IMPEDIR QUEBRA)
export const useAdmin = () => {
  const context = useContext(AdminContext);

  if (!context) {
    return {
      produtos: [],
      pedidos: [],
      addProduto: () => {},
      deleteProduto: () => {},
      updateProduto: () => {},
      addPedido: () => {},
      updateStatusPedido: () => {}
    };
  }

  return context;
};