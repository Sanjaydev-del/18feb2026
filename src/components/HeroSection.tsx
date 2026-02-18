"use client";

import { useEffect, useRef } from "react";
import HeroScene from "@/components/HeroScene";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Reveal animation
        const tl = gsap.timeline();

        tl.from(".hero-overline", {
            y: 20,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
        })
            .from(".hero-title span", {
                y: 100,
                rotateX: -45,
                opacity: 0,
                duration: 1.2,
                stagger: 0.05,
                ease: "power4.out",
            }, "-=0.8")
            .from(".hero-subtitle", {
                y: 20,
                opacity: 0,
                duration: 1,
                ease: "power2.out",
            }, "-=0.6")
            .from(".hero-ctas", {
                y: 20,
                opacity: 0,
                duration: 1,
                ease: "power2.out",
            }, "-=0.8");

        // Scroll parallax
        gsap.to(".hero-content", {
            y: -200,
            opacity: 0,
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: 1,
            },
        });
    }, { scope: containerRef });

    const splitWords = (text: string) => {
        return text.split("\n").map((line, i) => (
            <div key={i} className="overflow-hidden inline-block mr-4">
                {line.split(" ").map((word, j) => (
                    <span key={j} className="inline-block mr-2">
                        {word}
                    </span>
                ))}
                {i === 0 && <br />}
            </div>
        ));
    };

    return (
        <section
            id="hero"
            ref={containerRef}
            className="relative h-screen w-full flex items-center justify-center overflow-hidden"
        >
            <HeroScene />

            {/* Layer 2: Video Overlay Placeholder (using a dark wash) */}
            <div className="absolute inset-0 bg-background/40 mix-blend-multiply" />

            {/* Layer 3: Content */}
            <div className="hero-content relative z-10 text-center px-6">
                <p className="hero-overline text-accent text-xs uppercase tracking-[0.5em] mb-8 font-medium">
                    — EST. 2005 —
                </p>

                <h1 className="hero-title text-5xl md:text-8xl lg:text-[120px] leading-[1.1] mb-12 text-primary">
                    {splitWords("Touch of the\nHealing Power\nof Nature")}
                </h1>

                <p className="hero-subtitle text-lg md:text-xl text-muted/80 mb-12 max-w-2xl mx-auto italic font-heading">
                    A place you like to return to.
                </p>

                <div className="hero-ctas flex flex-wrap justify-center gap-6">
                    <button className="px-10 py-4 bg-accent text-background text-xs uppercase tracking-[0.3em] font-medium hover:bg-primary transition-colors duration-300">
                        Explore Resort
                    </button>
                    <button className="px-10 py-4 border border-accent text-accent text-xs uppercase tracking-[0.3em] font-medium hover:bg-accent hover:text-background transition-all duration-300">
                        Book a Stay
                    </button>
                </div>
            </div>

            {/* Marquee Strip */}
            <div className="absolute bottom-10 left-0 w-full overflow-hidden opacity-20 border-y border-muted/20 py-4">
                <div className="flex w-max animate-marquee">
                    <div className="flex gap-10 px-5 uppercase tracking-[0.5em] text-[10px] text-primary whitespace-nowrap">
                        WELLNESS • SPA • THERMAL POOLS • GASTRONOMY • EVENTS •
                        WELLNESS • SPA • THERMAL POOLS • GASTRONOMY • EVENTS •
                        WELLNESS • SPA • THERMAL POOLS • GASTRONOMY • EVENTS •
                    </div>
                    <div className="flex gap-10 px-5 uppercase tracking-[0.5em] text-[10px] text-primary whitespace-nowrap">
                        WELLNESS • SPA • THERMAL POOLS • GASTRONOMY • EVENTS •
                        WELLNESS • SPA • THERMAL POOLS • GASTRONOMY • EVENTS •
                        WELLNESS • SPA • THERMAL POOLS • GASTRONOMY • EVENTS •
                    </div>
                </div>
            </div>
        </section>
    );
}
