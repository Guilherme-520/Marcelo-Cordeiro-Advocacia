"use client";

import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <h3>Marcelo Cordeiro</h3>
                        <p style={{ opacity: 0.8, marginBottom: "20px" }}>
                            Advocacia especializada com foco na resolução de conflitos e segurança jurídica.
                        </p>
                        <div style={{ display: "flex", gap: "15px" }}>
                            <a href="#" aria-label="Instagram">
                                {/* Icons would ideally use a library, but relying on Global CSS loading FontAwesome for now or SVG */}
                                <i className="fab fa-instagram fa-lg"></i>
                            </a>
                            <a href="#" aria-label="LinkedIn">
                                <i className="fab fa-linkedin fa-lg"></i>
                            </a>
                            <a href="#" aria-label="Facebook">
                                <i className="fab fa-facebook fa-lg"></i>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h3>Links Rápidos</h3>
                        <ul className="footer-links">
                            <li>
                                <Link href="/">Home</Link>
                            </li>
                            <li>
                                <Link href="/real-estate">Direito Imobiliário</Link>
                            </li>
                            <li>
                                <Link href="/criminal">Direito Criminal</Link>
                            </li>
                            <li>
                                <Link href="/family">Direito de Família</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3>Contato</h3>
                        <ul className="footer-links">
                            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <i className="fas fa-phone-alt"></i> <span>(11) 96690-3722</span>
                            </li>
                            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <i className="fas fa-envelope"></i> <span>contato@marcelocordeiro.adv.br</span>
                            </li>
                            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <i className="fas fa-map-marker-alt"></i> <span>São Paulo - SP</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    <p>&copy; {currentYear} Marcelo Cordeiro. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
