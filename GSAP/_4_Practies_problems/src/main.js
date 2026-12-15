import './style.css';
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.to(".box1", {
    x: 400,
    rotation: 720,
    ease: "bounce.out",
});

gsap.from(".box2", {
    x: 400,
    rotation: 720,
    ease: "bounce.out",
});

gsap.fromTo(".box3", { opacity: 0, scale: 0.5, duration: 0 }, { opacity: 1, scale: 1, duration: 1 });

const counter = { score: 0 };

gsap.to(counter, {
    score: 500,
    duration: 3,
    onUpdate: () => {
        console.log(Math.round(counter.score));
    }
});
