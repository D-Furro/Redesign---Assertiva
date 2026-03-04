'use client';

import { useState, useEffect } from 'react';
import { useTheme } from './ThemeProvider';

const NAV_LINKS = [
    { label: 'Início', href: '#inicio' },
    { label: 'Segmento', href: '#segmento' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Contato', href: '#contato' },
];

export function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = () => setMobileOpen(false);

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <a href="#inicio" aria-label="Assertiva - Início">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/logo.png"
                            alt="Assertiva Recuperação de Crédito"
                            className="nav-logo"
                        />
                    </a>

                    <ul className="nav-links">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} className="nav-link">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-actions">
                        <button
                            className="theme-toggle"
                            onClick={toggleTheme}
                            aria-label={`Mudar para modo ${theme === 'light' ? 'escuro' : 'claro'}`}
                        >
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>

                        <a
                            href="https://wa.me/5527981282337"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                            style={{ padding: '8px 16px', fontSize: '0.8rem', display: 'none' }}
                            id="nav-cta-desktop"
                        >
                            Fale Conosco
                        </a>

                        <button
                            className={`mobile-toggle ${mobileOpen ? 'open' : ''}`}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Abrir menu"
                            aria-expanded={mobileOpen}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                    </div>
                </div>
            </nav>

            <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
                {NAV_LINKS.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className="nav-link"
                        onClick={handleNavClick}
                    >
                        {link.label}
                    </a>
                ))}
                <a
                    href="https://wa.me/5527981282337"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-lg"
                    style={{ marginTop: '16px' }}
                >
                    📱 WhatsApp
                </a>
            </div>
        </>
    );
}
