import "./globals.css";
import { Playfair_Display, Lato } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "600", "700"],
    variable: "--font-heading",
    display: "swap",
});

const lato = Lato({
    subsets: ["latin"],
    weight: ["300", "400", "700"],
    variable: "--font-body",
    display: "swap",
});

export const metadata = {
    title: "Marcelo Cordeiro | Advocacia Especializada",
    description: "Marcelo Cordeiro - Advocacia Especializada em Direito Imobiliário, Criminal e de Família. Defesa estratégica, ética e humanizada.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR" className={`${playfair.variable} ${lato.variable}`}>
            <head>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
            </head>
            <body>
                <Header />
                {children}
                <Footer />
                <ChatWidget />
            </body>
        </html>
    );
}
