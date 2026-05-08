import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { supabase } from "../services/supabase";
import { useNavigate } from "react-router-dom";

export default function FinalizarCompra() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  // 🔥 DADOS EMPRESA
  const [empresa, setEmpresa] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [telefone, setTelefone] = useState("");

  // 📦 ENDEREÇO
  const [endereco, setEndereco] = useState("");
  const [cidade, setCidade] = useState("");
  const [cep, setCep] = useState("");
  const [loadingCep, setLoadingCep] = useState(false);

  const [pagamento, setPagamento] = useState("cartao");

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const frete = 19.9;
  const total = subtotal + frete;

  // 🔍 BUSCAR CEP
  const buscarCep = async (cep) => {
    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;

    setLoadingCep(true);

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await res.json();

      if (!data.erro) {
        setEndereco(data.logradouro || "");
        setCidade(data.localidade || "");
      }
    } catch (err) {
      console.log("Erro CEP:", err);
    }

    setLoadingCep(false);
  };

  const finalizarPedido = async () => {
  // 🔥 pega usuário direto do Supabase (corrige 90% dos bugs)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    alert("Faça login para continuar");
    navigate("/");
    return;
  }

  const user_id = user.id; // 🔥 AGORA CERTO

  if (!empresa || !cnpj || !responsavel || !telefone || !endereco || !cidade || !cep) {
    alert("Preencha todos os dados da empresa");
    return;
  }

  const { data, error } = await supabase
    .from("pedidos")
    .insert([
      {
        user_id,
        total,
        status: "aguardando_pagamento",
        itens: cart,
        endereco: `${endereco}, ${cidade} - CEP: ${cep}`,
        pagamento,
        empresa,
        cnpj,
        responsavel,
        telefone
      }
    ])
    .select();

  if (error) {
    console.log("ERRO REAL:", error);
    alert(error.message); // 🔥 agora mostra o erro de verdade
    return;
  }

  console.log("Pedido criado:", data);

  alert("Pedido criado com sucesso!");

  clearCart();
  navigate("/pedidos");
};

  return (
    <div className="checkout-page">

      <Navbar />

      <div className="finalizar-hero">
        <div className="finalizar-hero-content">
          <h1>Finalizar Pedido 💳</h1>
          <p>Revise seus dados e conclua sua compra com segurança</p>
        </div>
      </div>

      <div className="checkout-container">

        {/* FORM */}
        <div className="checkout-form">

          <h3>Dados da Empresa</h3>

          <input
            placeholder="Nome da empresa"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
          />

          <input
            placeholder="CNPJ"
            value={cnpj}
            onChange={(e) => setCnpj(e.target.value)}
          />

          <input
            placeholder="Responsável"
            value={responsavel}
            onChange={(e) => setResponsavel(e.target.value)}
          />

          <input
            placeholder="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />

          <h3>Endereço</h3>

          <input
            placeholder="CEP"
            value={cep}
            onChange={(e) => {
              setCep(e.target.value);
              buscarCep(e.target.value);
            }}
          />

          {loadingCep && <p>Buscando endereço...</p>}

          <input
            placeholder="Endereço"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
          />

          <input
            placeholder="Cidade"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
          />

          <h3>Forma de Pagamento</h3>

          <select
            value={pagamento}
            onChange={(e) => setPagamento(e.target.value)}
          >
            <option value="cartao">Cartão</option>
            <option value="pix">Pix</option>
            <option value="boleto">Boleto</option>
          </select>

        </div>

        {/* RESUMO */}
        <div className="checkout-resumo">

          <h3>Resumo</h3>

          {cart.map((item) => (
            <div key={item.id} className="resumo-item">
              <span>{item.name}</span>
              <span>
                R$ {(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="resumo-linha">
            <span>Subtotal</span>
            <span>R$ {subtotal.toFixed(2)}</span>
          </div>

          <div className="resumo-linha">
            <span>Frete</span>
            <span>R$ {frete.toFixed(2)}</span>
          </div>

          <div className="resumo-total">
            <strong>Total</strong>
            <strong>R$ {total.toFixed(2)}</strong>
          </div>

          <button className="btn-finalizar" onClick={finalizarPedido}>
            Confirmar Pedido
          </button>

        </div>

      </div>

      <Footer />
    </div>
  );
}