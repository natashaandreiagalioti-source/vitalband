import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

export default function Contato() {

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  const enviarMensagem = () => {
    if (!nome || !email || !mensagem) {
      alert("Preencha todos os campos!");
      return;
    }

    // 🔥 SIMULA ENVIO
    alert("Olá, aqui é um alerta de presença. Sua mensagem foi enviada.");

    // 🧹 LIMPA CAMPOS
    setNome("");
    setEmail("");
    setMensagem("");
  };

  return (
    <div className="contato-page">

      <Navbar />

      {/* HERO */}
      <section className="contato-hero">
        <div className="contato-hero-content">
          <h1>Fale com a gente 💙</h1>
          <p>Estamos aqui para te ajudar no que precisar</p>
        </div>
      </section>

      {/* CONTEÚDO */}
      <section className="contato-container">

        {/* FORM */}
        <div className="contato-card form fade-up">
          <h2>Envie uma mensagem</h2>

          <label>Seu nome</label>
          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <label>Seu email</label>
          <input
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Mensagem</label>
          <textarea
            placeholder="Digite sua mensagem..."
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
          />

          <button className="btn-primary" onClick={enviarMensagem}>
            Enviar Mensagem
          </button>
        </div>

        {/* INFO */}
        <div className="contato-card info fade-up delay-1">
          <h2>Informações</h2>

          <div className="info-item">
            <span>📧</span>
            <p>contato@vitalband.com</p>
          </div>

          <div className="info-item">
            <span>📞</span>
            <p>(11) 98706-4321</p>
          </div>

          <div className="info-item">
            <span>📍</span>
            <p>Caçapava - SP</p>
          </div>

          <iframe
            src="https://www.google.com/maps?q=Caçapava+SP&output=embed"
            title="mapa"
            loading="lazy"
          ></iframe>
        </div>

      </section>

      <Footer />
    </div>
  );
}