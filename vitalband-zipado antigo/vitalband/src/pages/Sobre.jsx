import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function Sobre() {
  const navigate = useNavigate();

  const slides = [
    { img: "/carrosel1.jpg", title: "Sobre Nós", text: "Tecnologia avançada para monitorar sua saúde em tempo real." },
    { img: "/carrosel2.jpg", title: "Monitoramento Inteligente", text: "Dados em tempo real para decisões seguras." },
    { img: "/carrosel3.jpg", title: "Prevenção de Riscos", text: "Antecipe problemas e proteja sua equipe." },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sobre-page">
      <Navbar />

      {/* HERO */}
      <section className="hero-carousel">
        {slides.map((slide, i) => (
          <div key={i} className={`slide ${i === index ? "active" : ""}`}>
            <img src={slide.img} />
            <div className="overlay" />

            <div className="hero-text">
              <h1>{slide.title}</h1>
              <p>{slide.text}</p>
            </div>
          </div>
        ))}

        <div className="dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={i === index ? "active" : ""}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="sobre-features">
        <h2>Por que escolher a VitalBand?</h2>

        <div className="features-grid">
          <div className="feature">
            <h4>💙 Monitoramento em Tempo Real</h4>
            <p>Acompanhe sinais vitais dos funcionários instantaneamente.</p>
          </div>

          <div className="feature">
            <h4>🛡️ Segurança e Prevenção</h4>
            <p>Identifique riscos antes que se tornem problemas graves.</p>
          </div>

          <div className="feature">
            <h4>⚙️ Tecnologia de ponta</h4>
            <p>Utilizamos sensores modernos e análise inteligente.</p>
          </div>
        </div>
      </section>

      {/* EQUIPE */}
      <section className="team">
        <div className="team-box">

          <h2>Nossa equipe está aqui para cuidar da sua saúde</h2>

          <div className="team-grid">

            <div className="member">
              <img src="/natasha.jpg" />
              <p>Natasha Galioti</p>
              <span>Desenvolvedora Web</span>
            </div>

            <div className="member">
              <img src="/mariaEduarda.jpg" />
              <p>Maria Eduarda</p>
              <span>Analista de Requisitos e Documentação</span>
            </div>

            <div className="member">
              <img src="/vitoria.jpg" />
              <p>Vitória Moreira</p>
              <span>Desenvolvedora Mobile</span>
            </div>

            <div className="member">
              <img src="/mariaFernanda.jpg" />
              <p>Maria Fernanda</p>
              <span>Responsável pelo visual e identidade</span>
            </div>

          </div>

          <button onClick={() => navigate("/contato")}>
            Entrar em contato
          </button>

        </div>
      </section>

      {/* PITCH */}
      <section className="pitch">
        <div className="pitch-box">
          <h2>Conheça a VitalBand na prática</h2>

          <div className="pitch-video">
  <iframe
    src="https://www.youtube.com/embed/Qv35rlUeSNQ"
    title="Pitch"
    allowFullScreen
  />
</div>
        </div>
      </section>

      <Footer />
    </div>
  );
}