import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>

      <Navbar />

      {/* HERO */}
      <div className="home-hero">

        <div className="overlay" />

        <div className="home-content">
          <h1>VitalBand</h1>
          <p>Monitoramento inteligente para segurança no trabalho</p>

          <button onClick={() => navigate("/sobre")}>
            Saiba mais
          </button>
        </div>

      </div>

      <Footer />

    </div>
  );
}