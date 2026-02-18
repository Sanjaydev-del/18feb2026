"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

const diningOptions = [
    {
        icon: "🍽",
        title: "Restaurant",
        tagline: "National & international cuisine",
        desc: "Experience a symphony of flavors where traditional Slovak ingredients meet modern culinary techniques.",
    },
    {
        icon: "🍸",
        title: "Lobby Bar",
        tagline: "Stylish atmosphere & cocktails",
        desc: "The perfect place to unwind with a selection of premium spirits and artisan cocktails.",
    },
    {
        icon: "🏡",
        title: "Koliba",
        tagline: "Traditional Slovak heritage food",
        desc: "Step into our traditional wooden cottage for an authentic taste of mountainside hospitality.",
    },
];

export default function GastronomySection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Bento image reveals
        gsap.utils.toArray<HTMLElement>(".bento-img").forEach((img) => {
            gsap.from(img, {
                clipPath: "inset(100% 0 0 0)",
                duration: 1.5,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: img,
                    start: "top 90%",
                },
            });
        });

        // Content entrance
        gsap.from(".gastro-content > *", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".gastro-content",
                start: "top 80%",
            },
        });

        // Dining items stagger
        gsap.from(".dining-item", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            scrollTrigger: {
                trigger: ".dining-list",
                start: "top 85%",
            },
        });
    }, { scope: containerRef });

    return (
        <section id="gastronomy" ref={containerRef} className="bg-surface py-32 px-6 lg:px-24">
            <div className="flex flex-col lg:flex-row gap-20 items-start">
                {/* Bento Image Grid */}
                <div className="lg:w-1/2 grid grid-cols-2 gap-4 h-[700px]">
                    <div className="bento-img relative col-span-1 row-span-2 overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1550966841-396ad886606b?auto=format&fit=crop&q=80&w=1000"
                            alt="Main Restaurant"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="bento-img relative col-span-1 row-span-1 overflow-hidden h-[342px]">
                        <Image
                            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000"
                            alt="Lobby Bar"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="bento-img relative col-span-1 row-span-1 overflow-hidden h-[342px]">
                        <Image
                            src="https://images.unsplash.com/photo-1517248135467-4c7ed9d42339?auto=format&fit=crop&q=80&w=1000"
                            alt="Koliba"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Text Content */}
                <div className="lg:w-1/2 gastro-content">
                    <p className="text-accent text-xs uppercase tracking-[0.5em] mb-6">IV — GASTRO</p>
                    <h2 className="text-4xl lg:text-6xl font-heading text-primary leading-tight mb-8">
                        Exceptional Gastronomy in Beautiful Spaces
                    </h2>
                    <p className="text-muted leading-relaxed mb-12 max-w-xl text-lg">
                        Our resort offers more than just a meal—it's a journey through the finest flavors, served in environments that inspire the soul and awaken the senses.
                    </p>

                    <div className="dining-list flex flex-col gap-10">
                        {diningOptions.map((option) => (
                            <div key={option.title} className="dining-item group flex gap-8 p-8 border border-muted/5 hover:border-accent/20 transition-all duration-500 hover:bg-background/50">
                                <span className="text-4xl">{option.icon}</span>
                                <div>
                                    <h3 className="text-xl font-heading text-primary mb-2 flex items-center gap-4">
                                        {option.title}
                                        <span className="text-[10px] text-accent uppercase tracking-widest font-sans font-medium">
                                            {option.tagline}
                                        </span>
                                    </h3>
                                    <p className="text-muted text-sm leading-relaxed max-w-md">
                                        {option.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="mt-16 group flex items-center gap-4 text-accent text-xs uppercase tracking-[0.3em] font-medium border-b border-accent/20 pb-2 hover:border-accent transition-all duration-500">
                        Explore Gastronomy
                        <svg className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}
