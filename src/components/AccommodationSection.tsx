"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

const rooms = [
    {
        title: "Deluxe Room",
        type: "Room",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1000",
        price: "€180",
    },
    {
        title: "Premium Suite",
        type: "Suite",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000",
        price: "€320",
    },
    {
        title: "Royal Villa",
        type: "Villa",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000",
        price: "€850",
    },
];

const packages = [
    { name: "Wellness & Private Spa", price: "from €296", duration: "2 nights" },
    { name: "Wellness & Spa", price: "from €246", duration: "1 night" },
    { name: "Adults Friendly 12+", price: "from €316", duration: "2 nights" },
    { name: "Relax & Spa", price: "from €226", duration: "Mon–Thu" },
];

export default function AccommodationSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Count up animation for stats
        const stats = [
            { id: ".stat-rooms", value: 51 },
            { id: ".stat-suites", value: 26 },
            { id: ".stat-villas", value: 4 },
        ];

        stats.forEach((stat) => {
            gsap.from(stat.id, {
                textContent: 0,
                duration: 2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: stat.id,
                    start: "top 80%",
                },
                snap: { textContent: 1 },
            });
        });

        // Parallax effect for card images
        gsap.utils.toArray<HTMLElement>(".room-card-inner").forEach((card) => {
            gsap.to(card, {
                yPercent: -20,
                ease: "none",
                scrollTrigger: {
                    trigger: card,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });
        });

        // Horizontal scroll for packages
        gsap.to(".packages-container", {
            xPercent: -50,
            ease: "none",
            scrollTrigger: {
                trigger: ".packages-section",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });
    }, { scope: containerRef });

    return (
        <section id="accommodation" ref={containerRef} className="relative py-32 px-6 lg:px-24">
            <div className="flex flex-col lg:flex-row gap-20">
                {/* Left Sticky Panel */}
                <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
                    <p className="text-accent text-xs uppercase tracking-[0.5em] mb-6">II — ROOMS</p>
                    <h2 className="text-4xl lg:text-5xl font-heading text-primary leading-tight mb-8">
                        Where comfort becomes art
                    </h2>

                    <div className="grid grid-cols-3 gap-8 mb-12">
                        <div>
                            <p className="stat-rooms text-3xl font-heading text-accent mb-1">51</p>
                            <p className="text-[10px] uppercase tracking-widest text-muted">Rooms</p>
                        </div>
                        <div>
                            <p className="stat-suites text-3xl font-heading text-accent mb-1">26</p>
                            <p className="text-[10px] uppercase tracking-widest text-muted">Suites</p>
                        </div>
                        <div>
                            <p className="stat-villas text-3xl font-heading text-accent mb-1">4</p>
                            <p className="text-[10px] uppercase tracking-widest text-muted">Villas</p>
                        </div>
                    </div>

                    <p className="text-muted leading-relaxed mb-10 max-w-sm">
                        Discover our carefully designed spaces that blend modern luxury with the healing touch of nature. Each room offers a unique connection to the surrounding landscape.
                    </p>

                    <a href="#" className="group relative inline-block text-accent text-xs uppercase tracking-[0.3em]">
                        Explore All Rooms →
                        <div className="absolute -bottom-2 left-0 w-0 h-[1px] bg-accent transition-all duration-500 group-hover:w-full" />
                    </a>
                </div>

                {/* Right Card Stack */}
                <div className="lg:w-2/3 flex flex-col gap-32">
                    {rooms.map((room, index) => (
                        <div
                            key={room.title}
                            className={`relative overflow-hidden group h-[500px] lg:h-[600px] w-full ${index % 2 === 0 ? "lg:ml-auto lg:w-[90%]" : "lg:mr-auto lg:w-[90%]"
                                }`}
                        >
                            <div className="room-card-inner absolute inset-0 h-[120%] w-full">
                                <Image
                                    src={room.image}
                                    alt={room.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                            <div className="absolute bottom-10 left-10">
                                <p className="text-accent text-[10px] uppercase tracking-widest mb-2">{room.type}</p>
                                <h3 className="text-3xl font-heading text-primary">{room.title}</h3>
                            </div>
                            <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <span className="px-6 py-3 bg-accent text-background text-xs uppercase tracking-widest font-medium">
                                    View {room.price}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Packages Strip */}
            <div className="packages-section mt-40 overflow-hidden py-20 border-t border-muted/10">
                <div className="packages-container flex gap-10">
                    {[...packages, ...packages].map((pkg, i) => (
                        <div
                            key={i}
                            className="min-w-[350px] p-10 bg-surface border border-muted/10 hover:border-accent/30 transition-colors duration-500 group"
                        >
                            <p className="text-[10px] uppercase tracking-[0.3em] text-accent mb-6">{pkg.duration}</p>
                            <h4 className="text-2xl font-heading text-primary mb-8 leading-tight">{pkg.name}</h4>
                            <div className="flex items-center justify-between">
                                <span className="text-muted text-sm">{pkg.price}</span>
                                <div className="w-10 h-10 rounded-full border border-muted/20 flex items-center justify-center group-hover:border-accent transition-colors duration-500">
                                    <span className="text-accent">→</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
