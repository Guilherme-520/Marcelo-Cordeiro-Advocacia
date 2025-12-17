"use client";

import { useState, useRef, useEffect } from "react";

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState(0); // 0: Closed/Initial, 1: Name, 2: Problem, 3: Sending
    const [name, setName] = useState("");
    const [problem, setProblem] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const toggleChat = () => {
        setIsOpen(!isOpen);
        if (!isOpen && step === 0) {
            setStep(1);
        }
    };

    const handleNameSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) setStep(2);
    };

    const handleProblemSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (problem.trim()) {
            setStep(3);
            // Construct WhatsApp URL
            const text = `Olá, meu nome é ${name}. Gostaria de falar sobre: ${problem}`;
            const encodedText = encodeURIComponent(text);
            const url = `https://wa.me/5511966903722?text=${encodedText}`;

            // Open in new tab after a slight delay for better UX
            setTimeout(() => {
                window.open(url, '_blank');
                // Optional: Reset chat or show success state
            }, 1500);
        }
    };

    useEffect(() => {
        if (isOpen && inputRef.current) {
            // Simple focus logic
            setTimeout(() => inputRef.current?.focus(), 100);
        }
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [isOpen, step, name, problem]);

    return (
        <>
            <div
                className={`chat-widget-trigger ${isOpen ? 'hidden' : ''}`}
                onClick={toggleChat}
                style={{
                    position: 'fixed',
                    bottom: '40px',
                    right: '40px',
                    width: '60px',
                    height: '60px',
                    backgroundColor: 'var(--color-success)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '30px',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 2000,
                    transition: 'transform 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                <i className="fab fa-whatsapp"></i>
            </div>

            {isOpen && (
                <div
                    className="chat-window"
                    style={{
                        position: 'fixed',
                        bottom: '110px',
                        right: '40px',
                        width: '350px',
                        maxWidth: '90vw', // Responsive
                        backgroundColor: 'white',
                        borderRadius: '12px',
                        boxShadow: '0 5px 25px rgba(0,0,0,0.15)',
                        zIndex: 2000,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        fontFamily: 'var(--font-body)',
                        border: '1px solid var(--color-border)'
                    }}
                >
                    {/* Header */}
                    <div style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        padding: '15px 20px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderBottom: '3px solid var(--color-accent)'
                    }}>
                        <div>
                            <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>Marcelo Cordeiro</h4>
                            <span style={{ fontSize: '0.8rem', opacity: 0.9 }}>Online Agora</span>
                        </div>
                        <button onClick={toggleChat} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.2rem', cursor: 'pointer' }}>
                            <i className="fas fa-times"></i>
                        </button>
                    </div>

                    {/* Body */}
                    <div style={{
                        padding: '20px',
                        height: '300px',
                        overflowY: 'auto',
                        backgroundColor: '#f5f5f5',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px'
                    }}>

                        {/* Intro Message */}
                        <div style={messageStyle('bot')}>
                            Olá! Sou a assistente virtual do escritório Marcelo Cordeiro.
                        </div>

                        <div style={messageStyle('bot')}>
                            Para um atendimento mais ágil, por favor, qual é o seu nome?
                        </div>

                        {/* User Name */}
                        {step > 1 && (
                            <div style={messageStyle('user')}>
                                {name}
                            </div>
                        )}

                        {/* Ask Problem */}
                        {step > 1 && (
                            <div style={messageStyle('bot')}>
                                Prazer, {name}. Como podemos te ajudar hoje? Por favor, descreva brevemente o seu caso.
                            </div>
                        )}

                        {/* User Problem */}
                        {step > 2 && (
                            <div style={messageStyle('user')}>
                                {problem}
                            </div>
                        )}

                        {/* Sending */}
                        {step === 3 && (
                            <div style={messageStyle('bot')}>
                                Entendido. Estou transferindo você para o Dr. Marcelo no WhatsApp...
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div style={{ padding: '15px', borderTop: '1px solid #eee' }}>
                        {step === 1 && (
                            <form onSubmit={handleNameSubmit} style={{ display: 'flex', gap: '10px' }}>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="Seu nome..."
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    style={inputStyle}
                                    autoFocus
                                />
                                <button type="submit" style={buttonStyle}>
                                    <i className="fas fa-paper-plane"></i>
                                </button>
                            </form>
                        )}

                        {step === 2 && (
                            <form onSubmit={handleProblemSubmit} style={{ display: 'flex', gap: '10px' }}>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="Descreva seu caso..."
                                    value={problem}
                                    onChange={(e) => setProblem(e.target.value)}
                                    style={inputStyle}
                                    autoFocus
                                />
                                <button type="submit" style={buttonStyle}>
                                    <i className="fas fa-paper-plane"></i>
                                </button>
                            </form>
                        )}

                        {step === 3 && (
                            <div style={{ textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
                                <i className="fas fa-spinner fa-spin"></i> Redirecionando...
                            </div>
                        )}
                    </div>

                </div>
            )}
        </>
    );
}

const messageStyle = (type: 'bot' | 'user') => ({
    alignSelf: type === 'bot' ? 'flex-start' : 'flex-end',
    backgroundColor: type === 'bot' ? 'white' : '#daf8cb', // WhatsAppish green for user
    color: '#333',
    padding: '10px 15px',
    borderRadius: '8px',
    maxWidth: '80%',
    boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
    fontSize: '0.95rem',
    borderTopLeftRadius: type === 'bot' ? '0' : '8px',
    borderTopRightRadius: type === 'user' ? '0' : '8px',
});

const inputStyle = {
    flex: 1,
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    outline: 'none',
    fontSize: '0.95rem'
};

const buttonStyle = {
    backgroundColor: 'var(--color-primary)',
    color: 'white',
    border: 'none',
    width: '40px',
    height: '40px',
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s'
};
