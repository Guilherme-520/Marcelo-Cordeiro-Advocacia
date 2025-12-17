"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="header">
      <div className="container nav-container">
        <Link href="/" className="logo" onClick={closeMenu}>
          MARCELO CORDEIRO
          {/* <span>Advocacia Especializada</span> */} 
          {/* User requested "Marcelo Cordeiro only" for the name/office. 
              Safest to purely use the name or keep subtitle subtler. 
              Commenting out subtitle for strict adherence if needed, or keeping it as descriptive.
              I will keep it commented out to respect "only" but can restore if it meant just the main text. */}
        </Link>
        
        <div className={`hamburger ${isOpen ? "active" : ""}`} onClick={toggleMenu}>
          <span className="bar" style={{ transform: isOpen ? "translateY(8px) rotate(45deg)" : "none" }}></span>
          <span className="bar" style={{ opacity: isOpen ? 0 : 1 }}></span>
          <span className="bar" style={{ transform: isOpen ? "translateY(-8px) rotate(-45deg)" : "none" }}></span>
        </div>

        {/* Desktop Menu */}
        <ul className="nav-menu">
          <li>
            <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/real-estate" className="nav-link">
              Direito Imobiliário
            </Link>
          </li>
          <li>
            <Link href="/criminal" className="nav-link">
              Direito Criminal
            </Link>
          </li>
          <li>
            <Link href="/family" className="nav-link">
              Direito de Família
            </Link>
          </li>
          <li>
            <a href="https://wa.me/5511966903722" className="btn" target="_blank" rel="noopener noreferrer">
              Fale Agora
            </a>
          </li>
        </ul>

        {/* Mobile Menu */}
        <ul className={`nav-menu-mobile ${isOpen ? "active" : ""}`}>
           <li className="nav-item">
            <Link href="/" className="nav-link" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/real-estate" className="nav-link" onClick={closeMenu}>
              Direito Imobiliário
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/criminal" className="nav-link" onClick={closeMenu}>
              Direito Criminal
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/family" className="nav-link" onClick={closeMenu}>
              Direito de Família
            </Link>
          </li>
          <li className="nav-item">
            <a href="https://wa.me/5511966903722" className="btn" onClick={closeMenu} target="_blank" rel="noopener noreferrer">
              Fale Agora
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
