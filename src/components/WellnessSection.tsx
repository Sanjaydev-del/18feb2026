"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import WellnessOrbs from "./WellnessOrbs";

const features = [
    {
        id: "pools",
        title: "Thermal Pools",
        desc: "Healing waters from natural springs at 36°C.",
        icon: (
            <svg className="w-12 h-12 stroke-accent fill-none" viewBox="0 0 24 24">
                <path d="M2.5 12C2.5 12 5 9 12 9C19 9 21.5 12 21.5 12M2.5 17C2.5 17 5 14 12 14C19 14 21.5 17 21.5 17" strokeWidth="1" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        id: "saunas",
        title: "Sauna World",
        desc: "Experience the ritual of purification in our 8 saunas.",
        icon: (
            <svg className="w-12 h-12 stroke-accent fill-none" viewBox="0 0 24 24">
                <path d="M12 2L12 6M7 4L8 7M17 4L16 7M12 18V22M7 17L8 20M17 17L16 20" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M5 12C5 12 7 9 12 9C17 9 19 12 19 12" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        id: "massages",
        title: "Massages",
        desc: "Ancient healing traditions met with modern techniques.",
        icon: (
            <svg className="w-12 h-12 stroke-accent fill-none" viewBox="0 0 24 24">
                <path d="M7 14C7 14 9 12 12 12C15 12 17 14 17 14M12 12V8M12 8C12 8 10 7 10 5C10 3 12 2 12 2C12 2 14 3 14 5C14 7 12 8 12 8" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
];

const treatments = [
    "Thai Massages", "Bali Treatments", "Ayurvedic Healing", "Body Wraps", "Beauty Care"
];

export default function WellnessSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Feature tiles entrance
        gsap.from(".feature-tile", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".features-grid",
                start: "top 80%",
            },
        });

        // Parallax immersive image
        gsap.to(".wellness-parallax-bg", {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: ".wellness-immersive",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
        });

        // Staggered treatment list
        gsap.from(".treatment-item", {
            x: -50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            scrollTrigger: {
                trigger: ".treatment-list",
                start: "top 90%",
            },
        });
    }, { scope: containerRef });

    return (
        <section id="wellness" ref={containerRef} className="relative min-h-screen bg-background py-32 overflow-hidden">
            <WellnessOrbs />

            <div className="relative z-10 container mx-auto px-6">
                <div className="text-center mb-24">
                    <p className="text-accent text-xs uppercase tracking-[0.5em] mb-6">III — WELLNESS</p>
                    <h2 className="text-5xl lg:text-7xl font-heading text-primary leading-tight mb-8">
                        The Sanctuary of Peace
                    </h2>
                    <p className="text-muted max-w-2xl mx-auto leading-relaxed italic font-heading text-lg">
                        Where your body and mind find their sanctuary amidst the healing power of nature.
                    </p>
                </div>

                <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-10 mb-40">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="feature-tile group p-12 bg-surface/50 backdrop-blur-sm border border-muted/10 hover:border-accent/30 transition-all duration-700 hover:-translate-y-4"
                        >
                            <div className="mb-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-heading text-primary mb-6">{feature.title}</h3>
                            <p className="text-muted text-sm leading-relaxed mb-10">{feature.desc}</p>
                            <button className="text-accent text-[10px] uppercase tracking-[0.3em] font-medium border-b border-accent/20 pb-2 group-hover:border-accent transition-colors duration-500">
                                Learn More
                            </button>
                        </div>
                    ))}
                </div>

                <div className="wellness-immersive relative h-[600px] w-full mb-32 overflow-hidden">
                    <div className="wellness-parallax-bg absolute inset-0 h-[140%] w-full top-[-20%]">
                        <Image
                            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000"
                            alt="Wellness Immersive"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="absolute inset-0 bg-background/60 flex items-center justify-center p-6">
                        <div className="text-center">
                            <h3 className="text-3xl lg:text-5xl font-heading text-primary mb-8 max-w-3xl">
                                Unwind in our world-class spa facilities
                            </h3>
                            <button className="px-12 py-5 bg-accent text-background text-xs uppercase tracking-[0.3em] font-medium hover:bg-primary transition-colors duration-500">
                                Explore Spa Menu
                            </button>
                        </div>
                    </div>
                </div>

                <div className="treatment-list flex flex-wrap justify-center gap-x-12 gap-y-6">
                    {treatments.map((treatment) => (
                        <div key={treatment} className="treatment-item group cursor-pointer">
                            <span className="text-muted text-lg font-heading tracking-widest group-hover:text-accent transition-colors duration-300">
                                {treatment}
                            </span>
                            <div className="h-[1px] w-0 bg-accent transition-all duration-500 group-hover:w-full mt-2" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
