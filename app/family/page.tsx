import Link from "next/link";

export default function Family() {
    return (
        <main>
            <section className="section-padding bg-primary" style={{ paddingTop: "120px", paddingBottom: "80px", textAlign: "center" }}>
                <div className="container">
                    <h1 style={{ color: "white", marginBottom: "20px" }}>Direito de Família</h1>
                    <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.25rem", maxWidth: "800px", margin: "0 auto" }}>
                        Soluções jurídicas humanizadas para proteger quem você ama e resolver conflitos com respeito.
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>

                        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
                            <h2 style={{ marginBottom: "var(--spacing-md)" }}>Apoio Emocional e Jurídico</h2>
                            <p style={{ fontSize: "1.1rem", marginBottom: "var(--spacing-md)" }}>
                                Entendemos que processos familiares envolvem sentimentos e histórias de vida.
                                Atuamos com sensibilidade para alcançar acordos justos e minimizar desgastes, sempre priorizando o bem-estar dos envolvidos e, especialmente, das crianças.
                            </p>
                            <a href="https://wa.me/5511966903722" className="btn" target="_blank" rel="noopener noreferrer">Falar com Especialista em Família</a>
                        </div>

                        <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Divórcio (Judicial e Extrajudicial)</h3>
                                <p>Orientação completa em processos de separação e divórcio, buscando, sempre que possível, soluções consensuais e céleres em cartório.</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Guarda e Convivência</h3>
                                <p>Defesa dos interesses da criança para definição de guarda (compartilhada ou unilateral) e regimes de convivência equilibrados.</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Pensão Alimentícia</h3>
                                <p>Ações de fixação, revisão, execução e exoneração de alimentos. Garantia do sustento necessário e justiça nos valores.</p>
                            </div>

                            <div className="service-card" style={{ textAlign: "left" }}>
                                <h3 style={{ fontSize: "1.4rem" }}>Inventário e Partilha</h3>
                                <p>Assessoria na abertura de inventários para divisão de bens, com agilidade e redução de burocracias familiares.</p>
                            </div>

                        </div>

                    </div>
                </div>
            </section>

            <section className="section-padding bg-alt" style={{ textAlign: "center" }}>
                <div className="container">
                    <h2 style={{ marginBottom: "var(--spacing-md)" }}>Proteja o futuro da sua família</h2>
                    <p style={{ marginBottom: "var(--spacing-md)", fontSize: "1.1rem" }}>
                        Momentos delicados exigem um profissional que ouça e entenda. Estamos prontos para ajudar.
                    </p>
                    <a href="https://wa.me/5511966903722" className="btn" target="_blank" rel="noopener noreferrer">Consultar Advogado de Família</a>
                </div>
            </section>
        </main>
    );
}
