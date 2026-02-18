"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

export default function Preloader() {
    const [complete, setComplete] = useState(false);
    const container = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            onComplete: () => setComplete(true),
        });

        // Logo stroke animation
        tl.fromTo(
            ".loader-logo path",
            { strokeDasharray: 1000, strokeDashoffset: 1000 },
            { strokeDashoffset: 0, duration: 2, ease: "power2.inOut" }
        )
            .to(".loader-logo", { opacity: 0, duration: 0.5, delay: 0.5 })
            .to(".preloader-overlay", {
                clipPath: "inset(0 0 100% 0)",
                duration: 1.2,
                ease: "power4.inOut",
            });
    }, { scope: container });

    return (
        <AnimatePresence>
            {!complete && (
                <div ref={container} className="preloader-overlay fixed inset-0 z-[10000] flex items-center justify-center bg-[#0a0a08]">
                    <svg className="loader-logo w-32 h-32" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="#f5f0e8" strokeWidth="0.5" className="opacity-20" />
                        <path
                            d="M50 5 L50 95 M5 50 L95 50"
                            stroke="#c9a96e"
                            strokeWidth="1"
                            fill="none"
                            className="loader-path"
                        />
                        <text x="50" y="55" textAnchor="middle" className="fill-[#f5f0e8] text-[8px] font-heading tracking-[0.3em]">
                            RESORT
                        </text>
                    </svg>
                </div>
            )}
        </AnimatePresence>
    );
}
