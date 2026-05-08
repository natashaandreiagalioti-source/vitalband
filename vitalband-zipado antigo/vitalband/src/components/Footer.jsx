export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* ESQUERDA */}
        <div className="footer-col left">
          <p>© 2025 VitalBand</p>
          <p>contato@vitalband.com</p>
          <p>vitalband.com.br</p>
        </div>

        {/* CENTRO */}
        <div className="footer-col center">
          <p>(11) 98706-4321</p>
          <p>23 | Caçapava SP</p>
        </div>

        {/* DIREITA */}
        <div className="footer-col right">
          <h4>Aplicativos</h4>
          <p>Android</p>
          <p>iOS</p>
        </div>

      </div>

    </footer>
  );
}