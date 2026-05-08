import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Produtos() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("");
  const [preco, setPreco] = useState("");
  const [ordenar, setOrdenar] = useState("");
  const [favoritos, setFavoritos] = useState([]);

  // 🔥 PRODUTOS FIXOS (SEM DUPLICAÇÃO)
  const produtos = [
    {
      id: 1,
      nome: "Sensor de Pressão Portátil",
      desc: "Mede a pressão de onde estiver",
      preco: 189.99,
      categoria: "saude",
      img: "/p2.jpg",
      nota: 4.7
    },
    {
      id: 2,
      nome: "Relógio Inteligente",
      desc: "Monitoramento cardíaco e pressão",
      preco: 299.99,
      categoria: "relogio",
      img: "/p1.jpg",
      nota: 4.9
    },
    {
      id: 3,
      nome: "Kit Pulseiras",
      desc: "Cores variadas",
      preco: 59.9,
      categoria: "acessorio",
      img: "/p3.jpg",
      nota: 4.9
    },
    {
      id: 4,
      nome: "Pulseira Colorida",
      desc: "6 cores disponíveis",
      preco: 14.9,
      categoria: "acessorio",
      img: "/p4.jpg",
      nota: 4.9
    }
  ];

  // ❤️ FAVORITOS
  const toggleFavorito = (id, e) => {
    e.stopPropagation();
    setFavoritos((prev) =>
      prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id]
    );
  };

  // 🛒 CARRINHO
  const addCarrinho = (produto, e) => {
    e.stopPropagation();

    addToCart({
      id: produto.id,
      name: produto.nome,
      price: produto.preco,
      image: produto.img
    });

    alert("Produto adicionado ao carrinho!");
  };

  // 🔍 FILTRO
  let filtrados = produtos.filter((p) => {
    return (
      p.nome.toLowerCase().includes(busca.toLowerCase()) &&
      (categoria ? p.categoria === categoria : true) &&
      (preco === "baixo"
        ? p.preco < 100
        : preco === "medio"
        ? p.preco >= 100 && p.preco <= 200
        : preco === "alto"
        ? p.preco > 200
        : true)
    );
  });

  // 📊 ORDENAÇÃO
  if (ordenar === "menor") {
    filtrados.sort((a, b) => a.preco - b.preco);
  } else if (ordenar === "maior") {
    filtrados.sort((a, b) => b.preco - a.preco);
  }

  return (
    <div className="produtos-page">

      <Navbar />

      <div className="produtos-hero">
        <div className="produtos-hero-content">
          <h1>Produtos 💙</h1>
          <p>Confira nossos produtos e escolha o melhor para sua saúde.</p>
        </div>
      </div>

      <div className="filtros">

        <select onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Categoria</option>
          <option value="saude">Saúde</option>
          <option value="relogio">Relógios</option>
          <option value="acessorio">Acessórios</option>
        </select>

        <select onChange={(e) => setPreco(e.target.value)}>
          <option value="">Preço</option>
          <option value="baixo">Até R$100</option>
          <option value="medio">R$100 - R$200</option>
          <option value="alto">+ R$200</option>
        </select>

        <select onChange={(e) => setOrdenar(e.target.value)}>
          <option value="">Ordenar</option>
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
        </select>

        <input
          type="text"
          placeholder="Buscar produtos..."
          onChange={(e) => setBusca(e.target.value)}
        />

      </div>

      <div className="produtos-container">

        {filtrados.map((p) => (
          <div
            className="produto-card"
            key={p.id}
            onClick={() => navigate(`/produto/${p.id}`)}
          >

            <div
              className="favorito"
              onClick={(e) => toggleFavorito(p.id, e)}
            >
              {favoritos.includes(p.id) ? "❤️" : "🤍"}
            </div>

            <img src={p.img} alt={p.nome} />

            <h3>{p.nome}</h3>
            <p>{p.desc}</p>

            <div className="avaliacao">
              ⭐⭐⭐⭐⭐ <span>{p.nota}</span>
            </div>

            <div className="preco">
              R$ {p.preco.toFixed(2)}
            </div>

            <button
  className="btn-primary"
  onClick={(e) => addCarrinho(p, e)}
>
  🛒 Adicionar ao Carrinho
</button>
          </div>
        ))}

      </div>

      <Footer />

    </div>
  );
}