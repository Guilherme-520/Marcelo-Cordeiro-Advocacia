import Link from "next/link";

export default function Criminal() {
    return (
        <main>
            <section className="section-padding bg-primary" style={{ paddingTop: "120px", paddingBottom: "80px", textAlign: "center" }}>
                <div className="container">
                    <h1 style={{ color: "white", marginBottom: "20px" }}>Direito Criminal</h1>
                    <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.25rem", maxWidth: "800px", margin: "0 auto" }}>
                        Defesa técnica, combativa e discreta para momentos críticos. Seus direitos preservados.
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>

                        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
                            <h2 style={{ marginBottom: "var(--spacing-md)" }}>Urgência e Estratégia na Defesa</h2>
                            <p style={{ fontSize: "1.1rem", marginBottom: "var(--spacing-md)" }}>
                                Em situações criminais, o tempo é precioso. Uma atuação rápida e técnica pode definir a liberdade.
                                Atuamos com total sigilo e compromisso para garantir a melhor defesa possível.
                            </p>
                            <a href="https://wa.me/5511966903722" className="btn" target="_blank" rel="noopener noreferrer">Obter Suporte Jurídico Imediato</a>
                        </div>

                        <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Acompanhamento em Delegacia</h3>
                                <p>Assistência jurídica durante depoimentos, oitivas e prisões em flagrante. Garantimos que seus direitos constitucionais sejam respeitados desde o primeiro momento.</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Defesa Processual</h3>
                                <p>Defesa técnica em processos criminais em todas as instâncias. Estratégias sólidas para busca de absolvição ou redução de pena.</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Habeas Corpus e Liberdade</h3>
                                <p>Medidas urgentes para revogação de prisões preventivas e temporárias. Pedidos de liberdade provisória e relaxamento de prisão.</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Tribunal do Júri</h3>
                                <p>Atuação completa e combativa no plenário do Júri em casos de crimes contra a vida.</p>
                            </div>

                        </div>

                    </div>
                </div>
            </section>

            <section className="section-padding bg-alt" style={{ textAlign: "center" }}>
                <div className="container">
                    <h2 style={{ marginBottom: "var(--spacing-md)" }}>Precisa de ajuda urgente?</h2>
                    <p style={{ marginBottom: "var(--spacing-md)", fontSize: "1.1rem" }}>
                        Não aguarde. Fale diretamente com um advogado criminalista agora mesmo. Discreção total garantida.
                    </p>
                    <a href="https://wa.me/5511966903722" className="btn" target="_blank" rel="noopener noreferrer">Falar com Advogado Criminalista Agora</a>
                </div>
            </section>
        </main>
    );
}
