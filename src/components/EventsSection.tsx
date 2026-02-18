"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

const eventCards = [
    {
        title: "For Companies",
        subtitle: "Business Events & Teambuilding",
        desc: "Elevate your corporate gatherings in an environment that fosters creativity and connection.",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000",
    },
    {
        title: "Family Celebrations",
        subtitle: "Weddings & Anniversaries",
        desc: "Create unforgettable memories surrounded by the magical beauty of nature and luxury.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000",
    },
];

export default function EventsSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const sections = gsap.utils.toArray<HTMLElement>(".event-slide");

        // Horizontal scroll pinning
        gsap.to(sections, {
            xPercent: -100 * (sections.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                pin: true,
                start: "top top",
                end: () => `+=${containerRef.current?.offsetWidth}`,
                scrub: 1,
            },
        });

        // Watermark animation
        gsap.to(".events-watermark", {
            xPercent: -20,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 2,
            },
        });
    }, { scope: containerRef });

    return (
        <section id="events" ref={containerRef} className="relative h-screen bg-background overflow-hidden">
            {/* Background Watermark */}
            <div className="events-watermark absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap z-0 pointer-events-none opacity-[0.03]">
                <span className="text-[30vw] font-bold text-primary tracking-tighter">
                    EVENTS EVENTS EVENTS EVENTS
                </span>
            </div>

            <div ref={scrollRef} className="flex h-full w-[200%] relative z-10">
                {eventCards.map((event, idx) => (
                    <div key={idx} className="event-slide relative w-1/2 h-full flex items-center justify-center p-6 lg:p-24">
                        <div className="relative w-full h-[70vh] group overflow-hidden">
                            <Image
                                src={event.image}
                                alt={event.title}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-background/40" />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="max-w-xl p-12 bg-background/20 backdrop-blur-xl border border-primary/10 text-center animate-glow transition-all duration-700 hover:scale-[1.03] hover:border-accent/40">
                                    <p className="text-accent text-xs uppercase tracking-[0.5em] mb-6">SECTION V</p>
                                    <h2 className="text-4xl lg:text-6xl font-heading text-primary mb-6">{event.title}</h2>
                                    <p className="text-primary/70 text-sm uppercase tracking-widest mb-8">{event.subtitle}</p>
                                    <p className="text-muted leading-relaxed mb-10">{event.desc}</p>
                                    <button className="px-10 py-4 border border-accent text-accent text-xs uppercase tracking-[0.3em] font-medium hover:bg-accent hover:text-background transition-all duration-500">
                                        Plan Your Event
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
