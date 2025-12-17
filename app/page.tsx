import Link from "next/link";

export default function Home() {
    return (
        <main>
            <section className="hero">
                <div className="container">
                    <h1>Justiça, Ética e Compromisso</h1>
                    <p>
                        Defesa jurídica estratégica e humanizada para proteger o que é mais importante para você. Especialista em
                        Direito Imobiliário, Criminal e de Família.
                    </p>
                    <a href="https://wa.me/5511966903722" className="btn" target="_blank" rel="noopener noreferrer">
                        Falar com Advogado Agora
                    </a>
                </div>
            </section>

            <section className="section-padding bg-alt">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: "var(--spacing-lg)" }}>
                        <h2>Áreas de Atuação</h2>
                        <p style={{ maxWidth: "700px", margin: "0 auto", color: "var(--color-text-body)" }}>
                            Atuação focada na resolução eficiente de conflitos, garantindo segurança jurídica e tranquilidade para os
                            clientes.
                        </p>
                    </div>

                    <div className="services-grid">
                        <div className="service-card">
                            <i className="fas fa-home fa-3x" style={{ color: "var(--color-primary)", marginBottom: "20px" }}></i>
                            <h3>Direito Imobiliário</h3>
                            <p>
                                Segurança na compra e venda de imóveis, regularização de propriedades, despejos e contratos. Proteja seu
                                patrimônio.
                            </p>
                            <Link href="/real-estate" className="service-link">
                                Saiba Mais <i className="fas fa-arrow-right"></i>
                            </Link>
                        </div>

                        <div className="service-card">
                            <i className="fas fa-gavel fa-3x" style={{ color: "var(--color-primary)", marginBottom: "20px" }}></i>
                            <h3>Direito Criminal</h3>
                            <p>
                                Defesa técnica e discreta em inquéritos policiais, prisões em flagrante e processos criminais. Atendimento
                                urgente 24h.
                            </p>
                            <Link href="/criminal" className="service-link">
                                Saiba Mais <i className="fas fa-arrow-right"></i>
                            </Link>
                        </div>

                        <div className="service-card">
                            <i className="fas fa-users fa-3x" style={{ color: "var(--color-primary)", marginBottom: "20px" }}></i>
                            <h3>Direito de Família</h3>
                            <p>
                                Apoio jurídico empático em divórcios, guarda de filhos, pensão e inventários. Soluções que preservam as
                                relações.
                            </p>
                            <Link href="/family" className="service-link">
                                Saiba Mais <i className="fas fa-arrow-right"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding" style={{ backgroundColor: "white" }}>
                <div className="container slide-content">
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--spacing-lg)" }}>
                        <div style={{ flex: 1, minWidth: "300px" }}>
                            <h2>Sobre Marcelo Cordeiro</h2>
                            <p style={{ marginBottom: "var(--spacing-md)" }}>
                                Advogado experiente, pautado pela ética e pelo compromisso inegociável com os direitos de seus clientes.
                                Entendemos que por trás de cada processo existe uma história e uma necessidade de justiça.
                            </p>
                            <ul style={{ marginBottom: "var(--spacing-md)" }}>
                                <li style={{ marginBottom: "10px" }}>
                                    <i className="fas fa-check" style={{ color: "var(--color-accent)", marginRight: "10px" }}></i>{" "}
                                    Atendimento Personalizado
                                </li>
                                <li style={{ marginBottom: "10px" }}>
                                    <i className="fas fa-check" style={{ color: "var(--color-accent)", marginRight: "10px" }}></i>{" "}
                                    Transparência Total
                                </li>
                                <li style={{ marginBottom: "10px" }}>
                                    <i className="fas fa-check" style={{ color: "var(--color-accent)", marginRight: "10px" }}></i>{" "}
                                    Estratégia Focada em Resultados
                                </li>
                            </ul>
                            <a href="https://wa.me/5511966903722" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                                Agendar Consulta
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
