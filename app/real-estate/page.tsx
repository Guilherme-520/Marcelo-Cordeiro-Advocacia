import Link from "next/link";

export default function RealEstate() {
    return (
        <main>
            <section className="section-padding bg-primary" style={{ paddingTop: "120px", paddingBottom: "80px", textAlign: "center" }}>
                <div className="container">
                    <h1 style={{ color: "white", marginBottom: "20px" }}>Direito Imobiliário</h1>
                    <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.25rem", maxWidth: "800px", margin: "0 auto" }}>
                        Garanta segurança jurídica e tranquilidade nas suas transações e regularização de imóveis.
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>

                        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
                            <h2 style={{ marginBottom: "var(--spacing-md)" }}>Proteja seu Patrimônio com Segurança</h2>
                            <p style={{ fontSize: "1.1rem", marginBottom: "var(--spacing-md)" }}>
                                Problemas imobiliários podem gerar prejuízos financeiros enormes e desgaste emocional.
                                Nossa missão é prevenir riscos e resolver conflitos com agilidade, garantindo que seu patrimônio esteja seguro.
                            </p>
                            <a href="https://wa.me/5511966903722" className="btn" target="_blank" rel="noopener noreferrer">Falar com Advogado Imobiliário no WhatsApp</a>
                        </div>

                        <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Compra e Venda de Imóveis</h3>
                                <p>Análise minuciosa de contratos e documentação para garantir que você não caia em golpes ou tenha prejuízos futuros. Assessoria completa (&quot;Due Diligence&quot;).</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Regularização de Imóveis</h3>
                                <p>Regularizamos sua propriedade perante cartórios e órgãos públicos. Usucapião judicial e extrajudicial para garantir a titularidade do seu bem.</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Contratos de Locação e Despejo</h3>
                                <p>Elaboração de contratos seguros e atuação em ações de despejo por falta de pagamento ou retomada do imóvel.</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Distrato Imobiliário</h3>
                                <p>Comprou um imóvel na planta e precisa desistir? Recuperamos os valores pagos de forma justa e corrigida, conforme a lei.</p>
                            </div>

                        </div>

                    </div>
                </div>
            </section>

            <section className="section-padding bg-alt" style={{ textAlign: "center" }}>
                <div className="container">
                    <h2 style={{ marginBottom: "var(--spacing-md)" }}>Não coloque seu patrimônio em risco</h2>
                    <p style={{ marginBottom: "var(--spacing-md)", fontSize: "1.1rem" }}>
                        A falta de assessoria jurídica especializada pode custar caro. Conte com a análise de um advogado especialista.
                    </p>
                    <a href="https://wa.me/5511966903722" className="btn" target="_blank" rel="noopener noreferrer">Solicitar Análise Agora</a>
                </div>
            </section>
        </main>
    );
}
