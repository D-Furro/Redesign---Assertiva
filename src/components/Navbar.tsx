'use client';

import { useState, useEffect } from 'react';

const NAV_LINKS = [
    { label: 'Início', href: '#inicio' },
    { label: 'Segmentos', href: '#segmentos' },
    { label: 'Serviços', href: '#solucoes' },
    { label: 'Tecnologia', href: '#digital' },
    { label: 'Contato', href: '#contato' },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('inicio');

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Track active section via IntersectionObserver
    useEffect(() => {
        const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
        const observers: IntersectionObserver[] = [];

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setActiveSection(id);
                },
                { threshold: 0.3, rootMargin: '-60px 0px -40% 0px' }
            );
            obs.observe(el);
            observers.push(obs);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, []);

    const handleNavClick = () => setMobileOpen(false);

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <a href="#inicio" aria-label="Assertiva - Início">
                        <img
                            src="/logos/logo-assertiva.png"
                            alt="Assertiva Multicanalidade"
                            className="nav-logo"
                            style={{ filter: 'none', height: 56, width: 'auto' }}
                        />
                    </a>

                    <ul className="nav-links">
                        {NAV_LINKS.map((link) => {
                            const sectionId = link.href.replace('#', '');
                            const isActive = activeSection === sectionId;
                            return (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className={`nav-link ${isActive ? 'active' : ''}`}
                                    >
                                        {link.label}
                                        {isActive && <span className="nav-link-dot" />}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="nav-actions">
                        <a
                            href="https://wa.me/5527981282337"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-nav-cta"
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
                        className="nav-link mobile-nav-link"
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
                    onClick={handleNavClick}
                >
                    📱 WhatsApp
                </a>
            </div>
        </>
    );
}
