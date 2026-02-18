"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

export default function FooterSection() {
    const containerRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        // Footer entrance animation
        gsap.from(".footer-content > *", {
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 85%",
            },
        });
    }, { scope: containerRef });

    return (
        <footer id="contact" ref={containerRef} className="bg-surface py-32 px-6 lg:px-24 border-t border-muted/5">
            <div className="footer-content max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-20 justify-between mb-32">
                    {/* Left Column: CTA */}
                    <div className="lg:w-1/2">
                        <h2 className="text-5xl lg:text-7xl font-heading text-primary leading-tight mb-12">
                            Find Your Perfect Stay
                        </h2>
                        <button className="px-12 py-6 bg-accent text-background text-sm uppercase tracking-[0.4em] font-medium hover:bg-primary transition-all duration-500 hover:scale-105">
                            Book Your Experience
                        </button>
                    </div>

                    {/* Right Column: Contact Info */}
                    <div className="lg:w-1/3 flex flex-col gap-16">
                        <div>
                            <p className="text-accent text-[10px] uppercase tracking-[0.5em] mb-6">Contact Us</p>
                            <div className="text-primary/70 text-lg font-heading tracking-widest leading-relaxed">
                                <p>Resort Street 123</p>
                                <p>962 37 Kováčová, Slovakia</p>
                                <div className="mt-8 space-y-2">
                                    <p className="hover:text-accent transition-colors duration-300 cursor-pointer">+421 123 456 789</p>
                                    <p className="hover:text-accent transition-colors duration-300 cursor-pointer">info@resortkaskady.sk</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-8">
                            {["FB", "IG", "YT", "TA"].map((social) => (
                                <Link
                                    key={social}
                                    href="#"
                                    className="w-12 h-12 border border-muted/20 flex items-center justify-center text-[10px] tracking-widest text-muted hover:border-accent hover:text-accent transition-all duration-300"
                                >
                                    {social}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Newsletter Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between py-12 border-y border-muted/10 gap-10 mb-20">
                    <p className="text-primary font-heading text-2xl tracking-widest">Stay in touch with our healing nature</p>
                    <div className="flex w-full md:w-auto overflow-hidden border-b border-muted/30 focus-within:border-accent transition-colors duration-500">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="bg-transparent py-4 px-2 text-primary focus:outline-none w-full md:w-80"
                        />
                        <button className="text-accent text-xs uppercase tracking-[0.3em] px-6 hover:text-primary transition-colors duration-300">
                            Subscribe
                        </button>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.3em] text-muted gap-8">
                    <p>© 2026 Resort Kaskady. All rights reserved.</p>
                    <div className="flex gap-10">
                        <Link href="#" className="hover:text-accent transition-colors duration-300">Privacy Policy</Link>
                        <Link href="#" className="hover:text-accent transition-colors duration-300">Terms of Use</Link>
                        <Link href="#" className="hover:text-accent transition-colors duration-300">Cookie Settings</Link>
                    </div>
                    <p>Made with care for luxury wellness</p>
                </div>
            </div>
        </footer>
    );
}
