import './style.css';
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
        gsap.to(btn, { scale: 1.08, duration: 0.3, ease: "back.out" });
        gsap.to(btn.classList.contains === "btn-scale");
    });


    btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { scale: 1, duration: 0.2, ease: "" });
    })
});