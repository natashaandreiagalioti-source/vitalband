import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { supabase } from "../services/supabase";
import { useNavigate } from "react-router-dom";

export default function Carrinho() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const [cep, setCep] = useState("");
  const [frete, setFrete] = useState(null);

  const calcularFrete = () => {
    if (cep.length < 8) {
      alert("Digite um CEP válido");
      return;
    }

    const valor = 19.9;
    setFrete(valor);
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const total = subtotal + (frete || 0);

  // 🔥 FINALIZAR COMPRA REAL (CORRIGIDO)
  const finalizarCompra = async () => {
    // 🔥 pega usuário correto do localStorage
    const userData = JSON.parse(localStorage.getItem("user"));
    const user_id = userData?.id;

    if (!user_id) {
      alert("Faça login para continuar");
      navigate("/");
      return;
    }

    if (cart.length === 0) {
      alert("Carrinho vazio");
      return;
    }

    const { error } = await supabase
      .from("pedidos")
      .insert([
        {
          user_id,
          total,
          status: "processando",
          itens: cart
        }
      ]);

    if (error) {
      console.log(error);
      alert("Erro ao finalizar pedido");
      return;
    }

    alert("Pedido realizado com sucesso!");

    clearCart();
    navigate("/pedidos");
  };

  return (
    <div className="carrinho-page">

      <Navbar />

      <div className="hero-global">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Seu Carrinho 💙</h1>
            <p>Confira seus produtos e finalize sua compra com segurança.</p>
          </div>
        </div>
      </div>

      <div className="carrinho-container">

        <div className="carrinho-produtos">

          <div className="header">
            <span>Produto</span>
            <span>Preço</span>
            <span>Quantidade</span>
            <span>Subtotal</span>
          </div>

          {cart.length === 0 && (
            <p className="carrinho-vazio">Seu carrinho está vazio 🛒</p>
          )}

          {cart.map(item => (
            <div className="item" key={item.id}>

              <div className="item-info">
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.name}</h3>
                  <p>Produto selecionado</p>
                </div>
              </div>

              <span>R$ {item.price.toFixed(2)}</span>

              <div className="item-quantidade">
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
              </div>

              <span>R$ {(item.price * item.quantity).toFixed(2)}</span>

              <span
                className="remover"
                onClick={() => removeFromCart(item.id)}
              >
                Remover
              </span>

            </div>
          ))}

          <div className="cupom">
            <span>Cupom</span>
            <input placeholder="Digite seu cupom" />
            <button>Aplicar</button>
          </div>

        </div>

        <div className="resumo">

          <h3>Resumo do Pedido</h3>

          <div className="resumo-linha">
            <span>Subtotal</span>
            <span>R$ {subtotal.toFixed(2)}</span>
          </div>

          <div className="frete-box">
            <input
              placeholder="Digite seu CEP"
              value={cep}
              onChange={(e) => setCep(e.target.value)}
            />
            <button onClick={calcularFrete}>Calcular</button>
          </div>

          <div className="resumo-linha">
            <span>Frete</span>
            <span>
              {frete ? `R$ ${frete.toFixed(2)}` : "A calcular"}
            </span>
          </div>

          <div className="resumo-total">
            <strong>Total</strong>
            <strong>R$ {total.toFixed(2)}</strong>
          </div>

         <button
  className="btn-finalizar"
  onClick={() => navigate("/checkout")}
>
  Finalizar Compra
</button>

        </div>

      </div>

      <Footer />

    </div>
  );
}