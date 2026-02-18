"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

    // Default ScrollTrigger defaults
    ScrollTrigger.defaults({
        scrub: 1.5,
        markers: false,
    });
}

export * from "gsap";
export { ScrollTrigger, ScrollToPlugin };
export default gsap;
