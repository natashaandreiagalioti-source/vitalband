import Navbar from "../components/Navbar";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

export default function Produto() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const produtos = [
    {
      id: 1,
      nome: "Sensor de Pressão Portátil",
      preco: 189.99,
      imagens: ["/p1.jpg"],
      desc: "Monitore sua saúde de forma prática e precisa onde estiver.",
      detalhes:
        "Compacto, fácil de usar e ideal para acompanhar sua pressão arterial no dia a dia.",
      features: [
        "Medição rápida e precisa",
        "Tela digital de fácil leitura",
        "Compacto e portátil",
        "Memória de medições",
        "Uso doméstico"
      ]
    },
    {
      id: 2,
      nome: "VitalBand Relógio Inteligente",
      preco: 299.99,
      imagens: ["/p2.jpg"],
      desc: "Seu aliado perfeito para saúde e tecnologia.",
      detalhes:
        "Monitore seus sinais vitais em tempo real com design moderno.",
      features: [
        "Frequência cardíaca",
        "Pressão arterial",
        "Tela touchscreen",
        "Conexão com celular",
        "Bateria longa duração"
      ]
    },
    {
      id: 3,
      nome: "Kit de Pulseiras Coloridas",
      preco: 59.9,
      imagens: ["/p3.jpg"],
      desc: "Personalize seu VitalBand com estilo.",
      detalhes:
        "Kit com várias cores para combinar com qualquer ocasião.",
      features: [
        "6 pulseiras coloridas",
        "Material confortável",
        "Fácil troca",
        "Compatível com VitalBand",
        "Estilo moderno"
      ]
    },
    {
      id: 4,
      nome: "Pulseira Colorida",
      preco: 14.9,
      imagens: [
        "/p4-preto.jpg",
        "/p4-rosa.jpg",
        "/p4-vermelha.jpg",
        "/p4-verde.jpg",
        "/p4-cinza.jpg",
        "/p4-azul-escuro.jpg"
      ],
      desc: "Renove o visual do seu relógio.",
      detalhes:
        "Disponível em várias cores para combinar com seu estilo.",
      cores: [
        { nome: "Preto", cor: "#000", img: "/p4-preto.jpg" },
        { nome: "Rosa", cor: "#ff007f", img: "/p4-rosa.jpg" },
        { nome: "Vermelho", cor: "#ef4444", img: "/p4-vermelha.jpg" },
        { nome: "Verde", cor: "#22c55e", img: "/p4-verde.jpg" },
        { nome: "Cinza", cor: "#9ca3af", img: "/p4-cinza.jpg" },
        { nome: "Azul", cor: "#1e3a8a", img: "/p4-azul-escuro.jpg" }
      ],
      features: [
        "Unidade individual",
        "Diversas cores disponíveis",
        "Material leve e durável",
        "Ajuste confortável",
        "Compatível com VitalBand",
        "Fácil de trocar"
      ]
    }
  ];

  const produto = produtos.find((p) => p.id === Number(id));

  const [imagemAtual, setImagemAtual] = useState(produto?.imagens[0]);
  const [favorito, setFavorito] = useState(false);
  const [rating, setRating] = useState(0);
  const [corSelecionada, setCorSelecionada] = useState(
    produto?.cores ? produto.cores[0] : null
  );

  useEffect(() => {
    setFavorito(JSON.parse(localStorage.getItem("fav-" + id)) || false);
    setRating(Number(localStorage.getItem("rate-" + id)) || 0);
  }, [id]);

  useEffect(() => {
    localStorage.setItem("fav-" + id, JSON.stringify(favorito));
  }, [favorito]);

  useEffect(() => {
    localStorage.setItem("rate-" + id, rating);
  }, [rating]);

  // ✅ AGORA USA CONTEXT
  const addCarrinho = () => {
    addToCart({
      id: produto.id,
      name: produto.nome,
      price: produto.preco,
      image: imagemAtual,
      cor: corSelecionada?.nome
    });

    alert("Produto adicionado ao carrinho!");
  };

  if (!produto) return <h2>Produto não encontrado</h2>;

  return (
    <div className="produto-page">
      <Navbar />

      <div className="produto-container">

        <div className="galeria">
          <div className="thumbs">
            {produto.imagens.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setImagemAtual(img)}
                className={imagemAtual === img ? "active" : ""}
              />
            ))}
          </div>

          <div className="img-main">
            <img src={imagemAtual} alt={produto.nome} />
          </div>
        </div>

        <div className="produto-info">

          <div className="top-info">
            <h1>{produto.nome}</h1>

            <button
              className={`fav ${favorito ? "on" : ""}`}
              onClick={() => setFavorito(!favorito)}
            >
              ♥
            </button>
          </div>

          <div className="rating">
            {[1,2,3,4,5].map((s) => (
              <span
                key={s}
                className={s <= rating ? "on" : ""}
                onClick={() => setRating(s)}
              >
                ★
              </span>
            ))}
          </div>

          <p className="desc">{produto.desc}</p>
          <p className="detalhes">{produto.detalhes}</p>

          <h2 className="preco">R$ {produto.preco.toFixed(2)}</h2>

          {produto.cores && (
            <div className="cores">
              <p>Cor: <strong>{corSelecionada.nome}</strong></p>

              <div className="cores-lista">
                {produto.cores.map((c, i) => (
                  <div
                    key={i}
                    className={`cor ${corSelecionada.nome === c.nome ? "ativa" : ""}`}
                    style={{ background: c.cor }}
                    onClick={() => {
                      setCorSelecionada(c);
                      setImagemAtual(c.img);
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="entrega">
             Entrega: <strong>3 a 7 dias úteis</strong>
          </div>

          <button className="btn-buy" onClick={addCarrinho}>
            Adicionar ao Carrinho
          </button>

          <div className="features">
            <h3>Características</h3>
            <ul>
              {produto.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}