"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Rooms", href: "#rooms" },
    { name: "Wellness", href: "#wellness" },
    { name: "Gastronomy", href: "#gastronomy" },
    { name: "Events", href: "#events" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const navRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        // Initial entrance animation
        const tl = gsap.timeline();

        tl.from(".nav-logo", {
            y: -20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
        })
            .from(".nav-link", {
                y: -20,
                opacity: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out",
            }, "-=0.4")
            .from(".nav-cta", {
                scale: 0.8,
                opacity: 0,
                duration: 0.5,
                ease: "back.out(1.7)",
            }, "-=0.2");

        // Scroll animation for background transition
        gsap.to(navRef.current, {
            backgroundColor: "rgba(10, 10, 8, 0.8)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(201, 169, 110, 0.1)",
            scrollTrigger: {
                trigger: "body",
                start: "top +=50",
                toggleActions: "play none none reverse",
            },
        });
    }, { scope: navRef });

    return (
        <nav
            ref={navRef}
            className="fixed top-0 left-0 w-full z-[100] px-8 py-6 flex items-center justify-between transition-all duration-500"
        >
            {/* Left: Logo */}
            <Link href="/" className="nav-logo flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-accent flex items-center justify-center p-1">
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-accent">
                        <path d="M50 10 L50 90 M10 50 L90 50" stroke="currentColor" strokeWidth="2" />
                    </svg>
                </div>
                <span className="font-heading text-xl tracking-[0.2em] text-primary">RESORT</span>
            </Link>

            {/* Center: Nav Links */}
            <ul className="hidden md:flex items-center gap-10">
                {navLinks.map((link) => (
                    <li key={link.name}>
                        <Link
                            href={link.href}
                            className="nav-link text-sm uppercase tracking-[0.3em] text-muted hover:text-accent transition-colors duration-300"
                        >
                            {link.name}
                        </Link>
                    </li>
                ))}
            </ul>

            {/* Right: CTA */}
            <button className="nav-cta px-8 py-3 border border-accent text-accent text-xs uppercase tracking-[0.3em] overflow-hidden relative group transition-all duration-300 hover:text-background">
                <span className="relative z-10">Book Now</span>
                <div className="absolute inset-0 bg-accent translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            </button>
        </nav>
    );
}
