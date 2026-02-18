"use client";

import { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap, { ScrollTrigger } from "@/lib/gsap";

const sections = [
    { label: "I", id: "hero" },
    { label: "II", id: "accommodation" },
    { label: "III", id: "wellness" },
    { label: "IV", id: "gastronomy" },
    { label: "V", id: "events" },
    { label: "VI", id: "contact" },
];

export default function SectionIndicator() {
    const [activeSection, setActiveSection] = useState(0);

    useGSAP(() => {
        sections.forEach((section, index) => {
            ScrollTrigger.create({
                trigger: `#${section.id}`,
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveSection(index),
                onEnterBack: () => setActiveSection(index),
            });
        });
    }, []);

    const handleClick = (id: string) => {
        gsap.to(window, {
            scrollTo: { y: `#${id}`, autoKill: false },
            duration: 1.5,
            ease: "power3.inOut",
        });
    };

    return (
        <div className="fixed right-10 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col items-center gap-6">
            <div className="w-[1px] h-20 bg-muted/20 absolute -top-24" />

            {sections.map((section, index) => (
                <button
                    key={section.id}
                    onClick={() => handleClick(section.id)}
                    className={`group flex flex-col items-center gap-2 transition-all duration-500 ${activeSection === index ? "text-accent" : "text-muted hover:text-primary"
                        }`}
                >
                    <span className="text-sm font-heading tracking-widest transition-transform duration-300 group-hover:scale-110">
                        {section.label}
                    </span>
                    <div
                        className={`w-1 transition-all duration-500 ${activeSection === index ? "h-6 bg-accent" : "h-2 bg-muted/30 group-hover:h-4 group-hover:bg-muted"
                            }`}
                    />
                </button>
            ))}

            <div className="w-[1px] h-20 bg-muted/20 absolute -bottom-24" />
        </div>
    );
}
