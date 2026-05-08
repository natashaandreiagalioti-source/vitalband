import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [pedidoSelecionado, setPedidoSelecionado] = useState(null);

  useEffect(() => {
    const carregarPedidos = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data } = await supabase
        .from("pedidos")
        .select("*")
        .eq("user_id", user.id)
        .order("id", { ascending: false });

      if (data) setPedidos(data);
    };

    carregarPedidos();

    const interval = setInterval(carregarPedidos, 1000);
    return () => clearInterval(interval);
  }, []);

  const getProgress = (status) => {
    if (status === "aguardando_pagamento") return 10;
    if (status === "pago") return 25;
    if (status === "processando") return 40;
    if (status === "enviado") return 65;
    if (status === "transporte") return 85;
    if (status === "entregue") return 100;
    return 0;
  };

  const getStatusLabel = (status) => {
    if (status === "aguardando_pagamento") return "Aguardando pagamento";
    if (status === "pago") return "Pago";
    if (status === "processando") return "Processando";
    if (status === "enviado") return "Enviado";
    if (status === "transporte") return "Em transporte";
    if (status === "entregue") return "Entregue";
    if (status === "expirado") return "Expirado";
    return status;
  };

  const pagarPedido = async (id) => {
    await supabase
      .from("pedidos")
      .update({ status: "pago" })
      .eq("id", id);
  };

  const getTempoRestante = (expires_at) => {
    if (!expires_at) return "";

    const diff = new Date(expires_at) - new Date();

    if (diff <= 0) return "Expirado";

    const min = Math.floor(diff / 60000);
    const sec = Math.floor((diff % 60000) / 1000);

    return `${min}:${sec.toString().padStart(2, "0")}`;
  };

  const getLocalizacao = (status) => {
    if (status === "processando") return "Centro de distribuição";
    if (status === "enviado") return "Saiu do armazém";
    if (status === "transporte") return "Em rota de entrega";
    if (status === "entregue") return "Entregue ao cliente";
    return "Aguardando processamento";
  };

  return (
    <div className="pedidos-page">

      <Navbar />

      <div className="pedidos-hero">
        <div className="pedidos-hero-content">
          <h1>Meus Pedidos 💙</h1>
          <p>Acompanhe seus pedidos e entregas</p>
        </div>
      </div>

      <div className="pedidos-container">

        {pedidos.length === 0 && (
          <p className="pedido-vazio">Você ainda não fez pedidos.</p>
        )}

        {pedidos.map((pedido) => {
          const progresso = getProgress(pedido.status);

          return (
            <div key={pedido.id} className="pedido-card">

              <div className="pedido-top">
                <div>
                  <h3>Pedido #{pedido.id}</h3>
                  <span>
                    {new Date(pedido.created_at).toLocaleDateString()}
                  </span>
                </div>

                <span className={`status ${pedido.status}`}>
                  {getStatusLabel(pedido.status)}
                </span>
              </div>

              <p className="pedido-itens">
                {pedido.itens?.map(i => i.name).join(", ")}
              </p>

              <div className="timeline">
                <div className="linha">
                  <div
                    className="progresso"
                    style={{ width: `${progresso}%` }}
                  ></div>
                </div>

                <div className="steps">
                  <span className={progresso >= 25 ? "active" : ""}>Pago</span>
                  <span className={progresso >= 40 ? "active" : ""}>Processando</span>
                  <span className={progresso >= 65 ? "active" : ""}>Enviado</span>
                  <span className={progresso === 100 ? "active" : ""}>Entregue</span>
                </div>
              </div>

              {pedido.status === "aguardando_pagamento" && (
                <div style={{ marginTop: 10 }}>
                  <p>
                     Tempo restante:{" "}
                    <strong>
                      {getTempoRestante(pedido.expires_at)}
                    </strong>
                  </p>

                  <button
                    className="btn-finalizar"
                    onClick={() => pagarPedido(pedido.id)}
                  >
                     Pagar agora
                  </button>
                </div>
              )}

              <div className="pedido-bottom">

                <div>
                  <strong>Total:</strong> R$ {pedido.total?.toFixed(2)}
                </div>

                <div>
                  <strong>ID:</strong> {pedido.id}
                </div>

                <button
                  className="btn-rastrear"
                  onClick={() => setPedidoSelecionado(pedido)}
                >
                  Rastrear Pedido
                </button>

              </div>

            </div>
          );
        })}

      </div>

      {pedidoSelecionado && (
        <div className="modal-rastreio">
          <div className="modal-content mapa-modal">

            <h2>Rastreamento do Pedido #{pedidoSelecionado.id}</h2>

            <div className="mapa-box">
              <img src="/mapa.jpg" alt="mapa" className="mapa-img" />
              <div className="rota"></div>
              <div className="caminhao">🚚</div>
            </div>

            <p>
              <strong>Status:</strong> {getStatusLabel(pedidoSelecionado.status)}
            </p>

            <p>
              <strong>Local:</strong> {getLocalizacao(pedidoSelecionado.status)}
            </p>

           <button 
  className="btn-primary"
  onClick={() => setPedidoSelecionado(null)}
>
  Fechar
</button>

          </div>
        </div>
      )}

      <Footer />

    </div>
  );
}